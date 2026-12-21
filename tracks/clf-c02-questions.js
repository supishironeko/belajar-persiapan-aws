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
      { en: 'Patching the guest operating system on Amazon EC2 instances is always the customer\'s responsibility.', id: 'Patching sistem operasi tamu pada instance Amazon EC2 selalu menjadi tanggung jawab pelanggan.' },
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
      en: 'When running workloads on Amazon EC2, which task is the customer\'s responsibility under the AWS Shared Responsibility Model?',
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
      ['running workloads on Amazon EC2', 'beban kerja di Amazon EC2', 'Pelanggan kelola guest OS, aplikasi, dan firewall'],
      ['customer\'s responsibility', 'kewajiban pelanggan', 'Patching guest OS pada EC2 adalah tugas pelanggan']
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
      { en: 'Database accounts, IAM authentication, and user permissions remain the customer\'s responsibility.', id: 'Akun database, autentikasi IAM, dan izin pengguna tetap menjadi tanggung jawab pelanggan.' },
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
      en: 'Under the AWS Shared Responsibility Model, which task remains the customer\'s responsibility when using AWS Lambda?',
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
      ['customer\'s responsibility', 'tanggung jawab pelanggan', 'Kode fungsi dan IAM role selalu milik pelanggan']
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
      en: 'When storing files in Amazon S3, which security task is the customer\'s responsibility under the Shared Responsibility Model?',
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
      ['customer\'s responsibility', 'tanggung jawab pelanggan', 'Bucket policy dan izin akses adalah milik pelanggan']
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
      { en: 'AWS Service Catalog distributes an organization\'s own pre-approved internal templates rather than serving as a public vendor catalog.', id: 'AWS Service Catalog membagikan katalog template internal perusahaan sendiri, bukan katalog produk vendor pihak ketiga.' },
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
      en: 'Which AWS option securely shares VPC subnets and AWS Transit Gateways across multiple accounts without duplicating them?',
      id: 'Opsi AWS mana yang membagikan subnet VPC dan AWS Transit Gateway secara aman lintas banyak akun tanpa menduplikasinya?'
    },
    options: [
      { en: 'AWS Organizations service control policies', id: 'AWS Organizations service control policies' },
      { en: 'AWS Resource Access Manager (AWS RAM)', id: 'AWS Resource Access Manager (AWS RAM)' },
      { en: 'AWS IAM Identity Center', id: 'AWS IAM Identity Center' },
      { en: 'AWS CloudHSM', id: 'AWS CloudHSM' }
    ],
    answer: 1,
    why: {
      en: 'AWS Resource Access Manager (AWS RAM) lets you securely share supported AWS resources, such as VPC subnets and Transit Gateways, across AWS accounts or within AWS Organizations without duplicating them.',
      id: 'AWS Resource Access Manager (AWS RAM) memungkinkan kamu membagikan resource AWS yang didukung, seperti subnet VPC dan Transit Gateway, secara aman lintas akun atau di dalam AWS Organizations tanpa duplikasi.'
    },
    wrong: [
      { en: 'Service control policies limit permissions in member accounts; sharing a subnet or Transit Gateway is done with AWS RAM.', id: 'Service control policies membatasi izin di akun anggota; berbagi subnet atau Transit Gateway dilakukan dengan AWS RAM.' },
      { en: '', id: '' },
      { en: 'AWS IAM Identity Center gives employees sign-in access to accounts rather than sharing network resources.', id: 'AWS IAM Identity Center memberi karyawan akses login ke akun, bukan membagikan resource jaringan.' },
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
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html',
    q: {
      en: 'Which AWS service deploys consistent cloud resources repeatedly across environments using code templates?',
      id: 'Layanan AWS mana yang men-deploy resource cloud secara konsisten dan berulang di berbagai lingkungan memakai template kode?'
    },
    options: [
      { en: 'AWS Management Console', id: 'AWS Management Console' },
      { en: 'AWS CloudFormation', id: 'AWS CloudFormation' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' }
    ],
    answer: 1,
    why: {
      en: 'AWS CloudFormation lets you define cloud resources in templates (Infrastructure as Code), enabling repeatable, consistent deployments across development, staging, and production environments with minimal manual errors.',
      id: 'AWS CloudFormation memungkinkan kamu mendefinisikan resource cloud dalam template (Infrastructure as Code), sehingga deployment konsisten bisa diulang lintas environment tanpa kesalahan manual.'
    },
    wrong: [
      { en: 'The AWS Management Console requires manual clicks for each deployment rather than repeatable template-based provisioning.', id: 'AWS Management Console memerlukan klik manual setiap kali deploy, bukan provisioning berulang berbasis template.' },
      { en: '', id: '' },
      { en: 'AWS Trusted Advisor inspects accounts for best practices rather than deploying cloud resources from templates.', id: 'AWS Trusted Advisor memeriksa best practice akun, bukan men-deploy resource cloud dari template.' },
      { en: 'Amazon CloudFront is a content delivery network rather than an infrastructure provisioning service.', id: 'Amazon CloudFront adalah jaringan pengiriman konten (CDN), bukan layanan provisioning infrastruktur.' }
    ],
    keywords: [
      ['consistent cloud resources repeatedly', 'resource cloud konsisten berulang', 'Provisioning berulang -> Infrastructure as Code'],
      ['using code templates', 'memakai template kode', 'Template IaC -> AWS CloudFormation']
    ],
    tip: {
      en: 'Repeatable, consistent cloud provisioning using templates -> AWS CloudFormation',
      id: 'Provisioning cloud berulang & konsisten memakai template -> AWS CloudFormation'
    }
  },
  {
    id: 'clf-d3-02',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/sdkref/latest/guide/overview.html',
    q: {
      en: 'Which AWS tool lets developers call AWS services directly from application source code?',
      id: 'Alat AWS mana yang memungkinkan developer memanggil layanan AWS langsung dari dalam kode sumber aplikasi?'
    },
    options: [
      { en: 'AWS Management Console', id: 'AWS Management Console' },
      { en: 'AWS Well-Architected Tool', id: 'AWS Well-Architected Tool' },
      { en: 'AWS SDK', id: 'AWS SDK' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 2,
    why: {
      en: 'AWS Software Development Kits (AWS SDKs) provide language-specific libraries so application source code can interact with AWS services programmatically.',
      id: 'AWS Software Development Kits (AWS SDK) menyediakan pustaka bahasa pemrograman resmi agar kode sumber aplikasi dapat berinteraksi dengan layanan AWS secara terprogram.'
    },
    wrong: [
      { en: 'The AWS Management Console is a web browser interface for operators rather than a library embedded inside application code.', id: 'AWS Management Console adalah antarmuka web untuk operator, bukan pustaka di dalam kode aplikasi.' },
      { en: 'AWS Well-Architected Tool reviews architectures against best practices rather than providing programming libraries.', id: 'AWS Well-Architected Tool meninjau arsitektur terhadap best practice, bukan menyediakan pustaka pemrograman.' },
      { en: '', id: '' },
      { en: 'AWS Trusted Advisor gives best-practice recommendations rather than libraries for calling AWS from source code.', id: 'AWS Trusted Advisor memberi rekomendasi best practice, bukan pustaka untuk memanggil AWS dari kode sumber.' }
    ],
    keywords: [
      ['call AWS services directly', 'memanggil layanan AWS langsung', 'Akses terprogram dari kode -> AWS SDK'],
      ['application source code', 'kode sumber aplikasi', 'Pustaka bahasa pemrograman -> AWS SDK']
    ],
    tip: {
      en: 'Call AWS from application code -> AWS SDK | Terminal scripts -> AWS CLI | Web UI -> Console',
      id: 'Panggil AWS dari kode aplikasi -> AWS SDK | Skrip terminal -> AWS CLI | UI web -> Console'
    }
  },
  {
    id: 'clf-d3-03',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html',
    q: {
      en: 'Which AWS service brings AWS-managed hardware racks into an on-premises facility for low-latency hybrid workloads?',
      id: 'Layanan AWS mana yang membawa rak hardware yang dikelola AWS ke fasilitas on-premises untuk beban kerja hybrid berlatensi rendah?'
    },
    options: [
      { en: 'Amazon Lightsail', id: 'Amazon Lightsail' },
      { en: 'Amazon S3 Glacier', id: 'Amazon S3 Glacier' },
      { en: 'AWS Amplify', id: 'AWS Amplify' },
      { en: 'AWS Outposts', id: 'AWS Outposts' }
    ],
    answer: 3,
    why: {
      en: 'AWS Outposts delivers AWS-designed physical racks directly to your on-premises data center or facility so you can run AWS services locally with low latency as part of a hybrid cloud deployment.',
      id: 'AWS Outposts memasang rak hardware resmi AWS langsung di data center atau fasilitas on-premises kamu agar layanan AWS berjalan lokal berlatensi rendah dalam arsitektur hybrid cloud.'
    },
    wrong: [
      { en: 'Amazon Lightsail provides simple cloud virtual private servers inside AWS Regions, not on-premises hardware racks.', id: 'Amazon Lightsail menyediakan VPS sederhana di Region AWS, bukan rak hardware di on-premises.' },
      { en: 'Amazon S3 Glacier is cloud archival storage rather than on-premises compute hardware.', id: 'Amazon S3 Glacier adalah penyimpanan arsip di cloud, bukan hardware komputasi on-premises.' },
      { en: 'AWS Amplify builds and hosts web and mobile apps in the cloud rather than installing physical racks on-premises.', id: 'AWS Amplify membangun dan meng-host aplikasi web dan mobile di cloud, bukan memasang rak fisik di on-premises.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS-managed hardware racks', 'rak hardware yang dikelola AWS', 'Hardware AWS di lokasi sendiri -> AWS Outposts'],
      ['on-premises facility for low-latency hybrid', 'fasilitas on-premises untuk hybrid berlatensi rendah', 'Deployment hybrid lokal -> AWS Outposts']
    ],
    tip: {
      en: 'Run AWS hardware racks inside your own data center / facility -> AWS Outposts',
      id: 'Jalankan rak hardware AWS di fasilitas on-premises sendiri -> AWS Outposts'
    }
  },
  {
    id: 'clf-d3-04',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html',
    q: {
      en: 'Which AWS service automates setting up and governing a multi-account AWS environment with pre-configured guardrails?',
      id: 'Layanan AWS mana yang mengotomatiskan pembuatan dan tata kelola lingkungan multi-akun AWS lengkap dengan guardrail siap pakai?'
    },
    options: [
      { en: 'AWS Control Tower', id: 'AWS Control Tower' },
      { en: 'AWS Systems Manager', id: 'AWS Systems Manager' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS IAM Identity Center', id: 'AWS IAM Identity Center' }
    ],
    answer: 0,
    why: {
      en: 'AWS Control Tower automates setting up and governing a secure multi-account AWS environment (landing zone) built on AWS Organizations, complete with Account Factory and pre-configured guardrails.',
      id: 'AWS Control Tower mengotomatiskan pembuatan dan tata kelola lingkungan multi-akun AWS (landing zone) berbasis AWS Organizations lengkap dengan Account Factory dan guardrail siap pakai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Systems Manager helps operate and patch servers rather than setting up a governed multi-account environment.', id: 'AWS Systems Manager membantu mengoperasikan dan menambal server, bukan menyiapkan lingkungan multi-akun yang teratur.' },
      { en: 'AWS Config records resource settings and checks them against rules, but it does not set up a multi-account environment.', id: 'AWS Config mencatat pengaturan resource dan memeriksanya terhadap aturan, tetapi tidak menyiapkan lingkungan multi-akun.' },
      { en: 'AWS IAM Identity Center manages employee sign-in to accounts rather than creating and governing the accounts.', id: 'AWS IAM Identity Center mengelola login karyawan ke akun, bukan membuat dan mengatur akunnya.' }
    ],
    keywords: [
      ['multi-account AWS environment', 'lingkungan multi-akun AWS', 'Landing zone multi-akun -> AWS Control Tower'],
      ['pre-configured guardrails', 'guardrail siap pakai', 'Fitur utama AWS Control Tower']
    ],
    tip: {
      en: 'Governed multi-account landing zone + pre-configured guardrails -> AWS Control Tower',
      id: 'Landing zone multi-akun + guardrail siap pakai -> AWS Control Tower'
    }
  },
  {
    id: 'clf-d3-05',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html',
    q: {
      en: 'Which statement accurately describes an Availability Zone within the AWS Global Infrastructure?',
      id: 'Pernyataan mana yang secara akurat menggambarkan Availability Zone dalam AWS Global Infrastructure?'
    },
    options: [
      { en: 'A caching node installed inside a customer office', id: 'Node cache yang dipasang di dalam kantor pelanggan' },
      { en: 'One or more isolated data centers in a Region', id: 'Satu atau lebih data center terisolasi di satu Region' },
      { en: 'A group of geographic Regions across continents', id: 'Kumpulan beberapa Region geografis lintas benua' },
      { en: 'A virtual network subnet spanning multiple countries', id: 'Subnet jaringan virtual yang mencakup beberapa negara' }
    ],
    answer: 1,
    why: {
      en: 'Each Availability Zone consists of one or more discrete physical data centers with independent power, cooling, and networking, physically separated within a single AWS Region so AZs do not share a single point of failure.',
      id: 'Setiap Availability Zone terdiri dari satu atau lebih data center fisik terisolasi dengan listrik, pendingin, dan jaringan independen dalam satu AWS Region sehingga tidak berbagi single point of failure.'
    },
    wrong: [
      { en: 'Caching nodes for CloudFront are Edge Locations (not inside customer offices), and on-premises AWS hardware is AWS Outposts.', id: 'Node cache CloudFront adalah Edge Locations (bukan di kantor pelanggan), dan hardware di lokasi pelanggan adalah AWS Outposts.' },
      { en: '', id: '' },
      { en: 'AWS Regions contain multiple Availability Zones, not the other way around.', id: 'Justru satu AWS Region berisi beberapa Availability Zone, bukan sebaliknya.' },
      { en: 'A VPC subnet is scoped to a single Availability Zone inside one Region rather than spanning multiple countries.', id: 'Subnet VPC selalu terikat pada satu Availability Zone di satu Region, tidak mencakup beberapa negara.' }
    ],
    keywords: [
      ['Availability Zone', 'Availability Zone', '1+ data center diskrit terisolasi dalam satu Region'],
      ['AWS Global Infrastructure', 'infrastruktur global AWS', 'Hierarki: Region berisi beberapa Availability Zone']
    ],
    tip: {
      en: 'Region = multiple isolated AZs | AZ = 1+ discrete data centers with independent power & networking',
      id: 'Region = beberapa AZ terisolasi | AZ = 1+ data center diskrit dengan listrik & jaringan independen'
    }
  },
  {
    id: 'clf-d3-06',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html',
    q: {
      en: 'A global bank must keep European data inside the EU for data residency while serving Asian users with low latency. Which architecture is required?',
      id: 'Sebuah bank global wajib menyimpan data Eropa di dalam Uni Eropa demi residensi data sekaligus melayani pengguna Asia dengan latensi rendah. Arsitektur mana yang dibutuhkan?'
    },
    options: [
      { en: 'Single Availability Zone in one Region', id: 'Satu Availability Zone dalam satu Region' },
      { en: 'Multiple subnets in one Availability Zone', id: 'Beberapa subnet dalam satu Availability Zone' },
      { en: 'Multi-Region deployment across AWS Regions', id: 'Deployment Multi-Region di beberapa AWS Region' },
      { en: 'Single VPC with an Internet Gateway', id: 'Satu VPC dengan sebuah Internet Gateway' }
    ],
    answer: 2,
    why: {
      en: 'Deploying across multiple AWS Regions allows an organization to meet regional data residency laws in one geography while placing workloads close to users on another continent for low latency.',
      id: 'Deployment Multi-Region memungkinkan perusahaan memenuhi aturan residensi data di satu kawasan sekaligus menempatkan beban kerja dekat pengguna di benua lain untuk latensi rendah.'
    },
    wrong: [
      { en: 'A single Availability Zone in one Region cannot keep European data in the EU while serving Asian users locally.', id: 'Satu AZ di satu Region tidak dapat menyimpan data di Uni Eropa sekaligus melayani pengguna Asia dari lokasi dekat.' },
      { en: 'Multiple subnets inside one Availability Zone still reside in a single geographic location.', id: 'Beberapa subnet di satu Availability Zone tetap berada di satu lokasi geografis yang sama.' },
      { en: '', id: '' },
      { en: 'An Amazon VPC is scoped to a single AWS Region and cannot alone satisfy multi-continent residency and latency goals.', id: 'Satu VPC hanya berada di satu Region sehingga tidak cukup untuk kebutuhan residensi data dan latensi lintas benua.' }
    ],
    keywords: [
      ['European data inside the EU for data residency', 'data Eropa di dalam Uni Eropa demi residensi data', 'Menunjukkan kebutuhan Multi-Region'],
      ['serving Asian users with low latency', 'melayani pengguna Asia berlatensi rendah', 'Region di beberapa benua -> Multi-Region']
    ],
    tip: {
      en: 'Data residency + cross-continent low latency + cross-Region DR -> Multi-Region deployment',
      id: 'Residensi data + latensi rendah lintas benua + DR lintas benua -> Multi-Region'
    }
  },
  {
    id: 'clf-d3-07',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html',
    q: {
      en: 'Which AWS service caches web content at edge locations worldwide to reduce latency for global viewers?',
      id: 'Layanan AWS mana yang menyimpan cache konten web di edge locations di seluruh dunia untuk menurunkan latensi bagi penonton global?'
    },
    options: [
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' },
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudFront is a global Content Delivery Network (CDN) that caches static and dynamic web content at AWS Edge Locations around the world to deliver content with low latency.',
      id: 'Amazon CloudFront adalah Content Delivery Network (CDN) global yang menyimpan cache konten web statis maupun dinamis di AWS Edge Locations di seluruh dunia demi latensi rendah.'
    },
    wrong: [
      { en: 'AWS Direct Connect provides a dedicated private network connection from on-premises to AWS rather than global web caching.', id: 'AWS Direct Connect adalah koneksi jaringan privat dari on-premises ke AWS, bukan layanan cache web global.' },
      { en: 'AWS Transit Gateway routes traffic between VPCs and on-premises networks rather than caching public web content.', id: 'AWS Transit Gateway merutekan lalu lintas antar-VPC dan on-premises, bukan cache konten web publik.' },
      { en: 'AWS PrivateLink enables private connectivity to services inside VPCs rather than caching web content at edge locations.', id: 'AWS PrivateLink menyediakan konektivitas privat di dalam VPC, bukan caching konten web di edge locations.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['caches web content at edge locations', 'cache konten web di edge locations', 'Definisi CDN -> Amazon CloudFront'],
      ['reduce latency for global viewers', 'menurunkan latensi penonton global', 'Distribusi global via edge -> Amazon CloudFront']
    ],
    tip: {
      en: 'Cache web/media content globally at Edge Locations -> Amazon CloudFront',
      id: 'Cache konten web/media di Edge Locations seluruh dunia -> Amazon CloudFront'
    }
  },
  {
    id: 'clf-d3-08',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html',
    q: {
      en: 'Which set of factors should guide a team when selecting an AWS Region?',
      id: 'Faktor-faktor mana yang harus memandu tim saat memilih AWS Region?'
    },
    options: [
      { en: 'Compliance, user proximity, service availability, and pricing', id: 'Kepatuhan, kedekatan pengguna, ketersediaan layanan, dan harga' },
      { en: 'Account IAM user count and selected AWS Support plan tier', id: 'Jumlah user IAM di akun dan tingkat paket AWS Support' },
      { en: 'Alphabetical Region names since prices match everywhere', id: 'Urutan abjad nama Region karena harga sama di semua lokasi' },
      { en: 'The number of VPC subnets and IAM roles in the account', id: 'Jumlah subnet VPC dan IAM role yang ada di dalam akun' }
    ],
    answer: 0,
    why: {
      en: 'The four primary AWS Region selection factors are compliance and data governance requirements, proximity (low latency) to end users, availability of required AWS services, and regional pricing differences.',
      id: 'Empat faktor utama pemilihan AWS Region adalah kepatuhan dan tata kelola data, kedekatan (latensi rendah) ke pengguna, ketersediaan layanan AWS yang dibutuhkan, dan perbedaan harga per Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'IAM is a global service and support plans apply to the account regardless of which AWS Region you select.', id: 'IAM bersifat global dan paket Support berlaku untuk akun, bukan faktor penentu pilihan Region.' },
      { en: 'Both AWS pricing and the availability of specific AWS services can vary across Regions.', id: 'Harga layanan dan ketersediaan layanan tertentu AWS dapat berbeda antar Region.' },
      { en: 'The number of VPC subnets or IAM roles does not determine which geographic AWS Region best fits a workload.', id: 'Jumlah subnet VPC atau IAM role tidak menentukan Region geografis mana yang paling cocok untuk beban kerja.' }
    ],
    keywords: [
      ['selecting an AWS Region', 'memilih AWS Region', 'Ingat CLSP: Compliance, Latency/proximity, Services, Pricing'],
      ['set of factors', 'faktor-faktor', '4 kriteria resmi pemilihan AWS Region']
    ],
    tip: {
      en: '4 Region selection factors (CLSP): Compliance, Latency (proximity), Service availability, Pricing',
      id: '4 faktor pilih Region (CLSP): Compliance, Latency (kedekatan), ketersediaan Services, Pricing'
    }
  },
  {
    id: 'clf-d3-09',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html',
    q: {
      en: 'Which Amazon EC2 instance family is BEST suited for processor-intensive workloads like video transcoding and scientific modeling?',
      id: 'Keluarga instance Amazon EC2 mana yang PALING cocok untuk beban kerja berat prosesor seperti transcoding video dan pemodelan ilmiah?'
    },
    options: [
      { en: 'Storage Optimized', id: 'Storage Optimized' },
      { en: 'Compute Optimized', id: 'Compute Optimized' },
      { en: 'Memory Optimized', id: 'Memory Optimized' },
      { en: 'General Purpose', id: 'General Purpose' }
    ],
    answer: 1,
    why: {
      en: 'Compute Optimized EC2 instances offer high-performance processors designed for processor-intensive workloads such as scientific modeling, batch processing, media transcoding, and dedicated game servers.',
      id: 'EC2 Compute Optimized memakai prosesor performa tinggi yang dirancang untuk beban kerja berat prosesor seperti pemodelan ilmiah, batch processing, transcoding media, dan server game.'
    },
    wrong: [
      { en: 'Storage Optimized instances prioritize high local disk read/write throughput for large datasets rather than processor-bound workloads.', id: 'Storage Optimized memprioritaskan kecepatan baca/tulis disk lokal untuk dataset besar, bukan beban berat prosesor.' },
      { en: '', id: '' },
      { en: 'Memory Optimized instances prioritize large RAM capacity for in-memory databases and analytics rather than processor-bound transcoding.', id: 'Memory Optimized memprioritaskan kapasitas RAM besar untuk in-memory database, bukan transcoding berat prosesor.' },
      { en: 'General Purpose instances provide a balance of compute, memory, and networking for diverse workloads rather than peak processor density.', id: 'General Purpose memberikan keseimbangan compute, memori, dan jaringan untuk beban beragam, bukan fokus prosesor intensif.' }
    ],
    keywords: [
      ['processor-intensive workloads', 'beban kerja berat prosesor', 'Beban berat CPU -> Compute Optimized'],
      ['video transcoding and scientific modeling', 'transcoding video dan pemodelan ilmiah', 'Contoh klasik EC2 Compute Optimized']
    ],
    tip: {
      en: 'CPU-heavy (modeling, transcoding) -> Compute Optimized | Large RAM -> Memory Optimized | Fast local disk -> Storage Optimized',
      id: 'Berat CPU -> Compute Optimized | RAM besar -> Memory Optimized | Disk lokal cepat -> Storage Optimized'
    }
  },
  {
    id: 'clf-d3-10',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html',
    q: {
      en: 'Which AWS service runs code in response to Amazon S3 uploads without provisioning or managing servers?',
      id: 'Layanan AWS mana yang menjalankan kode sebagai respons atas unggahan Amazon S3 tanpa menyediakan atau mengelola server?'
    },
    options: [
      { en: 'Amazon EC2', id: 'Amazon EC2' },
      { en: 'Amazon Lightsail', id: 'Amazon Lightsail' },
      { en: 'AWS Lambda', id: 'AWS Lambda' },
      { en: 'AWS Outposts', id: 'AWS Outposts' }
    ],
    answer: 2,
    why: {
      en: 'AWS Lambda is an event-driven serverless compute service that automatically runs code in response to triggers such as Amazon S3 uploads, scales automatically, and charges only for actual execution time.',
      id: 'AWS Lambda adalah layanan komputasi serverless berbasis event yang otomatis menjalankan kode saat dipicu unggahan Amazon S3, menskalakan otomatis, dan menagih hanya saat kode berjalan.'
    },
    wrong: [
      { en: 'Amazon EC2 requires provisioning, patching, and managing virtual servers even when workloads are idle.', id: 'Amazon EC2 mengharuskan kamu menyediakan, mem-patch, dan mengelola server virtual meski sedang sepi.' },
      { en: 'Amazon Lightsail provides fixed-price virtual private servers that still require ongoing server management.', id: 'Amazon Lightsail adalah VPS berharga tetap bulanan yang tetap membutuhkan pengelolaan server.' },
      { en: '', id: '' },
      { en: 'AWS Outposts installs physical AWS hardware racks on-premises rather than offering serverless event-driven compute.', id: 'AWS Outposts memasang rak hardware fisik di on-premises, bukan komputasi serverless berbasis event.' }
    ],
    keywords: [
      ['runs code in response to Amazon S3 uploads', 'menjalankan kode saat ada unggahan S3', 'Pemicu event-driven -> AWS Lambda'],
      ['without provisioning or managing servers', 'tanpa menyediakan atau mengelola server', 'Komputasi serverless -> AWS Lambda']
    ],
    tip: {
      en: 'Event-driven code + no server management -> AWS Lambda',
      id: 'Kode berbasis event + tanpa kelola server -> AWS Lambda'
    }
  },
  {
    id: 'clf-d3-11',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html',
    q: {
      en: 'Which AWS serverless compute engine runs Amazon ECS and Amazon EKS containers without managing EC2 servers?',
      id: 'Mesin komputasi serverless AWS mana yang menjalankan container Amazon ECS dan Amazon EKS tanpa mengelola server EC2?'
    },
    options: [
      { en: 'Amazon ECR', id: 'Amazon ECR' },
      { en: 'AWS Batch', id: 'AWS Batch' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' },
      { en: 'AWS Fargate', id: 'AWS Fargate' }
    ],
    answer: 3,
    why: {
      en: 'AWS Fargate is a serverless compute engine for both Amazon ECS and Amazon EKS that lets you run containers without provisioning, patching, or scaling underlying EC2 instances.',
      id: 'AWS Fargate adalah mesin komputasi serverless untuk Amazon ECS dan Amazon EKS yang memungkinkan kamu menjalankan container tanpa menyediakan, mem-patch, atau menskalakan instance EC2 di bawahnya.'
    },
    wrong: [
      { en: 'Amazon ECR is a container image registry for storing images rather than a compute engine that runs containers.', id: 'Amazon ECR adalah registri penyimpan image container, bukan mesin komputasi yang menjalankan container.' },
      { en: 'AWS Batch runs scheduled batch computing jobs rather than serving as the serverless compute engine for ECS and EKS.', id: 'AWS Batch untuk pekerjaan komputasi batch terjadwal, bukan mesin serverless untuk container ECS dan EKS.' },
      { en: 'AWS Elastic Beanstalk is a PaaS for web apps that still provisions EC2 instances under the hood.', id: 'AWS Elastic Beanstalk adalah PaaS aplikasi web yang di belakang layar tetap membuat instance EC2.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon ECS and Amazon EKS containers', 'container Amazon ECS dan EKS', 'Pasangan langsung AWS Fargate'],
      ['without managing EC2 servers', 'tanpa mengelola server EC2', 'Serverless containers -> AWS Fargate']
    ],
    tip: {
      en: 'Run ECS / EKS containers without managing EC2 nodes -> AWS Fargate',
      id: 'Jalankan container ECS / EKS tanpa urus server EC2 -> AWS Fargate'
    }
  },
  {
    id: 'clf-d3-12',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html',
    q: {
      en: 'A web store needs to distribute incoming HTTPS traffic across healthy EC2 instances and automatically adjust instance count with demand. Which services fit BEST?',
      id: 'Sebuah toko web perlu mendistribusikan traffic HTTPS masuk ke instance EC2 yang sehat dan menyesuaikan jumlah instance otomatis sesuai permintaan. Layanan mana yang PALING cocok?'
    },
    options: [
      { en: 'Elastic Load Balancing and EC2 Auto Scaling', id: 'Elastic Load Balancing dan EC2 Auto Scaling' },
      { en: 'Amazon Route 53 and AWS Systems Manager', id: 'Amazon Route 53 dan AWS Systems Manager' },
      { en: 'Amazon SQS and Amazon S3 Glacier', id: 'Amazon SQS dan Amazon S3 Glacier' },
      { en: 'AWS Direct Connect and Amazon CloudFront', id: 'AWS Direct Connect dan Amazon CloudFront' }
    ],
    answer: 0,
    why: {
      en: 'Elastic Load Balancing (such as an Application Load Balancer) distributes incoming HTTPS traffic across healthy EC2 targets, while Amazon EC2 Auto Scaling automatically adds or removes instances as demand changes.',
      id: 'Elastic Load Balancing (seperti Application Load Balancer) membagi traffic HTTPS masuk ke target EC2 yang sehat, sedangkan Amazon EC2 Auto Scaling otomatis menambah atau mengurangi instance mengikuti permintaan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Route 53 provides DNS routing and Systems Manager manages server operations rather than load balancing HTTPS traffic and scaling EC2 fleets.', id: 'Route 53 untuk DNS dan Systems Manager untuk operasi server, bukan membagi traffic HTTPS dan menskalakan fleet EC2.' },
      { en: 'SQS queues messages and S3 Glacier archives objects rather than distributing live HTTPS traffic or scaling EC2 instances.', id: 'SQS adalah antrean pesan dan S3 Glacier adalah arsip objek, bukan pembagi traffic HTTPS atau auto scaling EC2.' },
      { en: 'Direct Connect provides private on-premises links and CloudFront caches content at edge locations rather than scaling backend EC2 fleets.', id: 'Direct Connect untuk jalur privat on-premises dan CloudFront untuk cache edge, bukan menskalakan jumlah EC2 backend.' }
    ],
    keywords: [
      ['distribute incoming HTTPS traffic', 'mendistribusikan traffic HTTPS masuk', 'Pembagian traffic sehat -> Elastic Load Balancing'],
      ['automatically adjust instance count', 'menyesuaikan jumlah instance otomatis', 'Elastisitas EC2 -> EC2 Auto Scaling']
    ],
    tip: {
      en: 'Distribute traffic across healthy instances -> ELB | Auto-adjust instance count -> EC2 Auto Scaling',
      id: 'Bagi traffic ke instance sehat -> ELB | Tambah/kurangi instance otomatis -> EC2 Auto Scaling'
    }
  },
  {
    id: 'clf-d3-13',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html',
    q: {
      en: 'Which AWS service lets developers upload web application code while AWS automatically handles provisioning, load balancing, and scaling?',
      id: 'Layanan AWS mana yang memungkinkan developer cukup mengunggah kode aplikasi web sementara AWS otomatis mengurus provisioning, load balancing, dan scaling?'
    },
    options: [
      { en: 'Amazon Lightsail', id: 'Amazon Lightsail' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' },
      { en: 'Amazon EC2 Auto Scaling', id: 'Amazon EC2 Auto Scaling' },
      { en: 'AWS CloudFormation', id: 'AWS CloudFormation' }
    ],
    answer: 1,
    why: {
      en: 'AWS Elastic Beanstalk is a managed platform where developers upload application code and AWS automatically handles capacity provisioning, load balancing, auto scaling, and application health monitoring.',
      id: 'AWS Elastic Beanstalk adalah platform terkelola tempat developer cukup mengunggah kode aplikasi lalu AWS otomatis menangani provisioning kapasitas, load balancing, auto scaling, dan monitoring kesehatan.'
    },
    wrong: [
      { en: 'Amazon Lightsail provides simple fixed-price virtual servers rather than automatically orchestrating load balancing and scaling from uploaded app packages.', id: 'Amazon Lightsail menyediakan server virtual sederhana berharga tetap, bukan otomatis mengelola load balancing dan scaling dari unggahan kode.' },
      { en: '', id: '' },
      { en: 'Amazon EC2 Auto Scaling adjusts instance counts only; it does not deploy web application code packages or manage full application stacks.', id: 'Amazon EC2 Auto Scaling hanya mengatur jumlah instance, bukan men-deploy paket kode aplikasi web secara penuh.' },
      { en: 'AWS CloudFormation requires writing infrastructure templates rather than simply uploading web application code for managed deployment.', id: 'AWS CloudFormation mengharuskan penulisan template infrastruktur, bukan sekadar mengunggah kode aplikasi web.' }
    ],
    keywords: [
      ['upload web application code', 'mengunggah kode aplikasi web', 'Ciri khas PaaS -> AWS Elastic Beanstalk'],
      ['handles provisioning, load balancing, and scaling', 'mengurus provisioning, load balancing, dan scaling', 'Fungsi inti AWS Elastic Beanstalk']
    ],
    tip: {
      en: 'Upload web app code + AWS automates provisioning, ELB & scaling -> AWS Elastic Beanstalk',
      id: 'Unggah kode web + AWS urus provisioning, ELB & scaling otomatis -> AWS Elastic Beanstalk'
    }
  },
  {
    id: 'clf-d3-14',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html',
    q: {
      en: 'Which AWS-managed relational database is compatible with MySQL and PostgreSQL and offers higher throughput with auto-scaling storage?',
      id: 'Database relasional terkelola AWS mana yang kompatibel dengan MySQL dan PostgreSQL serta menawarkan throughput lebih tinggi dengan storage yang auto-scale?'
    },
    options: [
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' },
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon Aurora', id: 'Amazon Aurora' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Aurora is a cloud-native relational database compatible with MySQL and PostgreSQL, offering significantly higher throughput than standard engines along with distributed, auto-scaling storage across Availability Zones.',
      id: 'Amazon Aurora adalah database relasional cloud-native yang kompatibel dengan MySQL dan PostgreSQL, menawarkan throughput jauh lebih tinggi serta storage terdistribusi yang auto-scale lintas Availability Zone.'
    },
    wrong: [
      { en: 'Amazon DynamoDB is a serverless NoSQL key-value database, not a MySQL- or PostgreSQL-compatible relational engine.', id: 'Amazon DynamoDB adalah database NoSQL key-value, bukan database relasional kompatibel MySQL atau PostgreSQL.' },
      { en: 'Amazon ElastiCache is an in-memory caching service rather than a durable relational database.', id: 'Amazon ElastiCache adalah layanan cache in-memory, bukan database relasional persisten.' },
      { en: '', id: '' },
      { en: 'Amazon Neptune is a graph database for connected relationships rather than a MySQL or PostgreSQL relational database.', id: 'Amazon Neptune adalah graph database untuk data berelasi, bukan database relasional MySQL atau PostgreSQL.' }
    ],
    keywords: [
      ['compatible with MySQL and PostgreSQL', 'kompatibel dengan MySQL dan PostgreSQL', 'Relasional cloud-native -> Amazon Aurora'],
      ['higher throughput with auto-scaling storage', 'throughput lebih tinggi & storage auto-scale', 'Keunggulan khas Amazon Aurora']
    ],
    tip: {
      en: 'Cloud-native MySQL/PostgreSQL + high throughput + auto-scaling storage -> Amazon Aurora',
      id: 'Relasional cloud-native MySQL/PostgreSQL + throughput tinggi + storage auto-scale -> Amazon Aurora'
    }
  },
  {
    id: 'clf-d3-15',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html',
    q: {
      en: 'Which fully managed, serverless AWS NoSQL database stores key-value pairs with fast, predictable performance at any scale?',
      id: 'Database NoSQL serverless AWS yang terkelola penuh mana yang menyimpan pasangan key-value dengan performa cepat dan konsisten pada skala berapa pun?'
    },
    options: [
      { en: 'Amazon RDS for MySQL', id: 'Amazon RDS for MySQL' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon DocumentDB', id: 'Amazon DocumentDB' },
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' }
    ],
    answer: 3,
    why: {
      en: 'Amazon DynamoDB is a fully managed, serverless NoSQL key-value and document database designed for fast, predictable performance at virtually any scale.',
      id: 'Amazon DynamoDB adalah database NoSQL key-value dan dokumen serverless terkelola penuh yang dirancang untuk performa cepat dan konsisten di hampir semua skala.'
    },
    wrong: [
      { en: 'Amazon RDS for MySQL is a relational SQL database rather than a serverless key-value NoSQL service.', id: 'Amazon RDS for MySQL adalah database relasional SQL, bukan layanan NoSQL key-value serverless.' },
      { en: 'Amazon Redshift is an analytical SQL data warehouse for reporting rather than a key-value operational database.', id: 'Amazon Redshift adalah data warehouse analitik SQL, bukan database operasional key-value.' },
      { en: 'Amazon DocumentDB is a document database that works with MongoDB applications rather than a serverless key-value database.', id: 'Amazon DocumentDB adalah database dokumen kompatibel MongoDB berbasis cluster, bukan key-value serverless.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['serverless AWS NoSQL database', 'database NoSQL serverless AWS', 'Menunjuk langsung ke Amazon DynamoDB'],
      ['key-value pairs', 'pasangan key-value', 'Model data utama Amazon DynamoDB']
    ],
    tip: {
      en: 'Serverless NoSQL key-value + fast predictable performance at any scale -> Amazon DynamoDB',
      id: 'NoSQL key-value serverless + performa cepat di skala apa pun -> Amazon DynamoDB'
    }
  },
  {
    id: 'clf-d3-16',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html',
    q: {
      en: 'Which AWS in-memory caching service offloads frequent database read queries such as gaming leaderboards from Amazon RDS?',
      id: 'Layanan caching in-memory AWS mana yang meringankan query baca database berulang seperti papan peringkat game dari Amazon RDS?'
    },
    options: [
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon S3 Glacier', id: 'Amazon S3 Glacier' },
      { en: 'Amazon Athena', id: 'Amazon Athena' },
      { en: 'AWS Glue', id: 'AWS Glue' }
    ],
    answer: 0,
    why: {
      en: 'Amazon ElastiCache provides fully managed in-memory caching (supporting Valkey, Redis, and Memcached) that serves frequent read queries such as leaderboards and session data at very low latency.',
      id: 'Amazon ElastiCache menyediakan caching in-memory terkelola (mendukung Valkey, Redis, dan Memcached) untuk melayani query baca berulang seperti leaderboard dan sesi dengan latensi sangat rendah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon S3 Glacier is low-cost archival storage rather than an in-memory database cache.', id: 'Amazon S3 Glacier adalah penyimpanan arsip berbiaya rendah, bukan cache in-memory.' },
      { en: 'Amazon Athena runs ad-hoc SQL queries on Amazon S3 files rather than caching live RDS reads in memory.', id: 'Amazon Athena untuk query SQL ad-hoc di file S3, bukan caching baca RDS di memori.' },
      { en: 'AWS Glue is a serverless ETL and Data Catalog service rather than an in-memory cache.', id: 'AWS Glue adalah layanan ETL dan Data Catalog serverless, bukan cache in-memory.' }
    ],
    keywords: [
      ['in-memory caching service', 'layanan caching in-memory', 'Definisi Amazon ElastiCache'],
      ['gaming leaderboards', 'papan peringkat game', 'Use case klasik Amazon ElastiCache']
    ],
    tip: {
      en: 'Offload frequent DB reads + leaderboards + in-memory cache -> Amazon ElastiCache',
      id: 'Ringankan baca DB + leaderboard + cache in-memory -> Amazon ElastiCache'
    }
  },
  {
    id: 'clf-d3-17',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/neptune/latest/userguide/intro.html',
    q: {
      en: 'Which purpose-built AWS graph database stores and queries highly connected relationships for fraud detection and social networks?',
      id: 'Database graf AWS yang dibuat khusus mana yang menyimpan dan menelusuri relasi yang saling terhubung erat untuk deteksi fraud dan jejaring sosial?'
    },
    options: [
      { en: 'Amazon RDS', id: 'Amazon RDS' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Neptune is a fast, fully managed graph database purpose-built for storing and navigating highly connected datasets such as fraud detection networks, social graphs, and recommendation engines.',
      id: 'Amazon Neptune adalah graph database terkelola penuh yang dirancang khusus untuk menyimpan dan menelusuri dataset dengan relasi saling terhubung erat seperti deteksi fraud, jejaring sosial, dan mesin rekomendasi.'
    },
    wrong: [
      { en: 'Amazon RDS hosts relational SQL databases rather than a purpose-built graph database engine.', id: 'Amazon RDS menjalankan database relasional SQL, bukan engine graph database khusus.' },
      { en: '', id: '' },
      { en: 'Amazon Redshift is a columnar analytical data warehouse rather than a graph relationship database.', id: 'Amazon Redshift adalah data warehouse analitik kolumnar, bukan graph database.' },
      { en: 'Amazon ElastiCache is an in-memory caching service rather than a persistent graph database.', id: 'Amazon ElastiCache adalah layanan cache in-memory, bukan graph database persisten.' }
    ],
    keywords: [
      ['graph database', 'database graf', 'Purpose-built graph DB -> Amazon Neptune'],
      ['highly connected relationships', 'relasi yang saling terhubung erat', 'Fraud detection & social networks -> Amazon Neptune']
    ],
    tip: {
      en: 'Highly connected relationships (social networks, fraud detection, knowledge graphs) -> Amazon Neptune',
      id: 'Relasi saling terhubung erat (jejaring sosial, deteksi fraud) -> Amazon Neptune'
    }
  },
  {
    id: 'clf-d3-18',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html',
    q: {
      en: 'When is hosting a database directly on Amazon EC2 preferable over using Amazon RDS?',
      id: 'Kapan menjalankan database langsung di atas Amazon EC2 lebih dipilih dibandingkan memakai Amazon RDS?'
    },
    options: [
      { en: 'When AWS should manage OS patching and failover', id: 'Saat AWS diinginkan mengurus patch OS dan failover' },
      { en: 'When the team wants minimal database maintenance', id: 'Saat tim menginginkan perawatan database seminimal mungkin' },
      { en: 'When full OS access or a custom engine is needed', id: 'Saat akses penuh OS atau engine khusus dibutuhkan' },
      { en: 'When serverless automatic scaling is the top goal', id: 'Saat penskalaan otomatis serverless jadi tujuan utama' }
    ],
    answer: 2,
    why: {
      en: 'Running a database on Amazon EC2 gives full control over the operating system, custom configurations, and database engines not supported by Amazon RDS, at the trade-off of managing patching and backups yourself.',
      id: 'Menjalankan database di Amazon EC2 memberi kontrol penuh atas sistem operasi, konfigurasi custom, dan engine database yang tidak didukung Amazon RDS, dengan konsekuensi tim mengurus sendiri patching dan backup.'
    },
    wrong: [
      { en: 'Automated OS patching and Multi-AZ failover are key benefits of managed Amazon RDS rather than self-managed EC2.', id: 'Patching OS otomatis dan Multi-AZ failover adalah keunggulan utama Amazon RDS terkelola, bukan EC2 mandiri.' },
      { en: 'Minimal database maintenance favors managed AWS databases such as Amazon RDS, Aurora, or DynamoDB.', id: 'Perawatan database seminimal mungkin justru alasan memilih layanan terkelola seperti RDS, Aurora, atau DynamoDB.' },
      { en: '', id: '' },
      { en: 'Serverless automatic scaling points to Amazon Aurora Serverless or Amazon DynamoDB rather than EC2.', id: 'Penskalaan otomatis serverless mengarah ke Aurora Serverless atau DynamoDB, bukan EC2.' }
    ],
    keywords: [
      ['hosting a database directly on Amazon EC2', 'menjalankan database langsung di EC2', 'Pilih EC2 hanya bila butuh kontrol penuh OS atau engine custom'],
      ['preferable over using Amazon RDS', 'lebih dipilih dibanding RDS', 'Trade-off kontrol penuh vs layanan terkelola']
    ],
    tip: {
      en: 'Need full OS control / unsupported DB engine -> DB on EC2 | Less admin overhead -> Managed RDS',
      id: 'Butuh kontrol penuh OS / engine tak didukung RDS -> DB di EC2 | Minim admin -> Managed RDS'
    }
  },
  {
    id: 'clf-d3-19',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
    q: {
      en: 'Which Amazon VPC feature operates statelessly at the subnet level and supports explicit allow and deny rules?',
      id: 'Fitur Amazon VPC mana yang bekerja secara stateless di tingkat subnet serta mendukung aturan allow dan deny eksplisit?'
    },
    options: [
      { en: 'Security Group', id: 'Security Group' },
      { en: 'AWS IAM Policy', id: 'AWS IAM Policy' },
      { en: 'Internet Gateway', id: 'Internet Gateway' },
      { en: 'Network ACL (NACL)', id: 'Network ACL (NACL)' }
    ],
    answer: 3,
    why: {
      en: 'Network ACLs (NACLs) operate at the subnet level, are stateless (return traffic must be explicitly permitted), and support both allow and deny rules evaluated in numbered order.',
      id: 'Network ACL (NACL) bekerja di tingkat subnet, bersifat stateless (traffic balasan harus diizinkan eksplisit), dan mendukung aturan allow maupun deny secara berurutan.'
    },
    wrong: [
      { en: 'Security Groups operate at the instance level, are stateful, and support only allow rules with no explicit deny.', id: 'Security Group bekerja di tingkat instance, bersifat stateful, dan hanya mendukung aturan allow tanpa deny eksplisit.' },
      { en: 'IAM policies control permissions for AWS accounts and users rather than filtering subnet traffic.', id: 'IAM policy mengatur izin akun dan pengguna AWS, bukan menyaring lalu lintas subnet.' },
      { en: 'An Internet Gateway connects a VPC to the public internet rather than enforcing subnet allow and deny rules.', id: 'Internet Gateway menghubungkan VPC ke internet publik, bukan menerapkan aturan allow dan deny subnet.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['statelessly at the subnet level', 'stateless di tingkat subnet', 'Ciri khas Network ACL (NACL)'],
      ['explicit allow and deny rules', 'aturan allow dan deny eksplisit', 'Security Group hanya Allow; butuh Deny -> NACL']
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
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html',
    q: {
      en: 'Servers in a private VPC subnet need outbound internet access for software updates while blocking inbound internet traffic. Which component should be added?',
      id: 'Server di dalam private subnet VPC memerlukan akses internet keluar untuk pembaruan software sembari memblokir traffic masuk dari internet. Komponen mana yang harus ditambahkan?'
    },
    options: [
      { en: 'NAT Gateway', id: 'NAT Gateway' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'AWS Client VPN', id: 'AWS Client VPN' }
    ],
    answer: 0,
    why: {
      en: 'A NAT Gateway placed in a public subnet lets instances in private subnets initiate outbound connections to the internet (such as downloading updates) while preventing external hosts from initiating inbound connections.',
      id: 'NAT Gateway yang ditempatkan di public subnet memungkinkan instance di private subnet membuat koneksi keluar ke internet (misalnya unduh pembaruan) sembari mencegah koneksi masuk dari luar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Direct Connect establishes a private link to an on-premises data center rather than outbound internet access for private subnets.', id: 'AWS Direct Connect adalah jalur privat ke data center on-premises, bukan akses internet keluar untuk private subnet.' },
      { en: 'Amazon CloudFront is a content delivery network for web viewers rather than an outbound gateway for private servers.', id: 'Amazon CloudFront adalah CDN untuk pengguna web, bukan gerbang internet keluar bagi server privat.' },
      { en: 'AWS Client VPN connects remote user devices into a VPC rather than providing private servers outbound internet access.', id: 'AWS Client VPN menghubungkan perangkat pengguna remote ke VPC, bukan memberi akses internet keluar bagi server privat.' }
    ],
    keywords: [
      ['private VPC subnet', 'private subnet VPC', 'Tidak punya akses internet langsung'],
      ['outbound internet access', 'akses internet keluar', 'Outbound only + blokir inbound -> NAT Gateway']
    ],
    tip: {
      en: 'Private subnet outbound internet (updates) + block inbound -> NAT Gateway',
      id: 'Private subnet akses internet keluar + blokir masuk -> NAT Gateway'
    }
  },
  {
    id: 'clf-d3-21',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html',
    q: {
      en: 'Which AWS service registers domain names, translates names to IP addresses, and routes traffic with health checks?',
      id: 'Layanan AWS mana yang mendaftarkan nama domain, menerjemahkan nama menjadi alamat IP, dan merutekan traffic dengan health check?'
    },
    options: [
      { en: 'Amazon API Gateway', id: 'Amazon API Gateway' },
      { en: 'Amazon Route 53', id: 'Amazon Route 53' },
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Route 53 is a highly available cloud Domain Name System (DNS) service offering domain registration, DNS name-to-IP translation, routing policies, and automated health checks.',
      id: 'Amazon Route 53 adalah layanan Domain Name System (DNS) cloud yang sangat andal dengan fitur registrasi domain, terjemahan nama ke IP, kebijakan routing, dan health check otomatis.'
    },
    wrong: [
      { en: 'Amazon API Gateway creates and manages application APIs rather than registering domains or serving DNS records.', id: 'Amazon API Gateway mengelola API aplikasi, bukan registrasi domain atau DNS.' },
      { en: '', id: '' },
      { en: 'AWS PrivateLink provides private VPC connectivity to services without crossing the public internet.', id: 'AWS PrivateLink menyediakan konektivitas privat antar-VPC dan layanan tanpa internet publik.' },
      { en: 'AWS Transit Gateway acts as a central hub connecting multiple VPCs and on-premises networks.', id: 'AWS Transit Gateway adalah hub jaringan penghubung banyak VPC dan jaringan on-premises.' }
    ],
    keywords: [
      ['registers domain names', 'mendaftarkan nama domain', 'Registrasi domain -> Amazon Route 53'],
      ['translates names to IP addresses', 'menerjemahkan nama ke alamat IP', 'Layanan DNS AWS -> Amazon Route 53']
    ],
    tip: {
      en: 'DNS + domain registration + health checks & failover routing -> Amazon Route 53',
      id: 'DNS + registrasi domain + health check & failover -> Amazon Route 53'
    }
  },
  {
    id: 'clf-d3-22',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html',
    q: {
      en: 'Which AWS service provides a dedicated private network connection from on-premises facilities to AWS bypassing the public internet?',
      id: 'Layanan AWS mana yang menyediakan koneksi jaringan privat khusus dari fasilitas on-premises ke AWS tanpa melewati internet publik?'
    },
    options: [
      { en: 'AWS Site-to-Site VPN', id: 'AWS Site-to-Site VPN' },
      { en: 'Internet Gateway', id: 'Internet Gateway' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'AWS Client VPN', id: 'AWS Client VPN' }
    ],
    answer: 2,
    why: {
      en: 'AWS Direct Connect establishes a dedicated physical network connection between your on-premises environment and AWS, bypassing the public internet for consistent bandwidth and lower latency.',
      id: 'AWS Direct Connect membangun koneksi jaringan fisik khusus antara on-premises dan AWS tanpa melewati internet publik sehingga bandwidth lebih konsisten dan latensi lebih rendah.'
    },
    wrong: [
      { en: 'AWS Site-to-Site VPN creates an encrypted tunnel over the public internet rather than bypassing it.', id: 'AWS Site-to-Site VPN membuat terowongan terenkripsi melewati internet publik, bukan melewatinya secara privat.' },
      { en: 'An Internet Gateway connects a VPC to the public internet rather than providing a dedicated private on-premises link.', id: 'Internet Gateway menghubungkan VPC ke internet publik, bukan jalur privat khusus dari on-premises.' },
      { en: '', id: '' },
      { en: 'AWS Client VPN connects individual remote users over the public internet rather than a dedicated private facility link.', id: 'AWS Client VPN menghubungkan pengguna remote individu lewat internet publik, bukan jalur privat khusus fasilitas.' }
    ],
    keywords: [
      ['dedicated private network connection', 'koneksi jaringan privat khusus', 'Ciri khas AWS Direct Connect'],
      ['bypassing the public internet', 'tanpa melewati internet publik', 'Jalur fisik privat -> AWS Direct Connect']
    ],
    tip: {
      en: 'Dedicated private link bypassing public internet -> AWS Direct Connect | Encrypted over internet -> Site-to-Site VPN',
      id: 'Jalur privat tanpa internet publik -> Direct Connect | Terenkripsi lewat internet -> Site-to-Site VPN'
    }
  },
  {
    id: 'clf-d3-23',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html',
    q: {
      en: 'Which AWS service connects many Amazon VPCs and on-premises networks together through a single central hub?',
      id: 'Layanan AWS mana yang menghubungkan banyak Amazon VPC dan jaringan on-premises bersama-sama melalui satu hub terpusat?'
    },
    options: [
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' },
      { en: 'Amazon API Gateway', id: 'Amazon API Gateway' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 3,
    why: {
      en: 'AWS Transit Gateway acts as a central cloud router (hub-and-spoke topology) that connects multiple Amazon VPCs and on-premises networks through a single gateway instead of managing complex point-to-point meshes.',
      id: 'AWS Transit Gateway bertindak sebagai router cloud terpusat (topologi hub-and-spoke) yang menghubungkan banyak Amazon VPC dan jaringan on-premises melalui satu gateway tanpa jaringan peering satu-ke-satu yang rumit.'
    },
    wrong: [
      { en: 'Amazon CloudFront is a web CDN for end users rather than an internal VPC interconnection hub.', id: 'Amazon CloudFront adalah CDN web untuk pengguna akhir, bukan hub penghubung internal antar-VPC.' },
      { en: 'AWS Global Accelerator routes global user traffic to public endpoints rather than interconnecting internal VPCs.', id: 'AWS Global Accelerator merutekan traffic pengguna global ke endpoint publik, bukan menghubungkan banyak VPC internal.' },
      { en: 'Amazon API Gateway manages application API endpoints rather than acting as a multi-VPC network hub.', id: 'Amazon API Gateway mengelola endpoint API aplikasi, bukan hub jaringan multi-VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['many Amazon VPCs and on-premises networks', 'banyak Amazon VPC dan jaringan on-premises', 'Skala banyak jaringan butuh hub terpusat'],
      ['single central hub', 'satu hub terpusat', 'Hub-and-spoke -> AWS Transit Gateway']
    ],
    tip: {
      en: 'Connect many VPCs + on-premises through one central hub -> AWS Transit Gateway',
      id: 'Hubungkan banyak VPC + on-premises lewat satu hub pusat -> AWS Transit Gateway'
    }
  },
  {
    id: 'clf-d3-24',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html',
    q: {
      en: 'A firm must store rarely accessed compliance archives in Amazon S3 at the LOWEST storage cost, and multi-hour retrieval is acceptable. Which storage class fits BEST?',
      id: 'Sebuah perusahaan harus menyimpan arsip kepatuhan yang sangat jarang diakses di Amazon S3 dengan biaya penyimpanan TERENDAH, dan waktu pengambilan beberapa jam dapat diterima. Kelas storage mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon S3 Glacier Deep Archive', id: 'Amazon S3 Glacier Deep Archive' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' },
      { en: 'Amazon S3 Standard-IA', id: 'Amazon S3 Standard-IA' },
      { en: 'Amazon S3 Glacier Instant Retrieval', id: 'Amazon S3 Glacier Instant Retrieval' }
    ],
    answer: 0,
    why: {
      en: 'Amazon S3 Glacier Deep Archive is the lowest-cost Amazon S3 storage class, built for long-term archives accessed once or twice a year where multi-hour retrieval times (typically 12 hours) are acceptable.',
      id: 'Amazon S3 Glacier Deep Archive adalah kelas penyimpanan Amazon S3 termurah, dirancang untuk arsip jangka panjang yang sangat jarang diakses ketika waktu pengambilan beberapa jam dapat diterima.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon S3 Standard is meant for frequently accessed data and costs significantly more than archival classes.', id: 'Amazon S3 Standard ditujukan untuk data yang sering diakses dan jauh lebih mahal daripada kelas arsip.' },
      { en: 'Amazon S3 Standard-IA is for infrequently accessed data requiring immediate access, costing much more than Glacier Deep Archive.', id: 'Amazon S3 Standard-IA untuk data jarang diakses yang butuh akses instan, jauh lebih mahal daripada Glacier Deep Archive.' },
      { en: 'Amazon S3 Glacier Instant Retrieval costs more because it provides immediate retrieval rather than multi-hour restore times.', id: 'Amazon S3 Glacier Instant Retrieval lebih mahal karena memberi pengambilan instan, bukan waktu pemulihan beberapa jam.' }
    ],
    keywords: [
      ['LOWEST storage cost', 'biaya penyimpanan TERENDAH', 'Kelas S3 termurah -> Amazon S3 Glacier Deep Archive'],
      ['multi-hour retrieval is acceptable', 'waktu pengambilan beberapa jam dapat diterima', 'Arsip dingin jangka panjang -> S3 Glacier Deep Archive']
    ],
    tip: {
      en: 'Lowest-cost long-term S3 archive + multi-hour retrieval OK -> S3 Glacier Deep Archive',
      id: 'Arsip S3 termurah jangka panjang + tunggu beberapa jam boleh -> S3 Glacier Deep Archive'
    }
  },
  {
    id: 'clf-d3-25',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html',
    q: {
      en: 'Which Amazon S3 storage class automatically optimizes storage costs when object access patterns are unknown or changing?',
      id: 'Kelas penyimpanan Amazon S3 mana yang otomatis mengoptimalkan biaya penyimpanan ketika pola akses objek tidak diketahui atau terus berubah?'
    },
    options: [
      { en: 'Amazon S3 One Zone-IA', id: 'Amazon S3 One Zone-IA' },
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Glacier Flexible Retrieval', id: 'Amazon S3 Glacier Flexible Retrieval' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 Intelligent-Tiering automatically monitors object access patterns and moves data to the most cost-effective access tier without retrieval fees when access patterns are unknown or changing.',
      id: 'Amazon S3 Intelligent-Tiering memantau pola akses objek secara otomatis dan memindahkannya ke tier paling hemat tanpa biaya retrieval saat pola akses tidak diketahui atau berubah-ubah.'
    },
    wrong: [
      { en: 'Amazon S3 One Zone-IA stores infrequently accessed data in a single Availability Zone and does not automatically change tiers.', id: 'Amazon S3 One Zone-IA menyimpan data jarang diakses di satu Availability Zone dan tidak memindahkan tier otomatis.' },
      { en: '', id: '' },
      { en: 'Amazon S3 Glacier Flexible Retrieval is a cold archival class with retrieval wait times rather than automatic access-pattern tiering.', id: 'Amazon S3 Glacier Flexible Retrieval adalah kelas arsip dingin dengan waktu tunggu retrieval, bukan perpindahan tier otomatis.' },
      { en: 'Amazon S3 Standard keeps all objects at the frequent-access rate even when they become rarely accessed.', id: 'Amazon S3 Standard menahan semua objek di tarif akses sering walau sudah jarang dibuka.' }
    ],
    keywords: [
      ['automatically optimizes storage costs', 'otomatis mengoptimalkan biaya penyimpanan', 'Perpindahan tier otomatis -> S3 Intelligent-Tiering'],
      ['unknown or changing', 'tidak diketahui atau terus berubah', 'Kata kunci wajib -> Amazon S3 Intelligent-Tiering']
    ],
    tip: {
      en: 'Unknown or changing S3 access patterns -> Amazon S3 Intelligent-Tiering',
      id: 'Pola akses S3 tidak diketahui / berubah-ubah -> Amazon S3 Intelligent-Tiering'
    }
  },
  {
    id: 'clf-d3-26',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html',
    q: {
      en: 'Which persistent block storage service attaches to an Amazon EC2 instance and retains data across stop-start cycles?',
      id: 'Layanan block storage persisten mana yang dipasang ke instance Amazon EC2 dan mempertahankan data meskipun instance dihentikan lalu dinyalakan lagi?'
    },
    options: [
      { en: 'EC2 Instance Store', id: 'EC2 Instance Store' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' },
      { en: 'Amazon EBS', id: 'Amazon EBS' },
      { en: 'Amazon EFS', id: 'Amazon EFS' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Elastic Block Store (Amazon EBS) provides persistent block-level volumes attached to Amazon EC2 instances; data persists independently of instance stop and start cycles.',
      id: 'Amazon Elastic Block Store (Amazon EBS) menyediakan volume block storage persisten yang menempel ke instance Amazon EC2; datanya tetap tersimpan saat instance dihentikan dan dinyalakan lagi.'
    },
    wrong: [
      { en: 'EC2 Instance Store is temporary local storage whose data is lost whenever the EC2 instance stops or terminates.', id: 'EC2 Instance Store adalah penyimpanan lokal sementara yang datanya langsung hilang saat instance berhenti atau dihentikan.' },
      { en: 'Amazon S3 Standard is object storage accessed over the web rather than an attached block volume for EC2.', id: 'Amazon S3 Standard adalah object storage berbasis web, bukan volume block storage untuk EC2.' },
      { en: '', id: '' },
      { en: 'Amazon EFS is a shared network file system (NFS) rather than a block storage volume attached to an EC2 instance.', id: 'Amazon EFS adalah file system jaringan bersama (NFS), bukan volume block storage untuk EC2.' }
    ],
    keywords: [
      ['persistent block storage', 'block storage persisten', 'Persisten -> Amazon EBS (bukan Instance Store)'],
      ['retains data across stop-start cycles', 'mempertahankan data saat stop-start', 'Ciri khas Amazon EBS']
    ],
    tip: {
      en: 'Persistent block storage for EC2 -> Amazon EBS | Temporary disk lost on stop -> Instance Store',
      id: 'Block storage persisten untuk EC2 -> Amazon EBS | Disk sementara hilang saat stop -> Instance Store'
    }
  },
  {
    id: 'clf-d3-27',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html',
    q: {
      en: 'Which AWS storage service provides elastic shared NFS file storage for multiple Linux EC2 instances across Availability Zones?',
      id: 'Layanan penyimpanan AWS mana yang menyediakan shared NFS file storage elastis bagi banyak instance EC2 Linux lintas Availability Zone?'
    },
    options: [
      { en: 'Amazon EBS', id: 'Amazon EBS' },
      { en: 'Amazon S3 Glacier', id: 'Amazon S3 Glacier' },
      { en: 'EC2 Instance Store', id: 'EC2 Instance Store' },
      { en: 'Amazon EFS', id: 'Amazon EFS' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Elastic File System (Amazon EFS) is a serverless, elastic NFS file system that can be mounted simultaneously by many Linux EC2 instances across multiple Availability Zones.',
      id: 'Amazon Elastic File System (Amazon EFS) adalah file system NFS serverless yang elastis dan dapat di-mount bersamaan oleh banyak instance EC2 Linux di beberapa Availability Zone.'
    },
    wrong: [
      { en: 'Amazon EBS volumes are tied to a single Availability Zone rather than serving as a multi-AZ shared NFS file system.', id: 'Volume Amazon EBS terikat pada satu Availability Zone saja, bukan shared NFS lintas AZ.' },
      { en: 'Amazon S3 Glacier is cold object archival storage rather than a live shared file system.', id: 'Amazon S3 Glacier adalah arsip objek dingin, bukan file system aktif bersama.' },
      { en: 'EC2 Instance Store is temporary local storage pinned to a single physical host.', id: 'EC2 Instance Store adalah disk lokal sementara yang terikat ke satu host fisik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['shared NFS file storage', 'shared NFS file storage', 'Protokol inti Amazon EFS'],
      ['multiple Linux EC2 instances across Availability Zones', 'banyak EC2 Linux lintas AZ', 'Shared file Linux multi-AZ -> Amazon EFS']
    ],
    tip: {
      en: 'Shared elastic Linux NFS across multiple AZs -> Amazon EFS | Managed Windows SMB -> Amazon FSx',
      id: 'Shared NFS Linux elastis multi-AZ -> Amazon EFS | Windows SMB terkelola -> Amazon FSx'
    }
  },
  {
    id: 'clf-d3-28',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html',
    q: {
      en: 'Which hybrid AWS service gives on-premises applications low-latency local cached access to files backed by Amazon S3?',
      id: 'Layanan hybrid AWS mana yang memberi aplikasi on-premises akses cache lokal berlatensi rendah ke file yang disimpan di Amazon S3?'
    },
    options: [
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' },
      { en: 'AWS Backup', id: 'AWS Backup' },
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon S3 Glacier', id: 'Amazon S3 Glacier' }
    ],
    answer: 0,
    why: {
      en: 'AWS Storage Gateway connects on-premises applications to AWS cloud storage (including Amazon S3 File Gateway), keeping frequently accessed files cached locally for low-latency access.',
      id: 'AWS Storage Gateway menghubungkan aplikasi on-premises ke penyimpanan cloud AWS (termasuk Amazon S3 File Gateway) sembari menyimpan cache lokal untuk file yang sering diakses agar latensi rendah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Backup centrally schedules and automates backups across AWS services rather than providing a local on-premises cache gateway.', id: 'AWS Backup mengelola jadwal backup terpusat antar layanan AWS, bukan menyediakan gateway cache lokal on-premises.' },
      { en: 'Amazon EFS is a cloud-native NFS file system for Linux workloads rather than an on-premises local cache gateway to Amazon S3.', id: 'Amazon EFS adalah file system NFS di cloud, bukan gateway cache lokal on-premises menuju Amazon S3.' },
      { en: 'Amazon S3 Glacier provides long-term cold archival storage rather than a local on-premises file cache.', id: 'Amazon S3 Glacier adalah penyimpanan arsip dingin jangka panjang, bukan cache file lokal on-premises.' }
    ],
    keywords: [
      ['on-premises applications', 'aplikasi on-premises', 'Kebutuhan storage hybrid -> AWS Storage Gateway'],
      ['low-latency local cached access', 'akses cache lokal berlatensi rendah', 'Definisi langsung AWS Storage Gateway']
    ],
    tip: {
      en: 'On-prem apps + local low-latency cache + cloud S3 backend -> AWS Storage Gateway',
      id: 'Aplikasi on-prem + cache lokal cepat + backend S3 -> AWS Storage Gateway'
    }
  },
  {
    id: 'clf-d3-29',
    domain: 3,
    task: '3.7',
    source: 'https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html',
    q: {
      en: 'A support center wants to convert phone recordings into text, detect customer sentiment, and localize the text into Indonesian. Which AWS AI services accomplish this?',
      id: 'Sebuah pusat layanan ingin mengubah rekaman telepon menjadi teks, mendeteksi sentimen pelanggan, dan melokalkan teks tersebut ke bahasa Indonesia. Layanan AI AWS mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Amazon Polly, Amazon Rekognition, and Amazon Q', id: 'Amazon Polly, Amazon Rekognition, dan Amazon Q' },
      { en: 'Amazon Transcribe, Amazon Comprehend, and Amazon Translate', id: 'Amazon Transcribe, Amazon Comprehend, dan Amazon Translate' },
      { en: 'Amazon Textract, Amazon Lex, and Amazon SageMaker AI', id: 'Amazon Textract, Amazon Lex, dan Amazon SageMaker AI' },
      { en: 'Amazon Kinesis, AWS Glue, and Amazon Redshift', id: 'Amazon Kinesis, AWS Glue, dan Amazon Redshift' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Transcribe converts speech into text, Amazon Comprehend analyzes text sentiment and entities, and Amazon Translate translates text across languages without needing custom ML model training.',
      id: 'Amazon Transcribe mengubah suara menjadi teks, Amazon Comprehend menganalisis sentimen dan entitas teks, dan Amazon Translate menerjemahkan teks lintas bahasa tanpa melatih model ML sendiri.'
    },
    wrong: [
      { en: 'Polly converts text to speech (the reverse of Transcribe), Rekognition analyzes images and video, and Amazon Q is a generative AI assistant.', id: 'Polly mengubah teks jadi suara (kebalikan Transcribe), Rekognition untuk gambar/video, dan Amazon Q adalah asisten AI generatif.' },
      { en: '', id: '' },
      { en: 'Textract extracts text from scanned documents, Lex builds chatbots, and SageMaker AI is for building custom ML models.', id: 'Textract untuk dokumen pindaian, Lex untuk chatbot, dan SageMaker AI untuk melatih model ML custom.' },
      { en: 'Kinesis, Glue, and Redshift are data analytics and warehousing services rather than speech, sentiment, and language AI services.', id: 'Kinesis, Glue, dan Redshift adalah layanan analitik dan data warehouse, bukan layanan AI suara, sentimen, dan bahasa.' }
    ],
    keywords: [
      ['convert phone recordings into text', 'mengubah rekaman telepon menjadi teks', 'Speech-to-text -> Amazon Transcribe'],
      ['detect customer sentiment', 'mendeteksi sentimen pelanggan', 'Analisis sentimen -> Amazon Comprehend'],
      ['localize the text into Indonesian', 'melokalkan teks ke bahasa Indonesia', 'Terjemahan bahasa -> Amazon Translate']
    ],
    tip: {
      en: 'Speech->Text = Transcribe | Sentiment/NLP = Comprehend | Translate = Translate | Text->Speech = Polly',
      id: 'Suara->Teks = Transcribe | Sentimen/NLP = Comprehend | Terjemah = Translate | Teks->Suara = Polly'
    }
  },
  {
    id: 'clf-d3-30',
    domain: 3,
    task: '3.7',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/what-is.html',
    q: {
      en: 'Which serverless AWS analytics service lets analysts run standard SQL queries directly against data stored in Amazon S3?',
      id: 'Layanan analitik serverless AWS mana yang memungkinkan analis menjalankan query SQL standar langsung terhadap data yang tersimpan di Amazon S3?'
    },
    options: [
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon EMR', id: 'Amazon EMR' },
      { en: 'Amazon Athena', id: 'Amazon Athena' },
      { en: 'Amazon Kinesis', id: 'Amazon Kinesis' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Athena is an interactive, serverless query service that lets you analyze data directly in Amazon S3 using standard SQL without provisioning servers or loading data into a database first.',
      id: 'Amazon Athena adalah layanan query interaktif serverless yang memungkinkan analisis data langsung di Amazon S3 memakai SQL standar tanpa menyiapkan server atau memuat data ke database dulu.'
    },
    wrong: [
      { en: 'Amazon Redshift is a data warehouse where data is typically loaded for large-scale analytics rather than quick ad-hoc serverless S3 queries.', id: 'Amazon Redshift adalah data warehouse untuk analitik berskala besar, bukan sekadar query SQL ad-hoc serverless langsung di S3.' },
      { en: 'Amazon EMR provisions managed big-data clusters like Hadoop and Spark rather than serverless ad-hoc SQL queries on S3.', id: 'Amazon EMR menjalankan cluster big data seperti Hadoop dan Spark, bukan query SQL ad-hoc serverless di S3.' },
      { en: '', id: '' },
      { en: 'Amazon Kinesis ingests and processes real-time streaming data rather than querying stored S3 files with SQL.', id: 'Amazon Kinesis menangkap dan memproses data streaming real-time, bukan menjalankan SQL pada file S3.' }
    ],
    keywords: [
      ['serverless AWS analytics service', 'layanan analitik serverless AWS', 'Tanpa server -> Amazon Athena'],
      ['standard SQL queries directly against data stored in Amazon S3', 'query SQL standar langsung di Amazon S3', 'Ciri khas Amazon Athena']
    ],
    tip: {
      en: 'Serverless ad-hoc SQL queries directly on S3 data -> Amazon Athena',
      id: 'Query SQL ad-hoc serverless langsung di data S3 -> Amazon Athena'
    }
  },
  {
    id: 'clf-d3-31',
    domain: 3,
    task: '3.7',
    source: 'https://docs.aws.amazon.com/quick/latest/userguide/what-is.html',
    q: {
      en: 'Which serverless AWS business intelligence service builds interactive dashboards directly from data stored in Amazon S3?',
      id: 'Layanan business intelligence serverless AWS mana yang membangun dashboard interaktif langsung dari data yang tersimpan di Amazon S3?'
    },
    options: [
      { en: 'Amazon Athena', id: 'Amazon Athena' },
      { en: 'AWS Glue', id: 'AWS Glue' },
      { en: 'Amazon Kinesis', id: 'Amazon Kinesis' },
      { en: 'Amazon Quick', id: 'Amazon Quick' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Quick (product pages also refer to AWS Quick / AWS Quick Sight, formerly Amazon QuickSight) is a serverless business intelligence service for creating interactive dashboards and visual reports without managing servers.',
      id: 'Amazon Quick (halaman produk juga menyebut AWS Quick / AWS Quick Sight, dulu Amazon QuickSight) adalah layanan business intelligence serverless untuk membuat dashboard interaktif dan laporan visual tanpa mengelola server.'
    },
    wrong: [
      { en: 'Amazon Athena runs serverless SQL queries on Amazon S3 rather than providing a visual BI dashboarding tool.', id: 'Amazon Athena menjalankan query SQL serverless di S3, bukan alat pembuat dashboard visual BI.' },
      { en: 'AWS Glue provides serverless ETL and a Data Catalog to prepare data rather than visualizing executive dashboards.', id: 'AWS Glue menyediakan ETL serverless dan Data Catalog untuk menyiapkan data, bukan memvisualisasikan dashboard.' },
      { en: 'Amazon Kinesis ingests and processes real-time streaming data rather than building interactive BI dashboards.', id: 'Amazon Kinesis memproses data streaming real-time, bukan membangun dashboard BI interaktif.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['business intelligence service', 'layanan business intelligence', 'BI serverless -> Amazon Quick'],
      ['interactive dashboards', 'dashboard interaktif', 'Visualisasi data -> Amazon Quick']
    ],
    tip: {
      en: 'Serverless BI interactive dashboards -> Amazon Quick (product docs: AWS Quick / Quick Sight)',
      id: 'Dashboard BI interaktif serverless -> Amazon Quick (dokumen produk: AWS Quick / Quick Sight)'
    }
  },
  {
    id: 'clf-d3-32',
    domain: 3,
    task: '3.7',
    source: 'https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html',
    q: {
      en: 'Which AWS service provides a managed platform to build, train, and deploy custom machine learning models?',
      id: 'Layanan AWS mana yang menyediakan platform terkelola untuk membangun, melatih, dan men-deploy model machine learning custom?'
    },
    options: [
      { en: 'Amazon SageMaker AI', id: 'Amazon SageMaker AI' },
      { en: 'Amazon Lex', id: 'Amazon Lex' },
      { en: 'Amazon Rekognition', id: 'Amazon Rekognition' },
      { en: 'Amazon Athena', id: 'Amazon Athena' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SageMaker AI is AWS\'s end-to-end machine learning platform for preparing data and building, training, and deploying custom machine learning models at scale.',
      id: 'Amazon SageMaker AI adalah platform machine learning lengkap dari AWS untuk menyiapkan data serta membangun, melatih, dan men-deploy model machine learning custom berskala besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Lex is a managed conversational chatbot service rather than a general custom ML training platform.', id: 'Amazon Lex adalah layanan pembuat chatbot, bukan platform melatih model ML custom.' },
      { en: 'Amazon Rekognition is a pre-trained computer vision service for images and video rather than a custom ML training platform.', id: 'Amazon Rekognition adalah layanan visi komputer siap pakai untuk gambar dan video, bukan platform latih model custom.' },
      { en: 'Amazon Athena runs serverless SQL queries on Amazon S3 rather than training and deploying ML models.', id: 'Amazon Athena menjalankan query SQL serverless di S3, bukan melatih dan men-deploy model ML.' }
    ],
    keywords: [
      ['build, train, and deploy', 'membangun, melatih, dan men-deploy', 'Siklus lengkap ML -> Amazon SageMaker AI'],
      ['custom machine learning models', 'model machine learning custom', 'Platform ML custom -> Amazon SageMaker AI']
    ],
    tip: {
      en: 'Build, train & deploy custom ML models -> Amazon SageMaker AI',
      id: 'Bangun, latih & deploy model ML custom -> Amazon SageMaker AI'
    }
  },
  {
    id: 'clf-d3-33',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html',
    q: {
      en: 'Which AWS messaging service decouples microservices by buffering messages in a managed queue until backend workers process them?',
      id: 'Layanan perpesanan AWS mana yang memisahkan (decouple) microservices dengan menampung pesan di antrean terkelola hingga worker backend memprosesnya?'
    },
    options: [
      { en: 'Amazon SNS', id: 'Amazon SNS' },
      { en: 'Amazon SQS', id: 'Amazon SQS' },
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'Amazon SES', id: 'Amazon SES' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Simple Queue Service (Amazon SQS) is a fully managed message queue that decouples producers from consumers and buffers spikes safely until backend workers pull and process messages.',
      id: 'Amazon Simple Queue Service (Amazon SQS) adalah antrean pesan terkelola yang memisahkan produsen dan konsumen serta menampung lonjakan beban dengan aman sampai worker backend mengambil dan memprosesnya.'
    },
    wrong: [
      { en: 'Amazon SNS pushes pub/sub notifications to multiple subscribers rather than buffering work in a pull-based queue.', id: 'Amazon SNS mengirim notifikasi pub/sub secara push ke banyak subscriber, bukan antrean buffer pull untuk worker.' },
      { en: '', id: '' },
      { en: 'Amazon EventBridge routes events to targets using event bus rules rather than buffering work in a durable queue.', id: 'Amazon EventBridge merutekan event berdasarkan aturan event bus, bukan antrean buffer pekerjaan.' },
      { en: 'Amazon SES sends transactional and marketing emails rather than buffering microservice messages.', id: 'Amazon SES mengirim email aplikasi dan pemasaran, bukan menampung antrean pesan microservices.' }
    ],
    keywords: [
      ['decouples microservices', 'memisahkan microservices', 'Antrean pesan pull -> Amazon SQS'],
      ['buffering messages in a managed queue', 'menampung pesan di antrean terkelola', 'Queue buffer -> Amazon SQS']
    ],
    tip: {
      en: 'Buffer work / decouple with a queue = Amazon SQS | Fan-out notifications = SNS | Event routing = EventBridge',
      id: 'Antrean buffer / decouple = Amazon SQS | Sebarkan ke banyak subscriber = SNS | Routing event = EventBridge'
    }
  },
  {
    id: 'clf-d3-34',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html',
    q: {
      en: 'Which AWS developer tool analyzes and visualizes distributed request traces to identify latency bottlenecks across microservices?',
      id: 'Alat developer AWS mana yang menganalisis dan memvisualisasikan jejak permintaan terdistribusi untuk menemukan bottleneck latensi lintas microservices?'
    },
    options: [
      { en: 'AWS CodeBuild', id: 'AWS CodeBuild' },
      { en: 'AWS CodePipeline', id: 'AWS CodePipeline' },
      { en: 'AWS X-Ray', id: 'AWS X-Ray' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' }
    ],
    answer: 2,
    why: {
      en: 'AWS X-Ray provides distributed tracing and service maps to analyze requests and pinpoint latency bottlenecks across microservices (for new instrumentation, AWS recommends OpenTelemetry alongside the X-Ray service).',
      id: 'AWS X-Ray menyediakan distributed tracing dan peta layanan untuk menganalisis permintaan serta menemukan bottleneck latensi lintas microservices (untuk instrumentasi baru, AWS merekomendasikan OpenTelemetry bersama layanan X-Ray).'
    },
    wrong: [
      { en: 'AWS CodeBuild compiles source code and runs unit tests rather than tracing live microservice requests.', id: 'AWS CodeBuild untuk compile kode dan unit test, bukan melacak request microservices.' },
      { en: 'AWS CodePipeline automates CI/CD build, test, and deploy stages rather than visualizing distributed request traces.', id: 'AWS CodePipeline mengotomatisasi alur rilis CI/CD, bukan memvisualisasikan distributed tracing.' },
      { en: '', id: '' },
      { en: 'AWS CloudTrail records account activity for auditing rather than following one request across microservices.', id: 'AWS CloudTrail mencatat aktivitas akun untuk audit, bukan mengikuti satu permintaan lintas microservices.' }
    ],
    keywords: [
      ['distributed request traces', 'jejak permintaan terdistribusi', 'Tracing microservices -> AWS X-Ray'],
      ['latency bottlenecks', 'bottleneck latensi', 'Peta layanan & trace -> AWS X-Ray']
    ],
    tip: {
      en: 'Distributed tracing & service maps across microservices -> AWS X-Ray',
      id: 'Distributed tracing & peta layanan lintas microservices -> AWS X-Ray'
    }
  },
  {
    id: 'clf-d3-35',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html',
    q: {
      en: 'Which AWS service streams desktop applications directly to a user\'s web browser without requiring local installation?',
      id: 'Layanan AWS mana yang men-streaming aplikasi desktop langsung ke browser web pengguna tanpa memerlukan instalasi lokal?'
    },
    options: [
      { en: 'Amazon WorkSpaces', id: 'Amazon WorkSpaces' },
      { en: 'Amazon WorkSpaces Secure Browser', id: 'Amazon WorkSpaces Secure Browser' },
      { en: 'Amazon Connect', id: 'Amazon Connect' },
      { en: 'Amazon AppStream 2.0', id: 'Amazon AppStream 2.0' }
    ],
    answer: 3,
    why: {
      en: 'Amazon AppStream 2.0 (product documentation also refers to it as Amazon WorkSpaces Applications) streams individual desktop applications directly to a user\'s web browser without local software installation.',
      id: 'Amazon AppStream 2.0 (dokumentasi produk kini juga menyebutnya Amazon WorkSpaces Applications) men-streaming aplikasi desktop tertentu langsung ke browser web pengguna tanpa instalasi lokal.'
    },
    wrong: [
      { en: 'Amazon WorkSpaces provides full persistent Windows or Linux virtual desktops rather than streaming a single desktop application.', id: 'Amazon WorkSpaces menyediakan desktop virtual Windows atau Linux penuh, bukan streaming satu aplikasi desktop.' },
      { en: 'Amazon WorkSpaces Secure Browser provides managed browser access to internal websites rather than streaming desktop software.', id: 'Amazon WorkSpaces Secure Browser menyediakan akses browser terkelola ke web internal, bukan streaming aplikasi desktop.' },
      { en: 'Amazon Connect is a cloud contact center service rather than a desktop application streaming service.', id: 'Amazon Connect adalah layanan cloud contact center, bukan layanan streaming aplikasi desktop.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['streams desktop applications directly to a user\'s web browser', 'streaming aplikasi desktop ke browser web', 'App streaming -> Amazon AppStream 2.0'],
      ['without requiring local installation', 'tanpa instalasi lokal', 'Berbeda dari Amazon WorkSpaces (desktop penuh)']
    ],
    tip: {
      en: 'Stream desktop apps to browser -> Amazon AppStream 2.0 (WorkSpaces Applications) | Full virtual desktop -> WorkSpaces',
      id: 'Stream aplikasi desktop ke browser -> Amazon AppStream 2.0 (WorkSpaces Applications) | Desktop penuh -> WorkSpaces'
    }
  },
  {
    id: 'clf-d3-36',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html',
    q: {
      en: 'A company needs to securely connect field sensors to AWS at scale and quickly host a web dashboard for farmers. Which two AWS services fit BEST?',
      id: 'Sebuah perusahaan perlu menghubungkan sensor lapangan ke AWS secara aman dalam skala besar dan cepat meng-host dashboard web untuk petani. Dua layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS IoT Core and AWS Amplify', id: 'AWS IoT Core dan AWS Amplify' },
      { en: 'AWS Outposts and Amazon Lightsail', id: 'AWS Outposts dan Amazon Lightsail' },
      { en: 'Amazon SES and Amazon SQS', id: 'Amazon SES dan Amazon SQS' },
      { en: 'AWS Direct Connect and Route 53', id: 'AWS Direct Connect dan Route 53' }
    ],
    answer: 0,
    why: {
      en: 'AWS IoT Core securely connects and manages large fleets of IoT devices and routes their data into AWS, while AWS Amplify accelerates building and hosting frontend web and mobile applications.',
      id: 'AWS IoT Core menghubungkan dan mengelola perangkat IoT dalam skala besar secara aman ke AWS, sedangkan AWS Amplify mempercepat pembangunan dan hosting aplikasi web dan mobile frontend.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Outposts installs on-premises hardware racks and Lightsail is a simple VPS rather than a managed IoT device broker and frontend platform.', id: 'AWS Outposts adalah rak hardware on-premises dan Lightsail adalah VPS sederhana, bukan broker perangkat IoT dan platform frontend.' },
      { en: 'SES sends emails and SQS queues messages; neither manages connected IoT sensors or hosts frontend web apps.', id: 'SES untuk email dan SQS untuk antrean pesan; keduanya bukan pengelola sensor IoT atau hosting web frontend.' },
      { en: 'Direct Connect provides private network links and Route 53 provides DNS rather than IoT device connectivity and frontend hosting.', id: 'Direct Connect untuk jalur jaringan privat dan Route 53 untuk DNS, bukan konektivitas IoT dan hosting frontend.' }
    ],
    keywords: [
      ['connect field sensors to AWS at scale', 'hubungkan sensor lapangan ke AWS dalam skala besar', 'Perangkat IoT skala besar -> AWS IoT Core'],
      ['host a web dashboard', 'host dashboard web', 'Frontend web/mobile -> AWS Amplify']
    ],
    tip: {
      en: 'Connect & manage IoT sensors at scale -> AWS IoT Core | Build & host frontend web/mobile apps -> AWS Amplify',
      id: 'Hubungkan & kelola sensor IoT -> AWS IoT Core | Bangun & host web/mobile cepat -> AWS Amplify'
    }
  },

  // ===================== DOMAIN 4: Billing, Pricing, and Support (14 questions) =====================
  {
    id: 'clf-d4-01',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html',
    q: {
      en: 'Which Amazon EC2 purchasing option offers the steepest discount for stateless, fault-tolerant workloads that can handle interruptions?',
      id: 'Opsi pembelian Amazon EC2 mana yang menawarkan diskon terbesar untuk beban kerja stateless dan fault-tolerant yang dapat menangani interupsi?'
    },
    options: [
      { en: 'Dedicated Hosts', id: 'Dedicated Hosts' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' },
      { en: 'Spot Instances', id: 'Spot Instances' },
      { en: 'Standard Reserved Instances', id: 'Standard Reserved Instances' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EC2 Spot Instances use spare EC2 capacity at steep discounts compared to On-Demand pricing. Because AWS can reclaim Spot Instances with short notice, they are ideal for stateless, fault-tolerant, interruptible workloads.',
      id: 'Amazon EC2 Spot Instances memanfaatkan kapasitas EC2 cadangan dengan diskon sangat besar dibanding harga On-Demand. Karena bisa diambil kembali oleh AWS dengan pemberitahuan singkat, opsi ini ideal untuk beban kerja stateless yang tahan interupsi.'
    },
    wrong: [
      { en: 'Dedicated Hosts provide physical single-tenant servers for license compliance and cost significantly more than Spot Instances.', id: 'Dedicated Hosts adalah server fisik single-tenant untuk kepatuhan lisensi dan jauh lebih mahal daripada Spot Instances.' },
      { en: 'On-Demand Capacity Reservations reserve capacity at full On-Demand rates rather than providing deep discounts.', id: 'On-Demand Capacity Reservations mencadangkan kapasitas dengan tarif penuh On-Demand, bukan diskon besar.' },
      { en: '', id: '' },
      { en: 'Standard Reserved Instances require a 1- or 3-year commitment for steady usage rather than offering the steepest discount for interruptible workloads.', id: 'Standard Reserved Instances memerlukan komitmen 1 atau 3 tahun untuk pemakaian stabil, bukan diskon terdalam untuk beban kerja yang tahan interupsi.' }
    ],
    keywords: [
      ['stateless, fault-tolerant workloads', 'beban kerja stateless dan fault-tolerant', 'Cocok untuk Amazon EC2 Spot Instances'],
      ['handle interruptions', 'dapat menangani interupsi', 'Ciri khas EC2 Spot Instances']
    ],
    tip: {
      en: 'Stateless + fault-tolerant + interruptible + steepest EC2 discount -> Spot Instances',
      id: 'Stateless + fault-tolerant + tahan interupsi + diskon EC2 terbesar -> Spot Instances'
    }
  },
  {
    id: 'clf-d4-02',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html',
    q: {
      en: 'Which pricing model provides discounts for steady usage across Amazon EC2 families, Regions, AWS Fargate, and AWS Lambda?',
      id: 'Model harga mana yang memberikan diskon untuk pemakaian stabil lintas keluarga Amazon EC2, Region, AWS Fargate, dan AWS Lambda?'
    },
    options: [
      { en: 'Zonal Reserved Instances', id: 'Zonal Reserved Instances' },
      { en: 'EC2 Instance Savings Plans', id: 'EC2 Instance Savings Plans' },
      { en: 'Dedicated Instances', id: 'Dedicated Instances' },
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' }
    ],
    answer: 3,
    why: {
      en: 'Compute Savings Plans provide flexible discounts in exchange for a 1- or 3-year hourly spend commitment and automatically apply across Amazon EC2 instance families, sizes, Regions, AWS Fargate, and AWS Lambda.',
      id: 'Compute Savings Plans memberikan diskon fleksibel untuk komitmen belanja 1 atau 3 tahun dan otomatis berlaku lintas keluarga, ukuran, dan Region Amazon EC2 serta mencakup AWS Fargate dan AWS Lambda.'
    },
    wrong: [
      { en: 'Zonal Reserved Instances apply to a specific Availability Zone and EC2 configuration and do not cover AWS Fargate or AWS Lambda.', id: 'Zonal Reserved Instances terikat pada satu Availability Zone dan konfigurasi EC2 tertentu serta tidak mencakup AWS Fargate atau AWS Lambda.' },
      { en: 'EC2 Instance Savings Plans apply to a chosen EC2 instance family in one Region and do not cover AWS Fargate or AWS Lambda.', id: 'EC2 Instance Savings Plans terikat pada satu keluarga EC2 di satu Region dan tidak mencakup AWS Fargate atau AWS Lambda.' },
      { en: 'Dedicated Instances isolate EC2 on single-tenant hardware rather than providing flexible cross-service Savings Plan discounts.', id: 'Dedicated Instances mengisolasi EC2 di hardware single-tenant, bukan rencana diskon fleksibel lintas layanan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['steady usage across Amazon EC2 families, Regions', 'pemakaian stabil lintas keluarga EC2 dan Region', 'Fleksibilitas lintas keluarga & Region -> Compute Savings Plans'],
      ['AWS Fargate, and AWS Lambda', 'AWS Fargate dan AWS Lambda', 'Hanya Compute Savings Plans yang mencakup EC2, Fargate, dan Lambda']
    ],
    tip: {
      en: 'Flexible across EC2 families, Regions, Fargate AND Lambda -> Compute Savings Plans',
      id: 'Fleksibel lintas keluarga EC2, Region, Fargate DAN Lambda -> Compute Savings Plans'
    }
  },
  {
    id: 'clf-d4-03',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html',
    q: {
      en: 'Which Amazon EC2 purchasing option lets a company exchange instance families or operating systems during a commitment term?',
      id: 'Opsi pembelian Amazon EC2 mana yang memungkinkan perusahaan menukar keluarga instance atau sistem operasi selama masa komitmen?'
    },
    options: [
      { en: 'Convertible Reserved Instances', id: 'Convertible Reserved Instances' },
      { en: 'Standard Reserved Instances', id: 'Standard Reserved Instances' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' },
      { en: 'EC2 Instance Savings Plans', id: 'EC2 Instance Savings Plans' }
    ],
    answer: 0,
    why: {
      en: 'Convertible Reserved Instances allow you to exchange a Reserved Instance for another Convertible RI of equal or greater value with a different instance family, operating system, or tenancy during the term.',
      id: 'Convertible Reserved Instances memungkinkan penukaran ke Convertible RI lain bernilai sama atau lebih besar dengan keluarga instance, sistem operasi, atau tenancy berbeda selama masa kontrak.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Standard Reserved Instances offer higher discounts but do not allow exchanging the instance family or operating system.', id: 'Standard Reserved Instances memberi diskon lebih tinggi tetapi tidak mengizinkan penukaran keluarga instance atau sistem operasi.' },
      { en: 'On-Demand Capacity Reservations reserve capacity without a multi-year commitment or RI exchange mechanism.', id: 'On-Demand Capacity Reservations mencadangkan kapasitas tanpa komitmen multi-tahun atau mekanisme penukaran RI.' },
      { en: 'EC2 Instance Savings Plans lock into one EC2 instance family in a Region rather than exchanging families via RI conversion.', id: 'EC2 Instance Savings Plans terikat pada satu keluarga EC2 di satu Region, bukan menukar keluarga lewat konversi RI.' }
    ],
    keywords: [
      ['exchange instance families or operating systems', 'menukar keluarga instance atau sistem operasi', 'Kemampuan khusus Convertible Reserved Instances'],
      ['during a commitment term', 'selama masa komitmen', 'Fleksibilitas RI -> Convertible Reserved Instances']
    ],
    tip: {
      en: 'Exchange EC2 instance family or OS during a 1- or 3-year term -> Convertible Reserved Instances',
      id: 'Tukar keluarga instance atau OS selama kontrak 1 atau 3 tahun -> Convertible Reserved Instances'
    }
  },
  {
    id: 'clf-d4-04',
    domain: 4,
    task: '4.1',
    source: 'https://aws.amazon.com/ec2/pricing/on-demand/',
    q: {
      en: 'Which type of data transfer is generally free of charge on AWS?',
      id: 'Jenis transfer data mana yang umumnya tidak dikenakan biaya di AWS?'
    },
    options: [
      { en: 'Data transfer out to the public internet', id: 'Transfer data keluar ke internet publik' },
      { en: 'Data transfer into AWS from the internet', id: 'Transfer data masuk ke AWS dari internet' },
      { en: 'Data transfer between two AWS Regions', id: 'Transfer data antar dua AWS Region' },
      { en: 'Data transfer between Availability Zones', id: 'Transfer data antar Availability Zone' }
    ],
    answer: 1,
    why: {
      en: 'On AWS, inbound data transfer into AWS from the internet is generally free of charge, whereas outbound data transfer to the internet, inter-Region transfer, and cross-AZ transfer are typically charged depending on the service and path.',
      id: 'Di AWS, transfer data masuk ke AWS dari internet umumnya gratis, sedangkan transfer data keluar ke internet, antar-Region, dan antar-AZ biasanya dikenakan biaya bergantung layanan dan jalurnya.'
    },
    wrong: [
      { en: 'Outbound data transfer to the public internet is generally charged per GB beyond any free monthly allowance.', id: 'Transfer data keluar ke internet publik umumnya dikenakan biaya per GB di luar kuota gratis bulanan.' },
      { en: '', id: '' },
      { en: 'Data transfer between different AWS Regions is generally billed per GB.', id: 'Transfer data antar AWS Region yang berbeda umumnya dikenakan biaya per GB.' },
      { en: 'Data transfer across different Availability Zones is often charged depending on the AWS service and traffic path.', id: 'Transfer data antar Availability Zone yang berbeda sering dikenakan biaya bergantung layanan dan jalur lalu lintasnya.' }
    ],
    keywords: [
      ['data transfer', 'transfer data', 'Masuk (inbound) dari internet umumnya gratis'],
      ['generally free of charge', 'umumnya tidak dikenakan biaya', 'Inbound internet = umumnya gratis; outbound/inter-Region/cross-AZ = umumnya berbayar']
    ],
    tip: {
      en: 'Inbound data into AWS from the internet -> generally free | Outbound / cross-Region / cross-AZ -> typically charged',
      id: 'Data masuk ke AWS dari internet -> umumnya gratis | Keluar / antar-Region / antar-AZ -> umumnya berbayar'
    }
  },
  {
    id: 'clf-d4-05',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html',
    q: {
      en: 'Which Amazon EC2 purchasing option guarantees available EC2 instances in a specific Availability Zone without a multi-year commitment?',
      id: 'Opsi pembelian Amazon EC2 mana yang menjamin ketersediaan instance EC2 di satu Availability Zone tertentu tanpa komitmen multi-tahun?'
    },
    options: [
      { en: 'Spot Instances', id: 'Spot Instances' },
      { en: 'Regional Reserved Instances', id: 'Regional Reserved Instances' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' },
      { en: 'AWS Free Tier', id: 'AWS Free Tier' }
    ],
    answer: 2,
    why: {
      en: 'On-Demand Capacity Reservations let you reserve Amazon EC2 compute capacity in a specific Availability Zone for any duration and cancel anytime with no 1- or 3-year commitment.',
      id: 'On-Demand Capacity Reservations memungkinkan kamu memesan kapasitas komputasi Amazon EC2 di Availability Zone tertentu untuk durasi berapa pun dan membatalkannya kapan saja tanpa komitmen 1 atau 3 tahun.'
    },
    wrong: [
      { en: 'Spot Instances offer no capacity guarantee and can be reclaimed by AWS whenever capacity is needed.', id: 'Spot Instances tidak menjamin ketersediaan kapasitas dan dapat diambil kembali oleh AWS sewaktu-waktu.' },
      { en: 'Regional Reserved Instances require a 1- or 3-year commitment and do not reserve capacity in a specific Availability Zone.', id: 'Regional Reserved Instances memerlukan komitmen 1 atau 3 tahun dan tidak mencadangkan kapasitas di satu Availability Zone spesifik.' },
      { en: '', id: '' },
      { en: 'AWS Free Tier provides introductory free usage and credits for eligible accounts rather than reserving dedicated AZ compute capacity.', id: 'AWS Free Tier menyediakan kuota penggunaan gratis dan kredit awal untuk akun yang memenuhi syarat, bukan reservasi kapasitas AZ khusus.' }
    ],
    keywords: [
      ['guarantees available EC2 instances in a specific Availability Zone', 'menjamin ketersediaan instance EC2 di satu AZ tertentu', 'Reservasi kapasitas AZ'],
      ['without a multi-year commitment', 'tanpa komitmen multi-tahun', 'Tanpa kontrak 1-3 tahun -> On-Demand Capacity Reservations']
    ],
    tip: {
      en: 'Guarantee EC2 capacity in a specific AZ for any duration (no 1-3 yr term) -> On-Demand Capacity Reservations',
      id: 'Jamin kapasitas EC2 di AZ tertentu untuk durasi bebas tanpa kontrak 1-3 thn -> On-Demand Capacity Reservations'
    }
  },
  {
    id: 'clf-d4-06',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html',
    q: {
      en: 'Which free AWS tool estimates monthly cloud costs for a planned workload before deploying any resources?',
      id: 'Alat AWS gratis mana yang memperkirakan biaya cloud bulanan untuk beban kerja yang direncanakan sebelum men-deploy resource apa pun?'
    },
    options: [
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' },
      { en: 'AWS Budgets', id: 'AWS Budgets' },
      { en: 'AWS Cost and Usage Report (CUR)', id: 'AWS Cost and Usage Report (CUR)' },
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' }
    ],
    answer: 3,
    why: {
      en: 'AWS Pricing Calculator is a free public web tool used to model cloud architectures and estimate monthly AWS costs before deploying workloads, with no AWS account required.',
      id: 'AWS Pricing Calculator adalah alat web publik gratis untuk memodelkan arsitektur cloud dan menghitung estimasi biaya bulanan AWS sebelum men-deploy beban kerja, bahkan tanpa akun AWS.'
    },
    wrong: [
      { en: 'AWS Cost Explorer analyzes historical and forecasted spending inside an existing active AWS account rather than pre-deployment estimates.', id: 'AWS Cost Explorer menganalisis pengeluaran historis di akun AWS yang sudah berjalan, bukan estimasi sebelum deploy.' },
      { en: 'AWS Budgets sets spending thresholds and alerts on live account costs rather than estimating a planned architecture.', id: 'AWS Budgets memasang batas anggaran dan peringatan pada akun aktif, bukan estimasi arsitektur rencana.' },
      { en: 'AWS CUR exports granular billing line items from actual past AWS usage rather than pre-deployment estimates.', id: 'AWS CUR mengekspor rincian tagihan dari pemakaian aktual yang sudah terjadi, bukan estimasi awal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['estimates monthly cloud costs', 'memperkirakan biaya cloud bulanan', 'Fungsi inti AWS Pricing Calculator'],
      ['before deploying any resources', 'sebelum men-deploy resource', 'Estimasi biaya sebelum deploy -> AWS Pricing Calculator']
    ],
    tip: {
      en: 'Estimate monthly AWS costs BEFORE deploying -> AWS Pricing Calculator',
      id: 'Hitung estimasi biaya bulanan SEBELUM deploy -> AWS Pricing Calculator'
    }
  },
  {
    id: 'clf-d4-07',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html',
    q: {
      en: 'A finance team needs automatic alerts when projected monthly spending exceeds a threshold, plus visual charts of past spending by service. Which two tools fit BEST?',
      id: 'Sebuah tim keuangan membutuhkan peringatan otomatis ketika proyeksi pengeluaran bulanan melewati batas, ditambah grafik visual pengeluaran sebelumnya per layanan. Dua alat mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Budgets and AWS Cost Explorer', id: 'AWS Budgets dan AWS Cost Explorer' },
      { en: 'AWS Pricing Calculator and AWS Artifact', id: 'AWS Pricing Calculator dan AWS Artifact' },
      { en: 'AWS Trusted Advisor and Service Quotas', id: 'AWS Trusted Advisor dan Service Quotas' },
      { en: 'AWS License Manager and AWS Health', id: 'AWS License Manager dan AWS Health' }
    ],
    answer: 0,
    why: {
      en: 'AWS Budgets sends automated alerts when actual or forecasted spending exceeds custom thresholds, while AWS Cost Explorer provides interactive visual charts of historical and forecasted spending by service.',
      id: 'AWS Budgets mengirim peringatan otomatis saat biaya aktual atau proyeksi melewati batas tertentu, sedangkan AWS Cost Explorer menampilkan grafik visual interaktif pengeluaran historis dan proyeksi per layanan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Pricing Calculator estimates pre-deployment costs and Artifact provides compliance documents rather than live budget alerts or spend charts.', id: 'Pricing Calculator untuk estimasi sebelum deploy dan Artifact untuk dokumen kepatuhan, bukan alert anggaran atau grafik historis.' },
      { en: 'Trusted Advisor checks account best practices and Service Quotas manages service limits rather than budget thresholds and spend graphs.', id: 'Trusted Advisor memeriksa best practice dan Service Quotas mengelola batas layanan, bukan batas anggaran dan grafik pengeluaran.' },
      { en: 'License Manager tracks software licenses and AWS Health reports service disruptions rather than budget alerts or spend charts.', id: 'License Manager melacak lisensi software dan AWS Health melaporkan gangguan layanan, bukan alert anggaran atau grafik biaya.' }
    ],
    keywords: [
      ['automatic alerts when projected monthly spending exceeds a threshold', 'peringatan otomatis saat proyeksi lewat batas', 'Alert anggaran -> AWS Budgets'],
      ['visual charts of past spending by service', 'grafik visual pengeluaran sebelumnya per layanan', 'Visualisasi tren biaya -> AWS Cost Explorer']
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
    source: 'https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html',
    q: {
      en: 'Which AWS tool delivers the most granular line-item cost and usage dataset to Amazon S3 for detailed analysis?',
      id: 'Alat AWS mana yang mengirimkan dataset biaya dan penggunaan per baris item paling rinci ke Amazon S3 untuk analisis mendalam?'
    },
    options: [
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' },
      { en: 'AWS Cost and Usage Reports', id: 'AWS Cost and Usage Reports' },
      { en: 'AWS Well-Architected Tool', id: 'AWS Well-Architected Tool' },
      { en: 'AWS Compute Optimizer', id: 'AWS Compute Optimizer' }
    ],
    answer: 1,
    why: {
      en: 'AWS Cost and Usage Reports (CUR) provide the most comprehensive, granular line-item cost and usage dataset delivered directly to an Amazon S3 bucket for detailed analysis with tools such as Amazon Athena or Amazon Quick.',
      id: 'AWS Cost and Usage Reports (CUR) menyediakan dataset biaya dan penggunaan per baris item paling lengkap dan rinci yang dikirim langsung ke bucket Amazon S3 untuk dianalisis memakai Amazon Athena atau Amazon Quick.'
    },
    wrong: [
      { en: 'AWS Pricing Calculator estimates hypothetical future costs before deployment rather than exporting granular usage line items.', id: 'AWS Pricing Calculator menghitung estimasi biaya sebelum deploy, bukan mengekspor rincian baris penggunaan aktual.' },
      { en: '', id: '' },
      { en: 'AWS Well-Architected Tool reviews workloads against architectural best practices rather than delivering billing datasets to S3.', id: 'AWS Well-Architected Tool meninjau arsitektur beban kerja, bukan mengirimkan dataset tagihan ke S3.' },
      { en: 'AWS Compute Optimizer recommends resource rightsizing rather than exporting comprehensive line-item billing datasets to S3.', id: 'AWS Compute Optimizer memberi saran rightsizing resource, bukan mengekspor dataset tagihan per baris item ke S3.' }
    ],
    keywords: [
      ['most granular line-item', 'per baris item paling rinci', 'Definisi AWS Cost and Usage Reports (CUR)'],
      ['dataset to Amazon S3', 'dataset ke Amazon S3', 'Laporan tagihan paling rinci -> AWS Cost and Usage Reports']
    ],
    tip: {
      en: 'Most granular line-item cost & usage file delivered to S3 -> AWS Cost and Usage Reports (CUR)',
      id: 'File biaya & pemakaian per baris paling rinci ke S3 -> AWS Cost and Usage Reports (CUR)'
    }
  },
  {
    id: 'clf-d4-09',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html',
    q: {
      en: 'What is a primary financial benefit of using consolidated billing in AWS Organizations across multiple accounts?',
      id: 'Apa manfaat finansial utama dari penggunaan consolidated billing di AWS Organizations lintas beberapa akun?'
    },
    options: [
      { en: 'Each member account receives free Enterprise Support', id: 'Setiap akun anggota mendapat Enterprise Support gratis' },
      { en: 'Member accounts automatically share IAM user passwords', id: 'Akun anggota otomatis berbagi password IAM user' },
      { en: 'Combined usage earns volume discounts and shares RIs', id: 'Pemakaian gabungan meraih diskon volume dan berbagi RI' },
      { en: 'Outbound internet transfer becomes free for all accounts', id: 'Transfer internet keluar menjadi gratis bagi semua akun' }
    ],
    answer: 2,
    why: {
      en: 'AWS Organizations Consolidated Billing provides one combined bill, pools usage across all member accounts to reach volume pricing tiers faster, and shares Reserved Instance and Savings Plans discounts across accounts.',
      id: 'Consolidated Billing di AWS Organizations menyediakan satu tagihan gabungan, menyatukan pemakaian lintas akun agar lebih cepat mencapai diskon volume, serta membagikan diskon Reserved Instance dan Savings Plans antar akun.'
    },
    wrong: [
      { en: 'AWS Enterprise Support is a paid plan and is not granted automatically for free by enabling consolidated billing.', id: 'AWS Enterprise Support adalah paket berbayar dan tidak otomatis diberikan gratis hanya karena mengaktifkan consolidated billing.' },
      { en: 'Accounts in AWS Organizations remain security-isolated and never automatically share IAM user passwords.', id: 'Akun-akun di AWS Organizations tetap terisolasi secara keamanan dan tidak pernah otomatis berbagi password IAM user.' },
      { en: '', id: '' },
      { en: 'Outbound internet data transfer remains billed according to AWS data transfer rates even with consolidated billing.', id: 'Transfer data keluar ke internet tetap dikenakan biaya sesuai tarif AWS meskipun memakai consolidated billing.' }
    ],
    keywords: [
      ['consolidated billing in AWS Organizations', 'consolidated billing di AWS Organizations', 'Satu tagihan + diskon volume + berbagi diskon RI/SP'],
      ['primary financial benefit', 'manfaat finansial utama', 'Penggabungan pemakaian meraih volume discounts & berbagi RI']
    ],
    tip: {
      en: 'AWS Organizations Consolidated Billing = 1 bill + pooled volume discounts + RI/Savings Plans sharing',
      id: 'Consolidated Billing = 1 tagihan + gabung volume discount + bagi diskon RI/Savings Plans'
    }
  },
  {
    id: 'clf-d4-10',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html',
    q: {
      en: 'A company runs mission-critical workloads on AWS and requires a designated Technical Account Manager (TAM) and proactive architecture guidance. Which AWS Support plan is the MINIMUM tier needed?',
      id: 'Sebuah perusahaan menjalankan beban kerja mission-critical di AWS dan membutuhkan Technical Account Manager (TAM) khusus serta panduan arsitektur proaktif. Paket AWS Support mana yang menjadi tingkat MINIMUM yang dibutuhkan?'
    },
    options: [
      { en: 'Basic Support', id: 'Basic Support' },
      { en: 'AWS Business Support+', id: 'AWS Business Support+' },
      { en: 'AWS re:Post', id: 'AWS re:Post' },
      { en: 'AWS Enterprise Support', id: 'AWS Enterprise Support' }
    ],
    answer: 3,
    why: {
      en: 'AWS Enterprise Support is the minimum AWS Support tier that includes a designated Technical Account Manager (TAM), proactive architecture guidance, and 15-minute response times for business-critical system-down cases.',
      id: 'AWS Enterprise Support adalah tingkat minimum paket AWS Support yang menyertakan designated Technical Account Manager (TAM), panduan arsitektur proaktif, serta waktu respons 15 menit untuk kasus sistem bisnis-kritis yang down.'
    },
    wrong: [
      { en: 'Basic Support is free and covers only account and billing questions, documentation, and core checks, with no TAM or technical support cases.', id: 'Basic Support gratis dan hanya mencakup pertanyaan akun dan tagihan serta dokumentasi, tanpa TAM atau kasus dukungan teknis.' },
      { en: 'AWS Business Support+ provides 24/7 technical support and full Trusted Advisor checks, but does not include a designated TAM.', id: 'AWS Business Support+ menyediakan dukungan teknis 24/7 dan cek penuh Trusted Advisor, tetapi tidak menyertakan TAM khusus.' },
      { en: 'AWS re:Post is a free community Q&A and knowledge site rather than a paid AWS Support plan with a TAM.', id: 'AWS re:Post adalah situs tanya-jawab komunitas dan pengetahuan gratis, bukan paket AWS Support dengan TAM.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['designated Technical Account Manager (TAM)', 'Technical Account Manager (TAM) khusus', 'Petunjuk utama AWS Enterprise Support'],
      ['MINIMUM tier needed', 'tingkat MINIMUM yang dibutuhkan', 'Designated TAM dimulai di AWS Enterprise Support']
    ],
    tip: {
      en: 'Designated TAM + proactive architecture guidance -> AWS Enterprise Support',
      id: 'Designated TAM + panduan arsitektur proaktif -> AWS Enterprise Support'
    }
  },
  {
    id: 'clf-d4-11',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html',
    q: {
      en: 'A company runs production workloads and needs 24/7 technical support and full access to AWS Trusted Advisor checks without paying for a TAM. Which AWS Support plan is MOST cost-effective?',
      id: 'Sebuah perusahaan menjalankan beban kerja produksi dan membutuhkan dukungan teknis 24/7 serta akses penuh ke pemeriksaan AWS Trusted Advisor tanpa membayar untuk TAM. Paket AWS Support mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'AWS Business Support+', id: 'AWS Business Support+' },
      { en: 'Basic Support', id: 'Basic Support' },
      { en: 'AWS Enterprise Support', id: 'AWS Enterprise Support' },
      { en: 'AWS Unified Operations', id: 'AWS Unified Operations' }
    ],
    answer: 0,
    why: {
      en: 'AWS Business Support+ is the most cost-effective current AWS Support tier providing 24/7 technical support and full AWS Trusted Advisor checks without the higher cost of Enterprise Support or a designated TAM. (Note: legacy Developer, Business, and Enterprise On-Ramp plans reach end of support in commercial Regions on January 1, 2027.)',
      id: 'AWS Business Support+ adalah paket AWS Support saat ini yang paling hemat biaya dengan dukungan teknis 24/7 dan akses penuh pemeriksaan AWS Trusted Advisor tanpa biaya tinggi Enterprise Support atau TAM. (Catatan: paket lama Developer, Business, dan Enterprise On-Ramp berakhir dukungannya di Region komersial pada 1 Januari 2027.)'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Basic Support is free but does not include 24/7 technical support cases or full AWS Trusted Advisor checks.', id: 'Basic Support gratis tetapi tidak menyertakan kasus dukungan teknis 24/7 atau pemeriksaan penuh AWS Trusted Advisor.' },
      { en: 'AWS Enterprise Support includes a designated TAM and costs more than necessary when a TAM is not required.', id: 'AWS Enterprise Support menyertakan TAM khusus sehingga biayanya lebih mahal daripada yang dibutuhkan.' },
      { en: 'AWS Unified Operations is a higher operational support tier above Enterprise Support, far exceeding the cost-effective production requirement.', id: 'AWS Unified Operations adalah tingkat dukungan operasional lebih tinggi di atas Enterprise Support, jauh melebihi kebutuhan hemat biaya.' }
    ],
    keywords: [
      ['24/7 technical support', 'dukungan teknis 24/7', 'Tersedia mulai AWS Business Support+'],
      ['full access to AWS Trusted Advisor checks', 'akses penuh pemeriksaan AWS Trusted Advisor', 'Termasuk di AWS Business Support+ tanpa biaya TAM']
    ],
    tip: {
      en: 'Support tiers: Basic (free) < Business Support+ (24/7 tech, full TA) < Enterprise (TAM) < Unified Operations',
      id: 'Urutan Support: Basic (gratis) < Business Support+ (24/7 teknis, TA penuh) < Enterprise (TAM) < Unified Operations'
    }
  },
  {
    id: 'clf-d4-12',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html',
    q: {
      en: 'Which AWS service provides personalized alerts about scheduled maintenance and service disruptions affecting your specific account resources?',
      id: 'Layanan AWS mana yang menyediakan peringatan personal tentang jadwal maintenance dan gangguan layanan yang memengaruhi resource akun kamu secara spesifik?'
    },
    options: [
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' },
      { en: 'AWS Health Dashboard', id: 'AWS Health Dashboard' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' }
    ],
    answer: 1,
    why: {
      en: 'AWS Health Dashboard provides a personalized view of AWS service health, outages, and scheduled maintenance events that specifically impact the resources running in your AWS account.',
      id: 'AWS Health Dashboard memberikan tampilan personal mengenai status layanan AWS, gangguan, dan jadwal maintenance yang secara khusus berdampak pada resource di akun AWS kamu.'
    },
    wrong: [
      { en: 'AWS Cost Explorer visualizes historical and forecasted billing costs rather than service disruptions or scheduled maintenance.', id: 'AWS Cost Explorer memvisualisasikan riwayat dan proyeksi tagihan, bukan gangguan layanan atau jadwal maintenance.' },
      { en: '', id: '' },
      { en: 'AWS Artifact provides downloadable compliance reports and agreements rather than operational service health alerts.', id: 'AWS Artifact menyediakan laporan kepatuhan dan perjanjian, bukan peringatan kesehatan layanan operasional.' },
      { en: 'AWS Pricing Calculator estimates cloud architecture costs before deployment rather than monitoring live service health.', id: 'AWS Pricing Calculator memperkirakan biaya arsitektur sebelum deploy, bukan memantau kesehatan layanan aktif.' }
    ],
    keywords: [
      ['personalized alerts about scheduled maintenance', 'peringatan personal jadwal maintenance', 'Fungsi utama AWS Health Dashboard'],
      ['service disruptions affecting your specific account', 'gangguan layanan yang memengaruhi akun spesifik', 'Status kesehatan personal -> AWS Health Dashboard']
    ],
    tip: {
      en: 'Account-specific service outages & scheduled maintenance -> AWS Health Dashboard',
      id: 'Gangguan layanan & jadwal maintenance khusus akunmu -> AWS Health Dashboard'
    }
  },
  {
    id: 'clf-d4-13',
    domain: 4,
    task: '4.3',
    source: 'https://repost.aws/knowledge-center/report-aws-abuse',
    q: {
      en: 'Which AWS team should an organization contact to report suspected phishing or port scanning from AWS resources?',
      id: 'Tim AWS mana yang harus dihubungi organisasi untuk melaporkan dugaan phishing atau port scanning yang berasal dari resource AWS?'
    },
    options: [
      { en: 'AWS Solutions Architects', id: 'AWS Solutions Architects' },
      { en: 'AWS Professional Services', id: 'AWS Professional Services' },
      { en: 'AWS Trust and Safety team', id: 'AWS Trust and Safety team' },
      { en: 'AWS Partner Network (APN)', id: 'AWS Partner Network (APN)' }
    ],
    answer: 2,
    why: {
      en: 'The AWS Trust and Safety team investigates reports of suspected abuse originating from AWS resources, including phishing, spam, port scanning, malware, and denial-of-service attacks.',
      id: 'AWS Trust and Safety team menangani laporan dugaan penyalahgunaan (abuse) dari resource AWS, termasuk phishing, spam, port scanning, malware, dan serangan denial-of-service.'
    },
    wrong: [
      { en: 'AWS Solutions Architects help customers design well-architected cloud workloads rather than investigating external abuse reports.', id: 'AWS Solutions Architects membantu merancang arsitektur cloud, bukan menangani laporan penyalahgunaan.' },
      { en: 'AWS Professional Services is a paid consulting organization for cloud transformation projects, not an abuse reporting team.', id: 'AWS Professional Services adalah organisasi konsultan transformasi cloud, bukan tim laporan penyalahgunaan.' },
      { en: '', id: '' },
      { en: 'The AWS Partner Network (APN) is the global partner community of software vendors and integrators, not the abuse response team.', id: 'AWS Partner Network (APN) adalah komunitas partner vendor software dan integrator, bukan tim penanganan laporan abuse.' }
    ],
    keywords: [
      ['phishing or port scanning', 'phishing atau port scanning', 'Tindakan penyalahgunaan resource AWS'],
      ['report suspected', 'melaporkan dugaan', 'Laporan penyalahgunaan -> AWS Trust and Safety team']
    ],
    tip: {
      en: 'Report abuse (phishing, spam, port scans) from AWS resources -> AWS Trust and Safety team',
      id: 'Lapor penyalahgunaan (phishing, spam, port scan) dari resource AWS -> AWS Trust and Safety team'
    }
  },
  {
    id: 'clf-d4-14',
    domain: 4,
    task: '4.3',
    source: 'https://aws.amazon.com/partners/',
    q: {
      en: 'Which global AWS program connects customers with certified Independent Software Vendors and System Integrators for cloud migrations?',
      id: 'Program global AWS mana yang menghubungkan pelanggan dengan Independent Software Vendors dan System Integrators tersertifikasi untuk migrasi cloud?'
    },
    options: [
      { en: 'AWS re:Post', id: 'AWS re:Post' },
      { en: 'AWS Professional Services', id: 'AWS Professional Services' },
      { en: 'AWS Training and Certification', id: 'AWS Training and Certification' },
      { en: 'AWS Partner Network (APN)', id: 'AWS Partner Network (APN)' }
    ],
    answer: 3,
    why: {
      en: 'The AWS Partner Network (APN) is a global community of AWS Partners, including Independent Software Vendors (ISVs) and System Integrators (SIs), that help customers build, migrate, and optimize cloud workloads.',
      id: 'AWS Partner Network (APN) adalah komunitas global mitra AWS, termasuk Independent Software Vendors (ISV) dan System Integrators (SI), yang membantu pelanggan membangun, memigrasikan, dan mengoptimalkan beban kerja cloud.'
    },
    wrong: [
      { en: 'AWS re:Post is a community site for questions and answers rather than a partner program.', id: 'AWS re:Post adalah situs komunitas tanya jawab, bukan program partner.' },
      { en: 'AWS Professional Services is AWS\'s own consulting team, not a network of outside companies.', id: 'AWS Professional Services adalah tim konsultan milik AWS sendiri, bukan jaringan perusahaan luar.' },
      { en: 'AWS Training and Certification teaches and tests cloud skills rather than connecting customers with vendors.', id: 'AWS Training and Certification mengajarkan dan menguji keahlian cloud, bukan menghubungkan pelanggan dengan vendor.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Independent Software Vendors and System Integrators', 'ISV dan System Integrators', 'Mitra ekosistem -> AWS Partner Network (APN)'],
      ['global AWS program connects customers', 'program global AWS yang menghubungkan pelanggan', 'Komunitas mitra -> AWS Partner Network (APN)']
    ],
    tip: {
      en: 'Global community of certified ISVs & System Integrators -> AWS Partner Network (APN)',
      id: 'Komunitas global ISV & System Integrator tersertifikasi -> AWS Partner Network (APN)'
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
      en: 'Which AWS CAF perspective helps ensure that cloud services are delivered at a level that meets business needs?',
      id: 'Perspektif AWS CAF mana yang membantu memastikan layanan cloud berjalan pada tingkat yang memenuhi kebutuhan bisnis?'
    },
    options: [
      { en: 'Governance', id: 'Governance' },
      { en: 'People', id: 'People' },
      { en: 'Operations', id: 'Operations' },
      { en: 'Platform', id: 'Platform' }
    ],
    answer: 2,
    why: {
      en: 'The Operations perspective covers running cloud workloads day to day, including monitoring, incident management, and availability, so that services meet the needs of the business.',
      id: 'Perspektif Operations mencakup pengelolaan beban kerja cloud sehari-hari, termasuk pemantauan, penanganan insiden, dan ketersediaan, supaya layanan memenuhi kebutuhan bisnis.'
    },
    wrong: [
      { en: 'Governance manages cloud initiatives, benefits, and risk rather than daily service delivery.', id: 'Governance mengatur inisiatif cloud, manfaat, dan risiko, bukan penyediaan layanan sehari-hari.' },
      { en: 'People focuses on culture, leadership, and workforce skills.', id: 'People berfokus pada budaya, kepemimpinan, dan keterampilan karyawan.' },
      { en: '', id: '' },
      { en: 'Platform focuses on building the cloud environment and modernizing workloads rather than operating them.', id: 'Platform berfokus membangun lingkungan cloud dan memodernisasi beban kerja, bukan mengoperasikannya.' }
    ],
    keywords: [
      ['cloud services are delivered at a level', 'layanan cloud berjalan pada tingkat', 'Menjalankan layanan sehari-hari -> Operations'],
      ['meets business needs', 'memenuhi kebutuhan bisnis', 'Tingkat layanan sesuai kebutuhan -> Operations']
    ],
    tip: {
      en: 'CAF running and supporting services -> Operations | Skills -> People | Building the environment -> Platform',
      id: 'CAF menjalankan layanan -> Operations | Keterampilan -> People | Membangun lingkungan -> Platform'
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
      en: 'Which AWS IAM feature generates a downloadable CSV listing every user\'s password age, access key dates, and MFA status?',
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
      ['password age, access key dates, and MFA status', 'umur password, tanggal access key, status MFA', 'Audit kredensial pengguna -> IAM credential report']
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
      en: 'A company needs a disaster recovery site in a different geographic area from its main AWS workload. Which approach meets this requirement?',
      id: 'Sebuah perusahaan membutuhkan lokasi disaster recovery di area geografis yang berbeda dari beban kerja AWS utamanya. Pendekatan mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Use a second Availability Zone', id: 'Pakai Availability Zone kedua' },
      { en: 'Use a second AWS account', id: 'Pakai akun AWS kedua' },
      { en: 'Use a second VPC subnet', id: 'Pakai subnet VPC kedua' },
      { en: 'Use a second AWS Region', id: 'Pakai AWS Region kedua' }
    ],
    answer: 3,
    why: {
      en: 'Each AWS Region is a separate geographic area. Keeping a copy of the workload in another Region lets the company recover even when a large event affects the whole main Region.',
      id: 'Setiap AWS Region adalah area geografis yang terpisah. Menyimpan salinan beban kerja di Region lain membuat perusahaan tetap bisa pulih meski kejadian besar mengganggu seluruh Region utama.'
    },
    wrong: [
      { en: 'Availability Zones protect against a data center failure, but they are all in the same Region.', id: 'Availability Zone melindungi dari gangguan data center, tetapi semuanya berada di Region yang sama.' },
      { en: 'A second account separates access and billing, but it does not change where the workload runs.', id: 'Akun kedua memisahkan akses dan tagihan, tetapi tidak mengubah lokasi beban kerja.' },
      { en: 'A subnet belongs to one Availability Zone in the same Region.', id: 'Sebuah subnet berada di satu Availability Zone dalam Region yang sama.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['disaster recovery site', 'lokasi disaster recovery', 'Cadangan untuk gangguan besar'],
      ['different geographic area', 'area geografis yang berbeda', 'Area geografis terpisah -> Region lain']
    ],
    tip: {
      en: 'Different geographic area -> Second Region | Data center failure in one Region -> Multiple AZs',
      id: 'Area geografis berbeda -> Region kedua | Gangguan data center di satu Region -> Beberapa AZ'
    }
  },
  {
    id: 'cq-13',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html',
    q: {
      en: 'Which AWS service provides a managed private registry for storing, managing, and deploying container images?',
      id: 'Layanan AWS mana yang menyediakan registri privat terkelola untuk menyimpan, mengelola, dan men-deploy container image?'
    },
    options: [
      { en: 'Amazon ECR', id: 'Amazon ECR' },
      { en: 'Amazon EKS', id: 'Amazon EKS' },
      { en: 'Amazon ECS', id: 'Amazon ECS' },
      { en: 'AWS Lambda', id: 'AWS Lambda' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Elastic Container Registry (Amazon ECR) is a fully managed container registry that makes it easy to store, share, manage, and deploy container images securely on AWS.',
      id: 'Amazon Elastic Container Registry (Amazon ECR) adalah registri container terkelola penuh untuk menyimpan, membagikan, mengelola, dan men-deploy container image secara aman di AWS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon EKS runs managed Kubernetes clusters to orchestrate containers rather than acting as a container image registry.', id: 'Amazon EKS menjalankan cluster Kubernetes terkelola untuk orkestrasi container, bukan registri penyimpan image.' },
      { en: 'Amazon ECS orchestrates running containers rather than serving as a dedicated container image registry.', id: 'Amazon ECS mengorkestrasi container yang berjalan, bukan registri penyimpanan container image.' },
      { en: 'AWS Lambda executes serverless functions rather than providing a private container image registry.', id: 'AWS Lambda menjalankan fungsi serverless, bukan menyediakan registri privat untuk container image.' }
    ],
    keywords: [
      ['managed private registry', 'registri privat terkelola', 'Simpan image container -> Amazon ECR'],
      ['container images', 'container image', 'Layanan registri container AWS -> Amazon ECR']
    ],
    tip: {
      en: 'Managed private container image registry -> Amazon ECR (ECS/EKS orchestrate containers)',
      id: 'Registri privat container image terkelola -> Amazon ECR (ECS/EKS untuk orkestrasi container)'
    }
  },
  {
    id: 'cq-14',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
    q: {
      en: 'Heavy reporting queries are slowing down writes on an Amazon RDS Multi-AZ database. How can the team add extra query capacity without querying the failover standby?',
      id: 'Query laporan yang berat memperlambat proses tulis pada database Amazon RDS Multi-AZ. Bagaimana tim dapat menambah kapasitas query tanpa mengarahkan query ke standby failover?'
    },
    options: [
      { en: 'Route reporting traffic to the Multi-AZ standby', id: 'Arahkan trafik laporan ke standby Multi-AZ' },
      { en: 'Create an Amazon RDS read replica for reporting', id: 'Buat Amazon RDS read replica untuk laporan' },
      { en: 'Run AWS Schema Conversion Tool on the database', id: 'Jalankan AWS Schema Conversion Tool di database' },
      { en: 'Increase the automated backup retention period', id: 'Perpanjang masa retensi backup otomatis' }
    ],
    answer: 1,
    why: {
      en: 'A single-standby RDS Multi-AZ standby instance exists strictly for automatic high-availability failover and does not serve read queries. Creating an RDS read replica offloads reporting queries and scales read capacity.',
      id: 'Instance standby pada RDS Multi-AZ hanya dipakai untuk failover high availability dan tidak melayani query baca. Membuat RDS read replica memisahkan beban laporan dan menambah kapasitas baca.'
    },
    wrong: [
      { en: 'A standard Multi-AZ standby instance cannot serve read queries directly because it is reserved for automatic failover.', id: 'Instance standby Multi-AZ standar tidak bisa melayani query baca langsung karena khusus untuk failover otomatis.' },
      { en: '', id: '' },
      { en: 'AWS Schema Conversion Tool converts database schemas during migrations rather than scaling live query capacity.', id: 'AWS Schema Conversion Tool mengonversi skema saat migrasi, bukan menambah kapasitas query aktif.' },
      { en: 'Longer backup retention keeps historical backups longer but does not increase query capacity.', id: 'Retensi backup lebih lama hanya menyimpan cadangan lebih lama, tidak menambah kapasitas query.' }
    ],
    keywords: [
      ['Amazon RDS Multi-AZ database', 'database Amazon RDS Multi-AZ', 'Standby hanya untuk failover HA, bukan query baca'],
      ['extra query capacity', 'kapasitas query tambahan', 'Skala baca -> Amazon RDS read replica']
    ],
    tip: {
      en: 'RDS Multi-AZ standby = failover HA (no reads) | Scale read queries = Amazon RDS read replica',
      id: 'RDS Multi-AZ standby = failover HA (bukan baca) | Tambah kapasitas baca = Read replica'
    }
  },
  {
    id: 'cq-15',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html',
    q: {
      en: 'Which AWS networking service provides static public IP addresses and health-based routing over the AWS backbone to the nearest Region?',
      id: 'Layanan jaringan AWS mana yang menyediakan alamat IP publik statis dan routing berbasis health check melalui jaringan backbone AWS ke Region terdekat?'
    },
    options: [
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'NAT Gateway', id: 'NAT Gateway' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' },
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' }
    ],
    answer: 2,
    why: {
      en: 'AWS Global Accelerator provides static anycast IP addresses and routes TCP or UDP traffic over the AWS global network to the nearest healthy regional endpoint with fast failover.',
      id: 'AWS Global Accelerator menyediakan alamat IP publik statis (anycast) dan merutekan trafik TCP maupun UDP lewat jaringan global AWS ke endpoint Region sehat terdekat dengan failover cepat.'
    },
    wrong: [
      { en: 'Amazon CloudFront is a CDN for caching web content rather than providing static public IP routing for general TCP/UDP workloads.', id: 'Amazon CloudFront adalah CDN untuk cache konten web, bukan routing IP publik statis untuk trafik TCP/UDP umum.' },
      { en: 'NAT Gateway provides outbound internet access from private subnets inside one VPC rather than multi-Region routing.', id: 'NAT Gateway memberi akses internet keluar dari private subnet dalam satu VPC, bukan routing lintas Region.' },
      { en: '', id: '' },
      { en: 'AWS PrivateLink provides private VPC endpoint connectivity without exposing public static IP addresses.', id: 'AWS PrivateLink menyediakan koneksi privat endpoint VPC tanpa alamat IP publik statis.' }
    ],
    keywords: [
      ['static public IP addresses', 'alamat IP publik statis', 'Ciri khas AWS Global Accelerator'],
      ['health-based routing over the AWS backbone', 'routing berbasis health check lewat backbone AWS', 'Routing ke Region sehat terdekat -> AWS Global Accelerator']
    ],
    tip: {
      en: 'Static public IPs + health-based routing over AWS backbone -> AWS Global Accelerator',
      id: 'IP publik statis + routing berbasis health check lewat backbone AWS -> AWS Global Accelerator'
    }
  },
  {
    id: 'cq-16',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html',
    q: {
      en: 'Which AWS service centrally defines, automates, and audits data protection policies across multiple AWS storage and database services?',
      id: 'Layanan AWS mana yang secara terpusat menentukan, mengotomatiskan, dan mengaudit kebijakan perlindungan data di berbagai layanan penyimpanan dan database AWS?'
    },
    options: [
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon S3 Lifecycle', id: 'Amazon S3 Lifecycle' },
      { en: 'EC2 Instance Store', id: 'EC2 Instance Store' },
      { en: 'AWS Backup', id: 'AWS Backup' }
    ],
    answer: 3,
    why: {
      en: 'AWS Backup is a fully managed service that centralizes, automates, and audits data protection and backup policies across AWS storage, database, and compute services such as EBS, EFS, FSx, RDS, and DynamoDB.',
      id: 'AWS Backup adalah layanan terkelola penuh yang memusatkan, mengotomatiskan, dan mengaudit kebijakan perlindungan data dan cadangan lintas layanan AWS seperti EBS, EFS, FSx, RDS, dan DynamoDB.'
    },
    wrong: [
      { en: 'Amazon EFS is a shared Linux NFS file system rather than a centralized cross-service data protection manager.', id: 'Amazon EFS adalah file system NFS Linux bersama, bukan pengelola kebijakan cadangan terpusat lintas layanan.' },
      { en: 'Amazon S3 Lifecycle transitions or expires objects inside S3 only rather than governing backups across databases and file systems.', id: 'Amazon S3 Lifecycle hanya mengatur perpindahan atau penghapusan objek di S3, bukan kebijakan cadangan lintas layanan.' },
      { en: 'EC2 Instance Store is temporary local block storage that loses data on stop rather than a centralized backup service.', id: 'EC2 Instance Store adalah penyimpanan lokal sementara yang datanya hilang saat stop, bukan layanan cadangan terpusat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['centrally defines, automates, and audits', 'secara terpusat menentukan, mengotomatiskan, mengaudit', 'Manajemen cadangan terpusat -> AWS Backup'],
      ['multiple AWS storage and database services', 'berbagai layanan penyimpanan dan database AWS', 'Perlindungan data lintas layanan -> AWS Backup']
    ],
    tip: {
      en: 'Centralized, automated backup policies across AWS services -> AWS Backup',
      id: 'Kebijakan backup terpusat & otomatis lintas layanan AWS -> AWS Backup'
    }
  },
  {
    id: 'cq-17',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html',
    q: {
      en: 'Which Amazon S3 feature automatically moves older objects to lower-cost storage classes and deletes expired objects on a schedule?',
      id: 'Fitur Amazon S3 mana yang otomatis memindahkan objek lama ke kelas penyimpanan lebih murah dan menghapus objek kedaluwarsa sesuai jadwal?'
    },
    options: [
      { en: 'Amazon S3 Lifecycle', id: 'Amazon S3 Lifecycle' },
      { en: 'Amazon S3 Versioning', id: 'Amazon S3 Versioning' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'Amazon S3 Object Lock', id: 'Amazon S3 Object Lock' }
    ],
    answer: 0,
    why: {
      en: 'Amazon S3 Lifecycle rules automate moving objects to lower-cost storage classes (transition actions) and permanently deleting objects after a defined retention age (expiration actions).',
      id: 'Aturan Amazon S3 Lifecycle mengotomatiskan pemindahan objek ke kelas penyimpanan lebih murah (transition) dan penghapusan permanen setelah batas umur tercapai (expiration).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon S3 Versioning preserves multiple historical versions of an object rather than transitioning storage classes or expiring objects.', id: 'Amazon S3 Versioning menyimpan beberapa riwayat versi objek, bukan memindahkan kelas penyimpanan atau menghapus objek otomatis.' },
      { en: 'Amazon S3 Transfer Acceleration speeds up long-distance uploads over AWS edge locations rather than managing object retention.', id: 'Amazon S3 Transfer Acceleration mempercepat unggahan jarak jauh lewat edge locations, bukan mengelola retensi objek.' },
      { en: 'Amazon S3 Object Lock prevents objects from being deleted or overwritten during a retention period rather than automatically deleting them.', id: 'Amazon S3 Object Lock mencegah objek dihapus atau ditimpa selama masa retensi, bukan menjadwalkan penghapusan otomatis.' }
    ],
    keywords: [
      ['moves older objects to lower-cost storage classes', 'memindahkan objek lama ke kelas lebih murah', 'Transisi otomatis -> Amazon S3 Lifecycle'],
      ['deletes expired objects on a schedule', 'menghapus objek kedaluwarsa sesuai jadwal', 'Penghapusan otomatis -> Amazon S3 Lifecycle']
    ],
    tip: {
      en: 'Auto-transition S3 storage classes + auto-delete expired objects -> Amazon S3 Lifecycle',
      id: 'Pindah kelas S3 otomatis + hapus objek kedaluwarsa otomatis -> Amazon S3 Lifecycle'
    }
  },
  {
    id: 'cq-18',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html',
    q: {
      en: 'Which AWS service uses an event bus and matching rules to route application events to downstream targets?',
      id: 'Layanan AWS mana yang menggunakan event bus dan aturan pencocokan untuk merutekan event aplikasi ke target hilir?'
    },
    options: [
      { en: 'Amazon Simple Queue Service', id: 'Amazon Simple Queue Service' },
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'Amazon Simple Email Service', id: 'Amazon Simple Email Service' },
      { en: 'Amazon Simple Notification Service', id: 'Amazon Simple Notification Service' }
    ],
    answer: 1,
    why: {
      en: 'Amazon EventBridge is a serverless event bus service that evaluates incoming application, AWS, or SaaS events against matching rules and routes them to downstream targets.',
      id: 'Amazon EventBridge adalah layanan event bus serverless yang mengevaluasi event aplikasi, AWS, atau SaaS terhadap aturan pencocokan lalu merutekannya ke target hilir.'
    },
    wrong: [
      { en: 'Amazon SQS buffers messages in a managed queue for workers to poll rather than routing events through an event bus.', id: 'Amazon SQS menampung pesan di antrean untuk diambil worker, bukan merutekan event lewat event bus.' },
      { en: '', id: '' },
      { en: 'Amazon SES sends and receives emails rather than acting as an application event bus.', id: 'Amazon SES mengirim dan menerima email, bukan event bus aplikasi.' },
      { en: 'Amazon SNS broadcasts pub/sub notifications to topic subscribers rather than operating a central event bus with AWS and SaaS integrations.', id: 'Amazon SNS menyiarkan notifikasi pub/sub ke subscriber topik, bukan event bus terpusat untuk event AWS dan SaaS.' }
    ],
    keywords: [
      ['event bus', 'event bus', 'Layanan event bus -> Amazon EventBridge'],
      ['matching rules to route application events', 'aturan pencocokan merutekan event aplikasi', 'Routing berbasis aturan -> Amazon EventBridge']
    ],
    tip: {
      en: 'Event bus + content-based matching rules -> Amazon EventBridge',
      id: 'Event bus + aturan pencocokan isi -> Amazon EventBridge'
    }
  },
  {
    id: 'cq-19',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html',
    q: {
      en: 'Which Amazon EC2 purchasing option provides both a billing discount and a capacity reservation in one specific Availability Zone?',
      id: 'Opsi pembelian Amazon EC2 mana yang memberikan diskon tagihan sekaligus reservasi kapasitas di satu Availability Zone tertentu?'
    },
    options: [
      { en: 'Regional Reserved Instance', id: 'Regional Reserved Instance' },
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' },
      { en: 'Zonal Reserved Instance', id: 'Zonal Reserved Instance' },
      { en: 'EC2 Spot Instance', id: 'EC2 Spot Instance' }
    ],
    answer: 2,
    why: {
      en: 'A Zonal Reserved Instance (Zonal RI) applies the billing discount to matching instances in a specific Availability Zone and reserves EC2 capacity in that AZ. Regional RIs and Savings Plans provide discounts without capacity reservation.',
      id: 'Zonal Reserved Instance (Zonal RI) memberi diskon tagihan sekaligus reservasi kapasitas di satu Availability Zone spesifik. Regional RI dan Savings Plans hanya memberi diskon tanpa reservasi kapasitas.'
    },
    wrong: [
      { en: 'A Regional RI offers AZ flexibility and instance size flexibility within the Region, but it does not reserve capacity in an AZ.', id: 'Regional RI memberi fleksibilitas AZ dan ukuran instance, tetapi tidak mereservasi kapasitas di AZ.' },
      { en: 'Compute Savings Plans offer flexible hourly spend discounts across compute services, but they do not include capacity reservations.', id: 'Compute Savings Plans memberi diskon komitmen per jam yang fleksibel, tetapi tidak menyertakan reservasi kapasitas.' },
      { en: '', id: '' },
      { en: 'Spot Instances use spare EC2 capacity that can be interrupted by AWS and never guarantee reserved capacity.', id: 'Spot Instance memakai kapasitas sisa yang bisa diinterupsi AWS dan tidak menjamin kapasitas.' }
    ],
    keywords: [
      ['billing discount', 'diskon tagihan', 'Bandingkan Regional RI vs Zonal RI'],
      ['capacity reservation in one specific Availability Zone', 'reservasi kapasitas di satu AZ spesifik', 'Diskon + kapasitas satu AZ -> Zonal Reserved Instance']
    ],
    tip: {
      en: 'RI discount + capacity reservation in one specific AZ -> Zonal Reserved Instance',
      id: 'Diskon RI + kapasitas di satu AZ -> Zonal Reserved Instance'
    }
  },
  {
    id: 'cq-20',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html',
    q: {
      en: 'Which AWS feature lets a company categorize its AWS costs by department or project?',
      id: 'Fitur AWS mana yang memungkinkan perusahaan mengelompokkan biaya AWS per departemen atau proyek?'
    },
    options: [
      { en: 'AWS Budgets alerts', id: 'Peringatan AWS Budgets' },
      { en: 'Service control policies', id: 'Service control policies' },
      { en: 'Consolidated billing', id: 'Consolidated billing' },
      { en: 'Cost allocation tags', id: 'Cost allocation tags' }
    ],
    answer: 3,
    why: {
      en: 'Cost allocation tags are labels attached to resources, such as Department or Project. After they are activated in the Billing console, cost reports can group spending by those labels.',
      id: 'Cost allocation tags adalah label yang dipasang pada resource, misalnya Department atau Project. Setelah diaktifkan di konsol Billing, laporan biaya bisa mengelompokkan pengeluaran menurut label itu.'
    },
    wrong: [
      { en: 'AWS Budgets warns when spending passes a limit, but it does not label resources by department.', id: 'AWS Budgets memberi peringatan saat pengeluaran melewati batas, tetapi tidak memberi label departemen pada resource.' },
      { en: 'Service control policies limit permissions in member accounts and do not organize costs.', id: 'Service control policies membatasi izin di akun anggota dan tidak mengelompokkan biaya.' },
      { en: 'Consolidated billing combines the bills of several accounts into one; it does not label individual resources.', id: 'Consolidated billing menggabungkan tagihan beberapa akun jadi satu, bukan memberi label pada tiap resource.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['categorize its AWS costs', 'mengelompokkan biaya AWS', 'Pengelompokan biaya -> cost allocation tags'],
      ['by department or project', 'per departemen atau proyek', 'Label pada resource']
    ],
    tip: {
      en: 'Group costs by department or project -> Cost allocation tags (activate them in Billing)',
      id: 'Kelompokkan biaya per departemen atau proyek -> Cost allocation tags (aktifkan di Billing)'
    }
  },
  // ===================== STAGE 3: DOMAIN 1 EXAM-STYLE ADDITIONS (cg-01..cg-05) =====================
  {
    id: 'cg-01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html',
    q: {
      en: 'How can a company reduce network latency for users located in a specific country?',
      id: 'Bagaimana perusahaan dapat menurunkan latensi jaringan bagi pengguna yang berada di suatu negara tertentu?'
    },
    options: [
      { en: 'Deploy workloads in the nearest AWS Region', id: 'Deploy beban kerja di AWS Region terdekat' },
      { en: 'Move application files to Amazon S3 Glacier', id: 'Pindahkan berkas aplikasi ke Amazon S3 Glacier' },
      { en: 'Enable AWS CloudTrail across all accounts', id: 'Aktifkan AWS CloudTrail di seluruh akun' },
      { en: 'Run all servers on Dedicated Hosts in one AZ', id: 'Jalankan semua server di Dedicated Hosts dalam satu AZ' }
    ],
    answer: 0,
    why: {
      en: 'Selecting an AWS Region geographically close to end users shortens the network distance requests travel, directly reducing latency and improving responsiveness.',
      id: 'Memilih AWS Region yang secara geografis dekat dengan pengguna memperpendek jarak tempuh jaringan sehingga langsung menurunkan latensi dan meningkatkan kecepatan respons.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon S3 Glacier is designed for low-cost archival storage with slower retrieval times rather than lowering live user latency.', id: 'Amazon S3 Glacier dirancang untuk arsip berbiaya rendah dengan waktu pengambilan lebih lambat, bukan menurunkan latensi pengguna.' },
      { en: 'AWS CloudTrail records account API calls for auditing and does not accelerate network traffic for end users.', id: 'AWS CloudTrail mencatat panggilan API akun untuk audit dan tidak mempercepat lalu lintas jaringan pengguna.' },
      { en: 'Running servers on Dedicated Hosts provides physical server isolation for licensing or compliance rather than placing workloads closer to users.', id: 'Dedicated Hosts menyediakan isolasi server fisik untuk lisensi atau kepatuhan, bukan mendekatkan beban kerja ke pengguna.' }
    ],
    keywords: [
      ['reduce network latency', 'menurunkan latensi jaringan', 'Jarak geografis memengaruhi kecepatan respons'],
      ['users located in a specific country', 'pengguna di negara tertentu', 'Dekatkan ke pengguna -> Deploy workloads in the nearest AWS Region']
    ],
    tip: {
      en: 'Lower network latency for local users -> Deploy workloads in the nearest AWS Region',
      id: 'Turunkan latensi jaringan bagi pengguna lokal -> Deploy di AWS Region terdekat'
    }
  },
  {
    id: 'cg-02',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html',
    q: {
      en: 'A team reduces monthly compute spending by running a single server in one Availability Zone, which lowers fault tolerance. Which AWS Well-Architected Framework pillars are being traded off?',
      id: 'Sebuah tim menekan pengeluaran komputasi bulanan dengan menjalankan satu server di satu Availability Zone, yang menurunkan toleransi gangguan. Pilar AWS Well-Architected Framework mana yang sedang dipertukarkan?'
    },
    options: [
      { en: 'Security and Operational Excellence', id: 'Security dan Operational Excellence' },
      { en: 'Cost Optimization and Reliability', id: 'Cost Optimization dan Reliability' },
      { en: 'Sustainability and Security', id: 'Sustainability dan Security' },
      { en: 'Operational Excellence and Sustainability', id: 'Operational Excellence dan Sustainability' }
    ],
    answer: 1,
    why: {
      en: 'The AWS Well-Architected Framework helps teams evaluate architectural trade-offs across pillars. Cutting spend by removing redundancy in one Availability Zone prioritizes Cost Optimization at the expense of Reliability.',
      id: 'AWS Well-Architected Framework membantu tim menimbang kompromi arsitektur antar pilar. Memangkas biaya dengan menghilangkan redundansi di satu Availability Zone mengutamakan Cost Optimization dengan mengorbankan Reliability.'
    },
    wrong: [
      { en: 'Security covers data and access protection while Operational Excellence covers runbooks and automated operations, neither of which is the trade-off described.', id: 'Security mencakup perlindungan data dan akses sedangkan Operational Excellence mencakup operasi otomatis, bukan kompromi pada skenario ini.' },
      { en: '', id: '' },
      { en: 'Sustainability focuses on environmental impact and Security focuses on protecting assets rather than cutting compute spend versus fault tolerance.', id: 'Sustainability berfokus pada dampak lingkungan dan Security pada perlindungan aset, bukan kompromi biaya versus toleransi gangguan.' },
      { en: 'Neither Operational Excellence nor Sustainability directly represents the trade-off between monthly spending and multi-AZ fault tolerance.', id: 'Baik Operational Excellence maupun Sustainability tidak secara langsung menggambarkan kompromi antara biaya bulanan dan ketahanan multi-AZ.' }
    ],
    keywords: [
      ['reduces monthly compute spending', 'menekan pengeluaran komputasi bulanan', 'Fokus pilar -> Cost Optimization'],
      ['lowers fault tolerance', 'menurunkan toleransi gangguan', 'Pilar yang dikorbankan -> Reliability']
    ],
    tip: {
      en: 'Cutting spend by giving up redundancy -> Trade-off between Cost Optimization and Reliability',
      id: 'Hemat biaya dengan mengorbankan redundansi -> Kompromi antara Cost Optimization dan Reliability'
    }
  },
  {
    id: 'cg-03',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/governance-perspective.html',
    q: {
      en: 'Which AWS Cloud Adoption Framework (AWS CAF) perspective focuses on orchestrating cloud initiatives while managing organizational risk?',
      id: 'Perspektif AWS Cloud Adoption Framework (AWS CAF) mana yang berfokus mengorkestrasi inisiatif cloud sambil mengelola risiko organisasi?'
    },
    options: [
      { en: 'Operations', id: 'Operations' },
      { en: 'Platform', id: 'Platform' },
      { en: 'Governance', id: 'Governance' },
      { en: 'People', id: 'People' }
    ],
    answer: 2,
    why: {
      en: 'In AWS CAF, the Governance perspective helps organizations orchestrate cloud initiatives, maximize organizational benefits, and minimize transformation-related risks through program, portfolio, financial, and data governance.',
      id: 'Dalam AWS CAF, perspektif Governance membantu organisasi mengorkestrasi inisiatif cloud, memaksimalkan manfaat bisnis, dan menekan risiko transformasi melalui tata kelola program, portofolio, keuangan, dan data.'
    },
    wrong: [
      { en: 'The Operations perspective focuses on running and monitoring cloud workloads reliably at agreed service levels.', id: 'Perspektif Operations berfokus menjalankan dan memantau beban kerja cloud secara andal sesuai tingkat layanan.' },
      { en: 'The Platform perspective focuses on designing and building the enterprise cloud architecture and landing zone.', id: 'Perspektif Platform berfokus merancang dan membangun arsitektur cloud serta landing zone perusahaan.' },
      { en: '', id: '' },
      { en: 'The People perspective focuses on culture, organizational change management, and workforce cloud skills.', id: 'Perspektif People berfokus pada budaya kerja, manajemen perubahan organisasi, dan keterampilan cloud karyawan.' }
    ],
    keywords: [
      ['orchestrating cloud initiatives', 'mengorkestrasi inisiatif cloud', 'Ciri khas perspektif Governance di AWS CAF'],
      ['managing organizational risk', 'mengelola risiko organisasi', 'Kontrol dan pengawasan -> Governance']
    ],
    tip: {
      en: 'AWS CAF orchestrate initiatives + manage organizational risk -> Governance perspective',
      id: 'AWS CAF orkestrasi inisiatif + kelola risiko organisasi -> Perspektif Governance'
    }
  },
  {
    id: 'cg-04',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html',
    q: {
      en: 'Which AWS tool converts database schemas and stored procedures when migrating from Oracle to Amazon Aurora PostgreSQL?',
      id: 'Alat AWS mana yang mengonversi skema database dan stored procedure saat bermigrasi dari Oracle ke Amazon Aurora PostgreSQL?'
    },
    options: [
      { en: 'AWS Application Migration Service', id: 'AWS Application Migration Service' },
      { en: 'Migration Evaluator', id: 'Migration Evaluator' },
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' },
      { en: 'AWS Schema Conversion Tool (AWS SCT)', id: 'AWS Schema Conversion Tool (AWS SCT)' }
    ],
    answer: 3,
    why: {
      en: 'AWS Schema Conversion Tool (AWS SCT) converts existing database schemas, views, and stored procedures from one database engine (such as Oracle) to another (such as Amazon Aurora PostgreSQL) during heterogeneous migrations.',
      id: 'AWS Schema Conversion Tool (AWS SCT) mengonversi skema database, view, dan stored procedure dari satu engine database (seperti Oracle) ke engine lain (seperti Amazon Aurora PostgreSQL) pada migrasi heterogen.'
    },
    wrong: [
      { en: 'AWS Application Migration Service automates lift-and-shift server rehosting to Amazon EC2 rather than converting database schemas between engines.', id: 'AWS Application Migration Service mengotomatiskan rehost server ke Amazon EC2, bukan mengonversi skema antar engine database.' },
      { en: 'Migration Evaluator estimates the costs and savings of moving workloads to AWS. It does not convert database code.', id: 'Migration Evaluator memperkirakan biaya dan penghematan saat memindahkan beban kerja ke AWS. Alat ini tidak mengonversi kode database.' },
      { en: 'AWS Storage Gateway connects on-premises applications to AWS cloud storage rather than converting relational database schemas.', id: 'AWS Storage Gateway menghubungkan aplikasi on-premises ke penyimpanan cloud AWS, bukan mengonversi skema database.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['converts database schemas and stored procedures', 'mengonversi skema database dan stored procedure', 'Konversi antar engine berbeda -> AWS SCT'],
      ['Oracle to Amazon Aurora PostgreSQL', 'Oracle ke Amazon Aurora PostgreSQL', 'Migrasi database heterogen']
    ],
    tip: {
      en: 'Convert schema/code between different DB engines -> AWS SCT | Copy and replicate table data -> AWS DMS',
      id: 'Konversi skema antar engine DB berbeda -> AWS SCT | Salin & replikasi data tabel -> AWS DMS'
    }
  },
  {
    id: 'cg-05',
    domain: 1,
    task: '1.4',
    source: 'https://aws.amazon.com/windows/resources/licensing/',
    q: {
      en: 'A startup wants to run Windows Server on Amazon EC2 without purchasing separate Microsoft agreements or tracking license compliance itself. Which licensing model meets this need?',
      id: 'Sebuah startup ingin menjalankan Windows Server di Amazon EC2 tanpa membeli perjanjian Microsoft terpisah atau melacak kepatuhan lisensi sendiri. Model lisensi mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'AWS license-included instances', id: 'Instance license-included dari AWS' },
      { en: 'Bring Your Own License (BYOL)', id: 'Bring Your Own License (BYOL)' },
      { en: 'Dedicated Host socket licensing', id: 'Lisensi per soket pada Dedicated Host' },
      { en: 'On-premises volume agreements', id: 'Perjanjian volume on-premises' }
    ],
    answer: 0,
    why: {
      en: 'AWS license-included Amazon EC2 instances bundle fully compliant Windows Server licenses directly into the pay-as-you-go instance price, eliminating separate vendor agreements and manual license tracking.',
      id: 'Instance Amazon EC2 license-included dari AWS sudah menyertakan lisensi Windows Server resmi dalam harga bayar sesuai pakai, sehingga menghilangkan perjanjian vendor terpisah dan pelacakan lisensi manual.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Bring Your Own License (BYOL) requires the customer to purchase and manage existing vendor licenses and verify compliance themselves.', id: 'Bring Your Own License (BYOL) mengharuskan pelanggan membeli dan mengelola lisensi vendor sendiri serta menjaga kepatuhannya.' },
      { en: 'Dedicated Host socket licensing is used for bringing existing per-socket licenses rather than avoiding separate vendor agreements.', id: 'Lisensi per soket pada Dedicated Host dipakai untuk membawa lisensi fisik yang sudah ada, bukan menghindari perjanjian terpisah.' },
      { en: 'On-premises volume agreements require negotiating and tracking separate Microsoft licenses outside AWS pay-as-you-go billing.', id: 'Perjanjian volume on-premises tetap mewajibkan pembelian dan pelacakan lisensi Microsoft secara terpisah.' }
    ],
    keywords: [
      ['without purchasing separate Microsoft agreements', 'tanpa membeli perjanjian Microsoft terpisah', 'Lisensi sudah termasuk di tagihan AWS'],
      ['tracking license compliance itself', 'melacak kepatuhan lisensi sendiri', 'Dikelola AWS -> AWS license-included instances']
    ],
    tip: {
      en: 'Pay-as-you-go with no separate vendor license tracking -> License-included | Reuse existing licenses -> BYOL',
      id: 'Bayar sesuai pakai tanpa urus kontrak vendor -> License-included | Pakai ulang lisensi lama -> BYOL'
    }
  },
  {
    id: 'cg-06',
    domain: 2,
    task: '2.1',
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'Under the AWS shared responsibility model, for which service must the customer patch the guest operating system?',
      id: 'Dalam model tanggung jawab bersama AWS, untuk layanan mana pelanggan wajib menambal guest operating system?'
    },
    options: [
      { en: 'Amazon RDS', id: 'Amazon RDS' },
      { en: 'Amazon EC2', id: 'Amazon EC2' },
      { en: 'AWS Lambda', id: 'AWS Lambda' },
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' }
    ],
    answer: 1,
    why: {
      en: 'Amazon EC2 is an Infrastructure as a Service offering where the customer manages and patches the guest operating system, whereas AWS manages the underlying operating system for Amazon RDS, AWS Lambda, and Amazon DynamoDB.',
      id: 'Amazon EC2 adalah layanan infrastruktur di mana pelanggan mengelola dan menambal guest OS, sedangkan AWS mengelola sistem operasi di balik Amazon RDS, AWS Lambda, dan Amazon DynamoDB.'
    },
    wrong: [
      { en: 'For Amazon RDS, AWS manages and patches the underlying database host operating system.', id: 'Pada Amazon RDS, AWS mengelola dan menambal sistem operasi host database di bawahnya.' },
      { en: '', id: '' },
      { en: 'For AWS Lambda, AWS manages and patches the underlying execution host operating system and managed runtimes.', id: 'Pada AWS Lambda, AWS mengelola dan menambal sistem operasi host eksekusi serta runtime terkelola.' },
      { en: 'Amazon DynamoDB is a fully managed abstract service where AWS operates the entire underlying server and OS layer.', id: 'Amazon DynamoDB adalah layanan abstrak terkelola penuh sehingga seluruh server dan OS di bawahnya dikelola AWS.' }
    ],
    keywords: [
      ['shared responsibility model', 'model tanggung jawab bersama', 'Tanggung jawab bergantung pada jenis layanan'],
      ['customer patch the guest operating system', 'pelanggan wajib menambal guest operating system', 'Guest OS dikelola pelanggan -> Amazon EC2']
    ],
    tip: {
      en: 'Customer patches guest OS -> Amazon EC2 | AWS patches underlying host OS -> Amazon RDS, AWS Lambda, Amazon DynamoDB',
      id: 'Pelanggan tambal guest OS -> Amazon EC2 | AWS tambal OS host di bawahnya -> Amazon RDS, AWS Lambda, Amazon DynamoDB'
    }
  },
  {
    id: 'cg-07',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html',
    q: {
      en: 'A company migrates a self-managed database on Amazon EC2 to Amazon RDS. Which security task remains the customer\'s responsibility after the migration?',
      id: 'Sebuah perusahaan memigrasikan database yang dikelola sendiri di Amazon EC2 ke Amazon RDS. Tugas keamanan mana yang tetap menjadi tanggung jawab pelanggan setelah migrasi?'
    },
    options: [
      { en: 'Patching the underlying database operating system', id: 'Menambal sistem operasi database di bawahnya' },
      { en: 'Replacing failed physical storage drives in the facility', id: 'Mengganti drive penyimpanan fisik yang rusak di fasilitas' },
      { en: 'Managing database user accounts and access permissions', id: 'Mengelola akun pengguna database dan izin akses' },
      { en: 'Securing the physical data center network hardware', id: 'Mengamankan perangkat keras jaringan fisik data center' }
    ],
    answer: 2,
    why: {
      en: 'Moving from Amazon EC2 to Amazon RDS offloads OS patching and underlying server maintenance to AWS, while the customer remains responsible for database user accounts, schemas, encryption settings, and access permissions.',
      id: 'Pindah dari Amazon EC2 ke Amazon RDS memindahkan penambalan OS dan perawatan server ke AWS, tetapi pelanggan tetap bertanggung jawab atas akun pengguna database, skema, pengaturan enkripsi, dan izin akses.'
    },
    wrong: [
      { en: 'Patching the underlying host operating system shifts from the customer to AWS when moving to Amazon RDS.', id: 'Menambal sistem operasi host berpindah dari pelanggan ke AWS saat beralih ke Amazon RDS.' },
      { en: 'Replacing failed physical drives in AWS data centers is always AWS\'s responsibility.', id: 'Mengganti drive fisik yang rusak di data center AWS selalu menjadi tanggung jawab AWS.' },
      { en: '', id: '' },
      { en: 'Securing physical data center network hardware belongs to AWS under Security of the Cloud.', id: 'Mengamankan perangkat keras jaringan fisik data center adalah tanggung jawab AWS (Security of the Cloud).' }
    ],
    keywords: [
      ['self-managed database on Amazon EC2 to Amazon RDS', 'database dikelola sendiri di EC2 ke RDS', 'OS pindah ke AWS, data & akses tetap milik pelanggan'],
      ['remains the customer\'s responsibility', 'tetap menjadi tanggung jawab pelanggan', 'Akun user & izin database -> tetap tugas pelanggan']
    ],
    tip: {
      en: 'EC2 -> RDS offloads OS patching to AWS; customer still controls database users, data, and access permissions',
      id: 'EC2 -> RDS memindahkan tambal OS ke AWS; pelanggan tetap mengatur user database, data, dan izin akses'
    }
  },
  {
    id: 'cg-08',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html',
    q: {
      en: 'What is the primary purpose of encryption in transit compared with encryption at rest?',
      id: 'Apa tujuan utama enkripsi in transit dibandingkan dengan enkripsi at rest?'
    },
    options: [
      { en: 'Protecting stored data written to volumes and object buckets', id: 'Melindungi data tersimpan yang ditulis ke volume dan bucket objek' },
      { en: 'Rotating cryptographic keys stored in a hardware security module', id: 'Memutar kunci kriptografi yang tersimpan di hardware security module' },
      { en: 'Verifying user identity before allowing access to a resource', id: 'Memverifikasi identitas pengguna sebelum mengizinkan akses ke resource' },
      { en: 'Protecting data while it moves between clients and services', id: 'Melindungi data saat berpindah antara klien dan layanan' }
    ],
    answer: 3,
    why: {
      en: 'Encryption in transit protects data using protocols such as TLS while it travels across networks between clients and services, whereas encryption at rest protects data persisted on storage media.',
      id: 'Enkripsi in transit melindungi data memakai protokol seperti TLS saat melintasi jaringan antara klien dan layanan, sedangkan enkripsi at rest melindungi data yang tersimpan di media penyimpanan.'
    },
    wrong: [
      { en: 'Protecting stored data on volumes and object buckets describes encryption at rest, not encryption in transit.', id: 'Melindungi data tersimpan pada volume dan bucket objek adalah enkripsi at rest, bukan in transit.' },
      { en: 'Rotating cryptographic keys is a key-management practice rather than the definition of encryption in transit.', id: 'Memutar kunci kriptografi adalah praktik manajemen kunci, bukan definisi enkripsi in transit.' },
      { en: 'Verifying user identity describes authentication rather than protecting network traffic with encryption.', id: 'Memverifikasi identitas pengguna adalah autentikasi, bukan enkripsi data yang melintasi jaringan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['encryption in transit', 'enkripsi in transit', 'Lindungi data yang sedang bergerak di jaringan'],
      ['compared with encryption at rest', 'dibandingkan enkripsi at rest', 'At rest = tersimpan di disk/bucket; in transit = saat dikirim']
    ],
    tip: {
      en: 'Data moving over a network -> Encryption in transit (TLS) | Data stored on disk/buckets -> Encryption at rest',
      id: 'Data melintasi jaringan -> Encryption in transit (TLS) | Data tersimpan di disk/bucket -> Encryption at rest'
    }
  },
  {
    id: 'cg-09',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html',
    q: {
      en: 'Which AWS service monitors operational metrics such as CPU utilization and triggers automated alarms when thresholds are crossed?',
      id: 'Layanan AWS mana yang memantau metrik operasional seperti utilisasi CPU dan memicu alarm otomatis saat ambang batas terlewati?'
    },
    options: [
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 0,
    why: {
      en: 'Amazon CloudWatch collects operational metrics, logs, and events from AWS resources and triggers automated alarms or actions when metrics cross defined thresholds.',
      id: 'Amazon CloudWatch mengumpulkan metrik operasional, log, dan event dari resource AWS lalu memicu alarm atau tindakan otomatis saat metrik melewati ambang batas.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS CloudTrail records API calls and account governance activity rather than monitoring CPU metrics or triggering metric alarms.', id: 'AWS CloudTrail mencatat panggilan API dan aktivitas akun, bukan memantau metrik CPU atau alarm ambang batas.' },
      { en: 'AWS Config tracks resource configuration history and evaluates compliance rules rather than real-time performance metrics.', id: 'AWS Config melacak riwayat konfigurasi resource dan aturan kepatuhan, bukan metrik performa real-time.' },
      { en: 'AWS Trusted Advisor inspects accounts for best-practice recommendations rather than collecting continuous CPU metrics and firing threshold alarms.', id: 'AWS Trusted Advisor memberi rekomendasi best practice akun, bukan memantau metrik CPU secara kontinu dan memicu alarm.' }
    ],
    keywords: [
      ['monitors operational metrics such as CPU utilization', 'memantau metrik operasional seperti utilisasi CPU', 'Metrik performa -> Amazon CloudWatch'],
      ['triggers automated alarms', 'memicu alarm otomatis', 'Alarm ambang batas -> Amazon CloudWatch']
    ],
    tip: {
      en: 'Metrics, logs & threshold alarms -> CloudWatch | Who called APIs -> CloudTrail | Resource config history -> AWS Config',
      id: 'Metrik, log & alarm -> CloudWatch | Siapa panggil API -> CloudTrail | Riwayat konfigurasi -> AWS Config'
    }
  },
  {
    id: 'cg-10',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_aws-accounts.html',
    q: {
      en: 'An auditor in a security AWS account needs temporary read-only access to logs in a separate production account. Which IAM feature follows best practices without creating duplicate users?',
      id: 'Seorang auditor di akun AWS keamanan membutuhkan akses baca sementara ke log di akun produksi terpisah. Fitur IAM mana yang sesuai best practice tanpa membuat pengguna duplikat?'
    },
    options: [
      { en: 'Long-term IAM access keys shared with the auditor', id: 'Access key IAM jangka panjang yang dibagikan ke auditor' },
      { en: 'An IAM role assumed across AWS accounts', id: 'IAM role yang di-assume lintas akun AWS' },
      { en: 'A shared IAM user group created in production', id: 'Grup pengguna IAM bersama yang dibuat di akun produksi' },
      { en: 'The production account root user credentials', id: 'Kredensial root user milik akun produksi' }
    ],
    answer: 1,
    why: {
      en: 'Creating a cross-account IAM role with read-only permissions lets the auditor in the security account assume the role and obtain temporary credentials without creating duplicate IAM users or sharing static keys.',
      id: 'Membuat IAM role lintas akun dengan izin baca saja memungkinkan auditor dari akun keamanan mengambil role tersebut dengan kredensial sementara tanpa membuat user IAM duplikat atau berbagi kunci statis.'
    },
    wrong: [
      { en: 'Sharing long-term IAM access keys increases exposure risk and goes against AWS security best practices.', id: 'Membagikan access key IAM jangka panjang meningkatkan risiko kebocoran dan bertentangan dengan best practice keamanan AWS.' },
      { en: '', id: '' },
      { en: 'An IAM user group only organizes IAM users inside the same account and would still require creating duplicate users in production.', id: 'Grup user IAM hanya mengelompokkan user di dalam akun yang sama sehingga tetap butuh membuat user baru di akun produksi.' },
      { en: 'The account root user has unrestricted privileges and must never be shared for auditing or routine access.', id: 'Root user akun memiliki izin penuh tanpa batas dan tidak boleh dibagikan untuk audit atau akses harian.' }
    ],
    keywords: [
      ['temporary read-only access to logs in a separate production account', 'akses baca sementara di akun produksi terpisah', 'Akses sementara lintas akun -> Cross-account IAM role'],
      ['without creating duplicate users', 'tanpa membuat pengguna duplikat', 'Assume role tanpa bikin IAM user baru']
    ],
    tip: {
      en: 'Temporary access across AWS accounts without duplicate users -> Cross-account IAM role',
      id: 'Akses sementara lintas akun AWS tanpa user duplikat -> IAM role lintas akun'
    }
  },
  {
    id: 'cg-11',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html',
    q: {
      en: 'A company wants employees to sign in to AWS using existing corporate directory credentials and receive temporary access instead of managing separate IAM users. Which concept supports this?',
      id: 'Sebuah perusahaan ingin karyawan masuk ke AWS memakai kredensial direktori korporat yang sudah ada dan mendapat akses sementara daripada mengelola IAM user terpisah. Konsep mana yang mendukung hal ini?'
    },
    options: [
      { en: 'Static access key rotation', id: 'Rotasi access key statis' },
      { en: 'Multi-factor authentication', id: 'Multi-factor authentication' },
      { en: 'Password policy enforcement', id: 'Penerapan kebijakan kata sandi' },
      { en: 'Identity federation', id: 'Identity federation' }
    ],
    answer: 3,
    why: {
      en: 'Identity federation lets AWS trust an external identity provider such as a corporate directory so employees sign in with existing credentials and receive temporary AWS permissions without separate IAM users.',
      id: 'Identity federation memungkinkan AWS memercayai penyedia identitas eksternal seperti direktori korporat agar karyawan masuk dengan kredensial yang ada dan memperoleh izin sementara tanpa IAM user terpisah.'
    },
    wrong: [
      { en: 'Static access key rotation replaces long-term IAM user keys periodically rather than authenticating users from a corporate directory.', id: 'Rotasi access key statis mengganti kunci IAM user secara berkala, bukan autentikasi dari direktori korporat.' },
      { en: 'Multi-factor authentication adds a second verification step at sign-in but does not eliminate managing separate IAM users.', id: 'Multi-factor authentication menambah langkah verifikasi kedua saat login, tetapi tidak menghapus kebutuhan mengelola IAM user terpisah.' },
      { en: 'Password policy enforcement sets complexity rules for IAM user passwords rather than connecting an external directory.', id: 'Kebijakan kata sandi mengatur aturan kompleksitas password IAM user, bukan menghubungkan direktori eksternal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['existing corporate directory credentials', 'kredensial direktori korporat yang sudah ada', 'Pakai penyedia identitas eksternal -> Identity federation'],
      ['receive temporary access instead of managing separate IAM users', 'akses sementara daripada mengelola IAM user terpisah', 'Kredensial sementara lewat trust IdP -> Identity federation']
    ],
    tip: {
      en: 'Sign in with corporate directory + temporary AWS credentials -> Identity federation (no separate IAM users)',
      id: 'Masuk pakai direktori kantor + kredensial sementara -> Identity federation (tanpa IAM user terpisah)'
    }
  },
  {
    id: 'cg-12',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html',
    q: {
      en: 'Which AWS IAM feature identifies resources such as Amazon S3 buckets that are shared with external entities?',
      id: 'Fitur AWS IAM mana yang mengidentifikasi resource seperti bucket Amazon S3 yang dibagikan ke entitas eksternal?'
    },
    options: [
      { en: 'IAM password policy', id: 'IAM password policy' },
      { en: 'IAM permission boundary', id: 'IAM permission boundary' },
      { en: 'IAM Access Analyzer', id: 'IAM Access Analyzer' },
      { en: 'IAM credential report', id: 'IAM credential report' }
    ],
    answer: 2,
    why: {
      en: 'AWS IAM Access Analyzer evaluates resource-based policies to find resources such as Amazon S3 buckets, IAM roles, and KMS keys that grant access to entities outside your account or organization.',
      id: 'AWS IAM Access Analyzer mengevaluasi kebijakan resource untuk menemukan resource seperti bucket Amazon S3, IAM role, dan kunci KMS yang memberi akses ke pihak di luar akun atau organisasi.'
    },
    wrong: [
      { en: 'An IAM password policy enforces password length and complexity rules for IAM users rather than checking shared resources.', id: 'IAM password policy mengatur panjang dan kerumitan password IAM user, bukan memeriksa resource yang dibagikan keluar.' },
      { en: 'An IAM permission boundary caps the maximum permissions an IAM principal can receive rather than reporting externally shared resources.', id: 'IAM permission boundary membatasi izin maksimum suatu entitas IAM, bukan mendeteksi resource yang dibagikan ke luar.' },
      { en: '', id: '' },
      { en: 'An IAM credential report lists IAM users and the status of their passwords and access keys rather than analyzing external resource sharing.', id: 'IAM credential report mendaftar IAM user beserta status password dan access key-nya, bukan menganalisis resource yang dibagikan eksternal.' }
    ],
    keywords: [
      ['identifies resources such as Amazon S3 buckets', 'mengidentifikasi resource seperti bucket S3', 'Audit kebijakan resource -> IAM Access Analyzer'],
      ['shared with external entities', 'dibagikan ke entitas eksternal', 'Deteksi akses keluar akun/org -> IAM Access Analyzer']
    ],
    tip: {
      en: 'Detect S3 buckets/roles shared outside your account or organization -> IAM Access Analyzer',
      id: 'Deteksi bucket S3 atau role yang terbuka ke pihak luar -> IAM Access Analyzer'
    }
  },
  {
    id: 'cg-13',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html',
    q: {
      en: 'Which Amazon VPC feature acts as a stateful virtual firewall at the instance level and supports only allow rules?',
      id: 'Fitur Amazon VPC mana yang berfungsi sebagai firewall virtual stateful di level instance dan hanya mendukung aturan allow?'
    },
    options: [
      { en: 'Security group', id: 'Security group' },
      { en: 'Network ACL', id: 'Network ACL' },
      { en: 'Route table', id: 'Route table' },
      { en: 'Internet gateway', id: 'Internet gateway' }
    ],
    answer: 0,
    why: {
      en: 'An Amazon VPC security group acts as a stateful virtual firewall attached at the instance (network interface) level, supports allow rules only, and automatically permits return traffic for allowed requests.',
      id: 'Security group pada Amazon VPC bekerja sebagai firewall virtual stateful di level instance (antarmuka jaringan), hanya mendukung aturan allow, dan otomatis mengizinkan lalu lintas balasan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A network ACL is stateless, operates at the subnet level, and supports both allow and deny rules.', id: 'Network ACL bersifat stateless, bekerja di level subnet, serta mendukung aturan allow dan deny.' },
      { en: 'A route table defines rules that direct network traffic between subnets and gateways rather than filtering packets like a firewall.', id: 'Route table menentukan arah rute lalu lintas jaringan antar-subnet dan gateway, bukan menyaring paket seperti firewall.' },
      { en: 'An internet gateway enables communication between a VPC and the internet rather than acting as an instance-level firewall.', id: 'Internet gateway menghubungkan VPC dengan internet, bukan bertindak sebagai firewall di level instance.' }
    ],
    keywords: [
      ['stateful virtual firewall at the instance level', 'firewall virtual stateful di level instance', 'Stateful + instance level -> Security group'],
      ['supports only allow rules', 'hanya mendukung aturan allow', 'Allow-only (tanpa deny) -> Security group']
    ],
    tip: {
      en: 'Stateful + instance level + allow only -> Security group | Stateless + subnet level + allow & deny -> Network ACL',
      id: 'Stateful + level instance + allow saja -> Security group | Stateless + level subnet + allow & deny -> Network ACL'
    }
  },
  {
    id: 'cg-14',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/sns/latest/dg/welcome.html',
    q: {
      en: 'An order application must publish each purchase event once so an inventory queue, an email alert, and an AWS Lambda function all receive it simultaneously. Which AWS service enables this?',
      id: 'Sebuah aplikasi pesanan harus menerbitkan setiap event pembelian satu kali agar antrean inventaris, peringatan email, dan fungsi AWS Lambda semuanya menerimanya secara bersamaan. Layanan AWS mana yang memungkinkan hal ini?'
    },
    options: [
      { en: 'Amazon SQS', id: 'Amazon SQS' },
      { en: 'Amazon SNS', id: 'Amazon SNS' },
      { en: 'AWS Step Functions', id: 'AWS Step Functions' },
      { en: 'Amazon SES', id: 'Amazon SES' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Simple Notification Service (Amazon SNS) is a publish/subscribe messaging service that fans out a single published event simultaneously to multiple subscribers, including Amazon SQS queues, AWS Lambda functions, and email endpoints.',
      id: 'Amazon Simple Notification Service (Amazon SNS) adalah layanan pesan publish/subscribe yang menyebarkan (fan-out) satu event secara bersamaan ke banyak subscriber seperti antrean Amazon SQS, fungsi AWS Lambda, dan email.'
    },
    wrong: [
      { en: 'Amazon SQS delivers messages to polling consumers in a point-to-point queue rather than pushing one event simultaneously to email and multiple independent subscribers.', id: 'Amazon SQS mengirimkan pesan ke konsumen dalam antrean point-to-point, bukan mendorong satu event serentak ke email dan banyak subscriber independen.' },
      { en: '', id: '' },
      { en: 'AWS Step Functions orchestrates multi-step state machine workflows rather than broadcasting pub/sub notifications to topic subscribers.', id: 'AWS Step Functions mengorkestrasi alur kerja multi-langkah, bukan menyiarkan notifikasi pub/sub ke banyak subscriber topik.' },
      { en: 'Amazon SES sends transactional and marketing emails at scale but cannot fan out events directly to Amazon SQS queues and AWS Lambda functions.', id: 'Amazon SES mengirim email transaksional dan pemasaran skala besar, tetapi tidak menyebarkan event langsung ke antrean SQS dan fungsi Lambda.' }
    ],
    keywords: [
      ['publish each purchase event once', 'menerbitkan setiap event pembelian satu kali', 'Pola publish/subscribe -> Amazon SNS'],
      ['all receive it simultaneously', 'semuanya menerimanya secara bersamaan', 'Fan-out ke banyak subscriber -> Amazon SNS']
    ],
    tip: {
      en: 'One event pushed simultaneously to multiple subscribers (fan-out) -> Amazon SNS | Decoupled pull queue -> Amazon SQS',
      id: 'Satu event dikirim serentak ke banyak tujuan (fan-out) -> Amazon SNS | Antrean pesan decoupled -> Amazon SQS'
    }
  },
  {
    id: 'cg-15',
    domain: 3,
    task: '3.7',
    source: 'https://aws.amazon.com/textract/',
    q: {
      en: 'Which AWS AI service automatically extracts printed text, handwriting, forms, and tables from scanned documents?',
      id: 'Layanan AI AWS mana yang secara otomatis mengekstrak teks cetak, tulisan tangan, formulir, dan tabel dari dokumen hasil pindaian?'
    },
    options: [
      { en: 'Amazon Rekognition', id: 'Amazon Rekognition' },
      { en: 'Amazon Comprehend', id: 'Amazon Comprehend' },
      { en: 'Amazon Textract', id: 'Amazon Textract' },
      { en: 'Amazon Transcribe', id: 'Amazon Transcribe' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Textract uses machine learning to extract printed text, handwriting, key-value form fields, and structured tables automatically from scanned documents and PDFs.',
      id: 'Amazon Textract menggunakan machine learning untuk mengekstrak teks cetak, tulisan tangan, isian formulir, dan tabel terstruktur secara otomatis dari dokumen pindaian dan PDF.'
    },
    wrong: [
      { en: 'Amazon Rekognition analyzes images and videos for objects, scenes, and faces rather than extracting structured forms and tables from documents.', id: 'Amazon Rekognition menganalisis objek, adegan, dan wajah pada gambar atau video, bukan mengekstrak formulir dan tabel dokumen.' },
      { en: 'Amazon Comprehend performs natural language processing such as sentiment and entity analysis on plain text rather than reading scanned documents.', id: 'Amazon Comprehend melakukan pemrosesan bahasa alami seperti sentimen dan entitas pada teks biasa, bukan membaca dokumen hasil pindaian.' },
      { en: '', id: '' },
      { en: 'Amazon Transcribe converts spoken audio into written text rather than extracting data from scanned documents.', id: 'Amazon Transcribe mengubah rekaman suara menjadi teks, bukan mengekstrak data dari dokumen pindaian.' }
    ],
    keywords: [
      ['printed text, handwriting, forms, and tables', 'teks cetak, tulisan tangan, formulir, dan tabel', 'Ekstrak data terstruktur dokumen -> Amazon Textract'],
      ['scanned documents', 'dokumen hasil pindaian', 'OCR & struktur tabel/form -> Amazon Textract']
    ],
    tip: {
      en: 'Scanned docs, forms & tables -> Textract | Images & video -> Rekognition | NLP sentiment -> Comprehend | Speech -> Transcribe',
      id: 'Dokumen pindaian, form & tabel -> Textract | Gambar & video -> Rekognition | Sentimen teks -> Comprehend | Suara -> Transcribe'
    }
  },
  {
    id: 'cg-16',
    domain: 3,
    task: '3.7',
    source: 'https://aws.amazon.com/lex/',
    q: {
      en: 'Which AWS service enables organizations to build conversational voice and text chatbots for customer self-service?',
      id: 'Layanan AWS mana yang memungkinkan organisasi membangun chatbot percakapan suara dan teks untuk layanan mandiri pelanggan?'
    },
    options: [
      { en: 'Amazon Polly', id: 'Amazon Polly' },
      { en: 'Amazon Translate', id: 'Amazon Translate' },
      { en: 'Amazon Transcribe', id: 'Amazon Transcribe' },
      { en: 'Amazon Lex', id: 'Amazon Lex' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Lex is a fully managed AI service for building conversational voice and text chatbots using automatic speech recognition and natural language understanding.',
      id: 'Amazon Lex adalah layanan AI terkelola penuh untuk membangun chatbot percakapan suara dan teks dengan pengenalan suara otomatis dan pemahaman bahasa alami.'
    },
    wrong: [
      { en: 'Amazon Polly converts written text into lifelike spoken audio rather than managing interactive conversational flows.', id: 'Amazon Polly mengubah teks tertulis menjadi suara alami, bukan mengelola alur percakapan interaktif.' },
      { en: 'Amazon Translate translates text between languages rather than handling user intent and multi-turn chatbot dialogues.', id: 'Amazon Translate menerjemahkan teks antarbahasa, bukan mengenali maksud pengguna dalam dialog chatbot.' },
      { en: 'Amazon Transcribe converts audio speech to text rather than providing conversational chatbot capabilities.', id: 'Amazon Transcribe mengubah audio ucapan menjadi teks, bukan menyediakan layanan chatbot percakapan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['conversational voice and text chatbots', 'chatbot percakapan suara dan teks', 'Bangun chatbot interaktif -> Amazon Lex'],
      ['customer self-service', 'layanan mandiri pelanggan', 'Dialog otomatis berbasis intent -> Amazon Lex']
    ],
    tip: {
      en: 'Voice & text chatbots -> Amazon Lex | Text-to-speech -> Amazon Polly | Speech-to-text -> Amazon Transcribe | Translation -> Amazon Translate',
      id: 'Chatbot suara & teks -> Amazon Lex | Teks ke suara -> Amazon Polly | Suara ke teks -> Amazon Transcribe | Terjemahan -> Amazon Translate'
    }
  },
  {
    id: 'cg-17',
    domain: 3,
    task: '3.6',
    source: 'https://aws.amazon.com/s3/',
    q: {
      en: 'A media company needs highly durable storage for millions of user-uploaded images and static website files accessed globally over HTTPS without managing disk volumes. Which AWS service fits best?',
      id: 'Sebuah perusahaan media membutuhkan penyimpanan berdurabilitas tinggi untuk jutaan gambar unggahan pengguna dan file situs web statis yang diakses global lewat HTTPS tanpa mengelola volume disk. Layanan AWS mana yang paling sesuai?'
    },
    options: [
      { en: 'Amazon S3', id: 'Amazon S3' },
      { en: 'Amazon EBS', id: 'Amazon EBS' },
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon EC2 Instance Store', id: 'Amazon EC2 Instance Store' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Simple Storage Service (Amazon S3) provides virtually unlimited, highly durable object storage accessed over HTTPS from anywhere with no disk volumes or servers to provision.',
      id: 'Amazon Simple Storage Service (Amazon S3) menyediakan penyimpanan objek berdurabilitas sangat tinggi dengan kapasitas nyaris tak terbatas yang diakses lewat HTTPS dari mana saja tanpa mengelola volume disk.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon EBS provides block storage volumes attached to Amazon EC2 instances within a single Availability Zone rather than global HTTPS object storage.', id: 'Amazon EBS menyediakan volume block storage yang menempel ke instance EC2 dalam satu Availability Zone, bukan penyimpanan objek HTTPS global.' },
      { en: 'Amazon EFS provides a shared Linux NFS file system mounted by compute instances rather than direct HTTPS object hosting for web assets.', id: 'Amazon EFS menyediakan file system NFS Linux bersama untuk instance komputasi, bukan hosting objek HTTPS langsung bagi aset web.' },
      { en: 'Amazon EC2 Instance Store is temporary local block storage tied to an individual EC2 host and loses data when the instance stops or terminates.', id: 'Amazon EC2 Instance Store adalah penyimpanan blok lokal sementara yang kehilangan data saat instance dihentikan atau dihapus.' }
    ],
    keywords: [
      ['millions of user-uploaded images and static website files', 'jutaan gambar unggahan pengguna dan file situs web statis', 'Object storage tanpa batas -> Amazon S3'],
      ['accessed globally over HTTPS without managing disk volumes', 'diakses global lewat HTTPS tanpa mengelola volume disk', 'Akses web langsung tanpa kelola disk -> Amazon S3']
    ],
    tip: {
      en: 'Object storage over HTTPS (images, static web) -> S3 | Block disk for EC2 -> EBS | Shared Linux NFS -> EFS',
      id: 'Object storage lewat HTTPS (gambar, web statis) -> S3 | Disk blok EC2 -> EBS | File share NFS Linux -> EFS'
    }
  },
  {
    id: 'cg-18',
    domain: 3,
    task: '3.7',
    source: 'https://aws.amazon.com/redshift/',
    q: {
      en: 'Which AWS service provides a fully managed, petabyte-scale cloud data warehouse for running complex SQL analytics?',
      id: 'Layanan AWS mana yang menyediakan cloud data warehouse terkelola penuh berskala petabyte untuk menjalankan analitik SQL yang kompleks?'
    },
    options: [
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Redshift is a fast, fully managed cloud data warehouse designed to analyze petabytes of structured and semi-structured data using standard SQL and business intelligence tools.',
      id: 'Amazon Redshift adalah cloud data warehouse terkelola penuh yang cepat untuk menganalisis data berskala petabyte menggunakan SQL standar dan alat business intelligence.'
    },
    wrong: [
      { en: 'Amazon DynamoDB is a serverless NoSQL key-value database optimized for low-latency operational lookups rather than petabyte SQL warehousing.', id: 'Amazon DynamoDB adalah database NoSQL key-value serverless untuk operasi berlatensi rendah, bukan data warehouse SQL skala petabyte.' },
      { en: '', id: '' },
      { en: 'Amazon ElastiCache provides in-memory caching for microsecond read performance rather than long-term analytical data warehousing.', id: 'Amazon ElastiCache menyediakan cache dalam memori berlatensi mikrodetik, bukan data warehouse analitik jangka panjang.' },
      { en: 'Amazon Neptune is a managed graph database built for highly connected relationship queries rather than columnar SQL analytics.', id: 'Amazon Neptune adalah database graf terkelola untuk kueri relasi terhubung, bukan data warehouse analitik SQL.' }
    ],
    keywords: [
      ['petabyte-scale cloud data warehouse', 'cloud data warehouse berskala petabyte', 'Data warehouse AWS -> Amazon Redshift'],
      ['complex SQL analytics', 'analitik SQL yang kompleks', 'OLAP & BI skala besar -> Amazon Redshift']
    ],
    tip: {
      en: 'SQL data warehouse at petabyte scale -> Amazon Redshift | Serverless SQL directly on S3 -> Amazon Athena | NoSQL -> DynamoDB',
      id: 'Data warehouse SQL skala petabyte -> Amazon Redshift | Query SQL langsung di S3 -> Amazon Athena | NoSQL -> DynamoDB'
    }
  },
  {
    id: 'cg-19',
    domain: 3,
    task: '3.3',
    source: 'https://aws.amazon.com/lightsail/',
    q: {
      en: 'A small shop wants to launch a simple website with bundled compute, storage, and networking at a predictable monthly price without configuring a VPC manually. Which AWS service fits best?',
      id: 'Sebuah toko kecil ingin meluncurkan situs web sederhana dengan paket komputasi, penyimpanan, dan jaringan berharga bulanan tetap tanpa mengatur VPC secara manual. Layanan AWS mana yang paling cocok?'
    },
    options: [
      { en: 'Amazon EC2', id: 'Amazon EC2' },
      { en: 'Amazon EKS', id: 'Amazon EKS' },
      { en: 'Amazon Lightsail', id: 'Amazon Lightsail' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Lightsail offers easy-to-use virtual private servers with preconfigured blueprints and bundled compute, storage, and data transfer at predictable low monthly pricing without manual VPC setup.',
      id: 'Amazon Lightsail menawarkan server virtual privat yang mudah dipakai dengan blueprint siap pakai serta paket komputasi, penyimpanan, dan transfer data berharga bulanan tetap tanpa konfigurasi VPC manual.'
    },
    wrong: [
      { en: 'Amazon EC2 requires configuring instances, attached storage, security groups, and VPC settings separately with usage-based pricing.', id: 'Amazon EC2 mengharuskan pengaturan instance, storage, security group, dan VPC secara terpisah dengan skema harga sesuai pemakaian.' },
      { en: 'Amazon EKS runs managed Kubernetes clusters for complex container orchestration rather than hosting a simple fixed-price website.', id: 'Amazon EKS menjalankan cluster Kubernetes terkelola untuk orkestrasi container kompleks, bukan situs web sederhana berharga bulanan tetap.' },
      { en: '', id: '' },
      { en: 'AWS Elastic Beanstalk deploys custom application code onto underlying AWS resources billed separately rather than offering a fixed monthly bundled VPS plan.', id: 'AWS Elastic Beanstalk men-deploy kode aplikasi ke resource AWS yang ditagih terpisah, bukan paket VPS bulanan tetap.' }
    ],
    keywords: [
      ['bundled compute, storage, and networking at a predictable monthly price', 'paket komputasi, penyimpanan, dan jaringan berharga bulanan tetap', 'Paket VPS sederhana berharga tetap -> Amazon Lightsail'],
      ['without configuring a VPC manually', 'tanpa mengatur VPC secara manual', 'Setup cepat siap pakai -> Amazon Lightsail']
    ],
    tip: {
      en: 'Simple website + bundled VPS + predictable monthly price -> Amazon Lightsail | Full IaaS control -> Amazon EC2',
      id: 'Situs web sederhana + paket VPS + harga bulanan tetap -> Amazon Lightsail | Kontrol IaaS penuh -> Amazon EC2'
    }
  },
  {
    id: 'cg-20',
    domain: 4,
    task: '4.3',
    source: 'https://aws.amazon.com/prescriptive-guidance/',
    q: {
      en: 'Which AWS resource offers a self-service collection of time-tested strategies, guides, and patterns for cloud migration and modernization?',
      id: 'Sumber daya AWS mana yang menawarkan koleksi mandiri berupa strategi, panduan, dan pola teruji untuk migrasi serta modernisasi cloud?'
    },
    options: [
      { en: 'AWS Knowledge Center', id: 'AWS Knowledge Center' },
      { en: 'AWS re:Post', id: 'AWS re:Post' },
      { en: 'AWS Professional Services', id: 'AWS Professional Services' },
      { en: 'AWS Prescriptive Guidance', id: 'AWS Prescriptive Guidance' }
    ],
    answer: 3,
    why: {
      en: 'AWS Prescriptive Guidance provides a curated, self-service collection of time-tested strategies, guides, and repeatable patterns created by AWS experts and AWS Partners to accelerate cloud migration, modernization, and optimization.',
      id: 'AWS Prescriptive Guidance menyediakan koleksi mandiri berisi strategi, panduan, dan pola teruji yang disusun oleh pakar AWS serta AWS Partner untuk mempercepat migrasi, modernisasi, dan optimasi cloud.'
    },
    wrong: [
      { en: 'AWS Knowledge Center publishes FAQ articles and troubleshooting steps for common support questions rather than full migration and modernization patterns.', id: 'AWS Knowledge Center menerbitkan artikel FAQ dan langkah troubleshooting masalah umum, bukan kumpulan pola migrasi dan modernisasi.' },
      { en: 'AWS re:Post is a community-driven Q&A forum for asking technical questions rather than a curated library of prescriptive migration guides and patterns.', id: 'AWS re:Post adalah forum tanya-jawab komunitas untuk pertanyaan teknis, bukan pustaka panduan dan pola migrasi yang terkurasi.' },
      { en: 'AWS Professional Services is a paid global consulting team that works directly with enterprise customers rather than a self-service library of guides and patterns.', id: 'AWS Professional Services adalah tim konsultan global berbayar untuk pendampingan langsung, bukan pustaka panduan dan pola mandiri.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['self-service collection of time-tested strategies, guides, and patterns', 'koleksi mandiri berupa strategi, panduan, dan pola teruji', 'Pustaka pola teruji AWS -> AWS Prescriptive Guidance'],
      ['cloud migration and modernization', 'migrasi serta modernisasi cloud', 'Akselerasi migrasi & modernisasi -> AWS Prescriptive Guidance']
    ],
    tip: {
      en: 'Curated migration & modernization guides/patterns -> AWS Prescriptive Guidance | Support FAQs -> Knowledge Center | Community Q&A -> re:Post',
      id: 'Panduan & pola migrasi/modernisasi -> AWS Prescriptive Guidance | FAQ dukungan -> Knowledge Center | Forum komunitas -> re:Post'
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
    source: 'https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html',
    q: {
      en: 'A team needs official third-party audit documents for AWS and confirmation that a specific AWS service meets a regulatory standard. Which two resources provide this? (Select TWO.)',
      id: 'Sebuah tim membutuhkan dokumen audit pihak ketiga resmi untuk AWS dan konfirmasi bahwa layanan AWS tertentu memenuhi standar regulasi. Dua sumber mana yang menyediakannya? (Pilih DUA.)'
    },
    options: [
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' },
      { en: 'AWS Services in Scope', id: 'AWS Services in Scope' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' }
    ],
    select: 2,
    answer: [0, 2],
    why: {
      en: 'AWS Artifact provides on-demand downloads of AWS audit and compliance reports (such as SOC and ISO), and the AWS Services in Scope by Compliance Program list confirms whether a specific service is covered.',
      id: 'AWS Artifact menyediakan unduhan laporan audit dan kepatuhan resmi AWS (seperti SOC dan ISO), sedangkan daftar AWS Services in Scope memastikan apakah layanan tertentu tercakup dalam standar tersebut.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Trusted Advisor checks your account against best practices rather than providing AWS audit documents.', id: 'AWS Trusted Advisor memeriksa akunmu terhadap best practice, bukan menyediakan dokumen audit AWS.' },
      { en: '', id: '' },
      { en: 'AWS Config evaluates the settings of your own resources, not whether an AWS service is covered by a standard.', id: 'AWS Config mengevaluasi pengaturan resource milikmu, bukan apakah layanan AWS tercakup dalam suatu standar.' },
      { en: 'Amazon Inspector scans workloads for software vulnerabilities rather than confirming compliance coverage.', id: 'Amazon Inspector memindai beban kerja untuk kerentanan software, bukan memastikan cakupan kepatuhan.' }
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
    source: 'https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html',
    q: {
      en: 'A team running Microsoft file workloads needs native SMB shared files and centralized recovery protection across multiple AWS storage services. Which AWS services meet these requirements? (Select TWO.)',
      id: 'Sebuah tim yang menjalankan beban kerja file Microsoft membutuhkan file bersama SMB bawaan dan perlindungan pemulihan terpusat lintas beberapa layanan penyimpanan AWS. Layanan AWS mana yang memenuhi syarat ini? (Pilih DUA.)'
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
      en: 'Amazon FSx for Windows File Server provides fully managed native Windows SMB file shares, while AWS Backup centralizes and automates recovery and backup policies across supported AWS services.',
      id: 'Amazon FSx for Windows File Server menyediakan file share Windows SMB bawaan yang terkelola penuh, sedangkan AWS Backup memusatkan dan mengotomatiskan kebijakan pemulihan serta backup lintas layanan AWS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon EFS provides shared Linux NFS file storage rather than native Windows SMB shares.', id: 'Amazon EFS adalah file storage NFS untuk Linux, bukan Windows SMB bawaan.' },
      { en: 'EC2 Instance Store is temporary local block storage that loses data when an instance stops or terminates.', id: 'EC2 Instance Store adalah penyimpanan lokal sementara yang hilang saat instance dihentikan.' },
      { en: '', id: '' },
      { en: 'S3 Lifecycle transitions or expires S3 objects rather than centrally governing recovery policies across multiple AWS services.', id: 'S3 Lifecycle memindahkan atau menghapus objek S3, bukan mengelola kebijakan pemulihan terpusat lintas layanan.' }
    ],
    keywords: [
      ['native SMB shared files', 'file bersama SMB bawaan', 'Windows SMB -> Amazon FSx for Windows File Server'],
      ['centralized recovery protection across multiple AWS storage services', 'perlindungan pemulihan terpusat lintas layanan', 'Cadangan terpusat -> AWS Backup']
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
      en: 'A company wants Amazon S3 objects to move to a cheaper archive class after 90 days and be deleted automatically after 365 days. Which two S3 Lifecycle rule types achieve this? (Select TWO.)',
      id: 'Sebuah perusahaan ingin objek Amazon S3 pindah ke kelas arsip lebih murah setelah 90 hari dan terhapus otomatis setelah 365 hari. Dua jenis aturan S3 Lifecycle mana yang mewujudkan hal ini? (Pilih DUA.)'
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
      { en: 'Group spend by the active tag in Cost Explorer', id: 'Kelompokkan biaya berdasarkan tag aktif di Cost Explorer' },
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
  },
  {
    id: 'cq-m13',
    domain: 3,
    task: '3.4',
    select: 2,
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html',
    q: {
      en: 'An ecommerce company needs a managed relational database for structured customer orders and a serverless NoSQL database for millisecond shopping-cart lookups. Which two AWS services meet these requirements? (Select TWO.)',
      id: 'Sebuah perusahaan e-commerce membutuhkan database relasional terkelola untuk pesanan pelanggan yang terstruktur dan database NoSQL serverless untuk pencarian keranjang belanja berlatensi milidetik. Dua layanan AWS mana yang memenuhi kebutuhan ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Amazon RDS', id: 'Amazon RDS' },
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' }
    ],
    answer: [0, 2],
    why: {
      en: 'Amazon RDS provides a fully managed relational SQL database suited for structured transactional orders, while Amazon DynamoDB provides a serverless NoSQL key-value database delivering single-digit millisecond performance at scale.',
      id: 'Amazon RDS menyediakan database relasional SQL terkelola yang cocok untuk transaksi pesanan terstruktur, sedangkan Amazon DynamoDB menyediakan database NoSQL key-value serverless dengan performa milidetik satu digit di segala skala.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon ElastiCache is an in-memory caching layer rather than a durable primary relational database or serverless NoSQL store.', id: 'Amazon ElastiCache adalah lapisan cache dalam memori, bukan database relasional utama atau penyimpanan NoSQL serverless yang persisten.' },
      { en: '', id: '' },
      { en: 'Amazon Neptune is a managed graph database built for highly connected relationship queries rather than relational order tables or key-value carts.', id: 'Amazon Neptune adalah database graf terkelola untuk relasi terhubung, bukan tabel pesanan relasional atau keranjang key-value.' },
      { en: 'Amazon Redshift is a columnar cloud data warehouse designed for analytical SQL queries rather than operational transactions or millisecond cart lookups.', id: 'Amazon Redshift adalah cloud data warehouse untuk analitik SQL, bukan transaksi operasional atau pencarian keranjang belanja milidetik.' }
    ],
    keywords: [
      ['managed relational database for structured customer orders', 'database relasional terkelola untuk pesanan pelanggan', 'SQL transaksional terkelola -> Amazon RDS'],
      ['serverless NoSQL database for millisecond shopping-cart lookups', 'database NoSQL serverless untuk pencarian keranjang belanja berlatensi milidetik', 'Key-value serverless milidetik -> Amazon DynamoDB']
    ],
    tip: {
      en: 'Managed relational SQL -> Amazon RDS | Serverless NoSQL millisecond lookups -> Amazon DynamoDB | Data warehouse -> Redshift',
      id: 'SQL relasional terkelola -> Amazon RDS | NoSQL serverless milidetik -> Amazon DynamoDB | Data warehouse -> Redshift'
    }
  },
  {
    id: 'cq-m14',
    domain: 4,
    task: '4.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html',
    q: {
      en: 'A company wants to reduce its monthly Amazon EC2 bill for a steady production workload and a non-production development environment that sits idle every night. Which two actions lower costs effectively? (Select TWO.)',
      id: 'Sebuah perusahaan ingin menekan tagihan bulanan Amazon EC2 untuk beban produksi yang stabil serta lingkungan pengembangan non-produksi yang menganggur setiap malam. Dua tindakan mana yang efektif menurunkan biaya? (Pilih DUA.)'
    },
    options: [
      { en: 'Purchase Compute Savings Plans for steady baseline usage', id: 'Beli Compute Savings Plans untuk pemakaian dasar yang stabil' },
      { en: 'Move the development instances onto Amazon EC2 Dedicated Hosts', id: 'Pindahkan instance pengembangan ke Amazon EC2 Dedicated Hosts' },
      { en: 'Stop idle non-production EC2 instances outside working hours', id: 'Hentikan instance EC2 non-produksi yang menganggur di luar jam kerja' },
      { en: 'Upgrade steady production instances to larger compute families', id: 'Naikkan instance produksi stabil ke keluarga komputasi lebih besar' },
      { en: 'Create On-Demand Capacity Reservations without a discount plan', id: 'Buat On-Demand Capacity Reservations tanpa paket diskon' }
    ],
    answer: [0, 2],
    why: {
      en: 'Compute Savings Plans lower compute costs for steady, predictable usage through a 1-year or 3-year commitment, while stopping idle non-production Amazon EC2 instances overnight avoids paying for unused compute hours.',
      id: 'Compute Savings Plans menekan biaya komputasi untuk pemakaian stabil lewat komitmen 1 atau 3 tahun, sedangkan menghentikan instance Amazon EC2 non-produksi yang menganggur di malam hari menghindari biaya jam komputasi tak terpakai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon EC2 Dedicated Hosts allocate dedicated physical servers for compliance or BYOL licensing and increase cost compared with shared tenancy.', id: 'Amazon EC2 Dedicated Hosts menyediakan server fisik khusus untuk kepatuhan atau lisensi BYOL dan justru lebih mahal daripada shared tenancy.' },
      { en: '', id: '' },
      { en: 'Upgrading steady instances to larger compute families increases hourly spend rather than reducing it.', id: 'Menaikkan instance stabil ke keluarga komputasi lebih besar justru meningkatkan tarif per jam, bukan menurunkannya.' },
      { en: 'On-Demand Capacity Reservations reserve compute capacity at full On-Demand rates and do not provide billing discounts on their own.', id: 'On-Demand Capacity Reservations mencadangkan kapasitas dengan tarif On-Demand penuh tanpa memberi diskon tagihan sendiri.' }
    ],
    keywords: [
      ['steady production workload', 'beban produksi yang stabil', 'Pemakaian stabil -> Compute Savings Plans'],
      ['non-production development environment that sits idle every night', 'lingkungan pengembangan non-produksi yang menganggur setiap malam', 'Matikan saat tidak dipakai -> Stop idle instances']
    ],
    tip: {
      en: 'Steady predictable compute -> Savings Plans / RIs | Idle dev/test overnight -> Stop instances outside working hours',
      id: 'Beban komputasi stabil -> Savings Plans / RI | Dev/test menganggur malam hari -> Hentikan instance di luar jam kerja'
    }
  }
];
if (window.TRACK_CLF) {
  window.TRACK_CLF.questions = window.CLF_QUESTIONS;
}
