/* Data materi AWS Certified Cloud Practitioner (CLF-C02)
   Selaras dengan exam-topics-clf-c02.md (4 domain, task 1.1–4.3, dan kamus layanan). */
window.TRACK_CLF = {
  code: 'CLF-C02',
  name: 'AWS Certified Cloud Practitioner',
  note: 'Peta 4 domain fondasi AWS Cloud: konsep cloud, keamanan, layanan inti, serta tagihan dan dukungan.',
  hero: {
    title: 'Empat domain, satu alur cloud',
    lead: 'Pahami dulu kenapa bisnis pindah ke AWS Cloud, kuasai cara mengamankannya, kenali layanan inti untuk membangun sistem, lalu kelola biaya dan dukungannya. Klik domain mana saja untuk lompat ke penjelasannya.',
    loop: '<b>↺ Alurnya berputar:</b> rekomendasi biaya, audit, dan pemantauan di Domain 4 (Trusted Advisor, Cost Explorer, Health Dashboard) kembali memperbaiki arsitektur <b>Well-Architected &amp; rightsizing</b> di Domain 1.'
  },
  domains: [
    {
      id: 'clf-d1',
      n: 1,
      name: 'Cloud Concepts',
      idn: 'Konsep Cloud',
      weight: '24%',
      one: 'Kenapa pakai AWS Cloud: nilai bisnis, 6 pilar Well-Architected, migrasi (CAF & 7 Rs), dan ekonomi cloud.',
      to: 'Setelah tahu arah dan arsitekturnya, pastikan cloud-nya aman di Domain 2.',
      intro: 'Ini pondasi cara berpikir di AWS. Kamu belajar manfaat pindah dari data center fisik ke cloud, prinsip desain arsitektur yang sehat, rencana migrasi organisasi, dan hitung-hitungan biaya cloud.',
      from: 'Titik awal. Tidak butuh domain lain.',
      next: '<b>Domain 2:</b> setiap sistem yang dipindahkan ke cloud harus mengikuti model tanggung jawab bersama dan kontrol keamanan.',
      flows: [
        {
          t: 'Alur perjalanan bisnis menuju AWS Cloud',
          s: [
            ['Manfaat Cloud', 'agility, elasticity, jangkauan global'],
            ['Well-Architected', 'desain sehat berdasar 6 pilar'],
            ['AWS CAF', 'siapkan bisnis, orang, tata kelola, teknis'],
            ['Migrasi (7 Rs)', 'pilih strategi tiap aplikasi & DB'],
            ['Cloud Economics', 'ubah CapEx jadi OpEx & rightsizing']
          ],
          lp: '<b>↺ Optimasi berkelanjutan:</b> setelah migrasi, ukur penggunaan nyata lalu lakukan rightsizing dan otomatisasi.'
        },
        {
          t: 'Strategi migrasi 7 Rs (dari paling ringan sampai modernisasi penuh)',
          s: [
            ['Retire / Retain', 'matikan yang tak perlu / tahan dulu di on-prem'],
            ['Relocate / Rehost', 'pindah cepat (lift-and-shift / VMware)'],
            ['Replatform', 'optimasi ringan (mis. DB ke RDS)'],
            ['Repurchase', 'ganti ke produk SaaS'],
            ['Refactor', 'bangun ulang cloud-native (serverless)']
          ],
          lp: 'Makin ke kanan, usaha awal makin besar tetapi manfaat <b>cloud-native</b> (skala & efisiensi jangka panjang) makin tinggi.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Manfaat AWS Cloud',
          d: 'Kenapa perusahaan memilih AWS dibandingkan membangun data center sendiri.',
          p: [
            '<b>6 keuntungan utama cloud</b>: ubah biaya tetap jadi variabel (pay-as-you-go), <b>economies of scale</b> (harga lebih murah karena skala raksasa AWS), berhenti menebak kapasitas, tingkatkan <b>speed &amp; agility</b>, berhenti mengurus data center fisik, dan <b>go global in minutes</b>.',
            '<b>Infrastruktur global</b> memungkinkan deploy aplikasi dekat dengan pengguna di berbagai negara dalam hitungan menit tanpa bangun gedung server sendiri.',
            '<b>High availability</b> = sistem tetap jalan meski sebagian komponen gagal (mis. multi-AZ). <b>Fault tolerance</b> = tahan kegagalan tanpa downtime berarti.',
            '<b>Elasticity</b> = kapasitas otomatis membesar saat traffic naik dan mengecil lagi saat sepi (hemat biaya). <b>Scalability</b> = kemampuan sistem menangani pertumbuhan beban.',
            '<b>Agility</b> = tim bisa bereksperimen cepat, nyalakan resource dalam menit (bukan berminggu-minggu beli server), dan matikan lagi kalau tidak jadi dipakai.'
          ],
          k: [
            ['go global in minutes', 'deploy cepat lintas negara'],
            ['elasticity', 'skala naik-turun otomatis'],
            ['high availability', 'tetap aktif walau ada gangguan'],
            ['agility', 'cepat inovasi & eksperimen'],
            ['stop guessing capacity', 'tidak perlu tebak kapasitas awal'],
            ['pay-as-you-go', 'bayar sesuai pemakaian'],
            ['undifferentiated heavy lifting', 'urus server fisik diserahkan ke AWS']
          ],
          s: ['AWS Global Infrastructure', 'Amazon EC2 Auto Scaling', 'Amazon CloudFront', 'AWS Organizations']
        },
        {
          c: '1.2',
          t: 'Prinsip desain & AWS Well-Architected Framework',
          d: 'Enam pilar resmi AWS untuk merancang sistem cloud yang rapi, aman, dan efisien.',
          p: [
            '<b>1. Operational Excellence</b>: jalankan & pantau sistem, otomatisasi operasi sebagai kode, perubahan kecil & reversible, belajar dari kegagalan.',
            '<b>2. Security</b>: lindungi data & sistem dengan identitas kuat (least privilege), enkripsi at rest & in transit, deteksi ancaman, dan traceability.',
            '<b>3. Reliability</b>: sistem pulih otomatis dari gangguan, uji pemulihan (recovery), skala horizontal, hilangkan single point of failure.',
            '<b>4. Performance Efficiency</b>: pilih tipe compute/storage/DB yang tepat, pakai teknologi serverless/managed, dan deploy dekat pengguna.',
            '<b>5. Cost Optimization</b>: bayar sesuai kebutuhan, ukur efisiensi biaya, hentikan resource menganggur, manfaatkan managed services & model harga tepat.',
            '<b>6. Sustainability</b>: kurangi dampak lingkungan & konsumsi energi dengan memilih arsitektur efisien, rightsizing, dan managed services.',
            '<b>AWS Well-Architected Tool</b> membantu meninjau beban kerja secara gratis terhadap 6 pilar dan memberi daftar perbaikan.'
          ],
          k: [
            ['automate operations / small changes', '→ Operational Excellence'],
            ['protect data / least privilege', '→ Security'],
            ['recover from failure / multi-AZ', '→ Reliability'],
            ['right compute type / serverless', '→ Performance Efficiency'],
            ['avoid unneeded costs / pay for use', '→ Cost Optimization'],
            ['reduce energy / carbon footprint', '→ Sustainability'],
            ['review workloads against best practices', '→ Well-Architected Tool']
          ],
          s: ['AWS Well-Architected Tool', 'AWS Trusted Advisor', 'AWS CloudFormation']
        },
        {
          c: '1.3',
          t: 'Strategi migrasi & AWS Cloud Adoption Framework (CAF)',
          d: 'Cara organisasi merencanakan transisi ke cloud dan memilih strategi migrasi tiap aplikasi.',
          p: [
            '<b>AWS CAF</b> memandu transformasi cloud lewat <b>6 perspektif</b>: 3 fokus bisnis (<b>Business, People, Governance</b>) dan 3 fokus teknis (<b>Platform, Security, Operations</b>).',
            'Manfaat bisnis utama AWS CAF: <b>reduced business risk</b>, <b>improved ESG performance</b> (environmental, social, governance), <b>increased revenue</b>, dan <b>increased operational efficiency</b>.',
            '<b>7 Rs strategi migrasi</b>: <b>Retire</b> (matikan aplikasi tak terpakai) · <b>Retain</b> (biarkan dulu di on-prem) · <b>Rehost</b> (lift-and-shift tanpa ubah kode) · <b>Relocate</b> (pindah level hypervisor, mis. VMware) · <b>Replatform</b> (optimasi ringan seperti pindah ke RDS) · <b>Repurchase</b> (pindah ke SaaS) · <b>Refactor / Re-architect</b> (desain ulang jadi cloud-native).',
            'Alat migrasi: <b>Application Discovery Service</b> (inventaris server on-prem), <b>Migration Evaluator</b> (buat business case & estimasi TCO), <b>Migration Hub</b> (pantau progres migrasi di satu tempat), <b>Application Migration Service (MGN)</b> (rehost otomatis).',
            'Migrasi data & DB: <b>AWS DMS</b> (replikasi database dengan downtime minimal), <b>AWS SCT</b> (konversi skema antar engine DB berbeda), dan <b>AWS Snow Family</b> (perangkat fisik untuk transfer data besar secara offline).'
          ],
          k: [
            ['Business, People, Governance', 'perspektif bisnis AWS CAF'],
            ['Platform, Security, Operations', 'perspektif teknis AWS CAF'],
            ['reduced business risk / ESG', 'manfaat bisnis AWS CAF'],
            ['lift-and-shift', '→ Rehost'],
            ['move to SaaS', '→ Repurchase'],
            ['lift, tinker, and shift', '→ Replatform'],
            ['re-architect / cloud-native', '→ Refactor'],
            ['database replication / minimal downtime', '→ AWS DMS'],
            ['offline petabyte data transfer', '→ AWS Snow Family']
          ],
          s: ['AWS CAF', 'AWS Migration Hub', 'AWS Application Discovery Service', 'AWS Application Migration Service', 'Migration Evaluator', 'AWS DMS', 'AWS SCT', 'AWS Snow Family', 'AWS Prescriptive Guidance']
        },
        {
          c: '1.4',
          t: 'Konsep Cloud Economics',
          d: 'Memahami struktur biaya cloud dibanding on-premises dan cara menjaga pengeluaran tetap hemat.',
          p: [
            '<b>Fixed costs (CapEx) vs Variable costs (OpEx)</b>: di on-premises kamu keluar modal besar di depan beli server; di AWS biaya berubah sesuai pemakaian aktual.',
            '<b>Biaya tersembunyi on-premises</b>: bukan cuma harga server, tapi juga listrik, pendingin (cooling), sewa ruang data center, keamanan fisik, maintenance hardware, dan kapasitas cadangan yang menganggur.',
            '<b>Strategi lisensi</b>: <b>BYOL (Bring Your Own License)</b> memakai lisensi software yang sudah kamu miliki (mis. di EC2 Dedicated Hosts, dipantau dengan <b>AWS License Manager</b>) vs <b>License Included</b> (lisensi sudah masuk tarif per jam AWS).',
            '<b>Rightsizing</b> = mencocokkan ukuran & tipe instance dengan pemakaian nyata supaya tidak bayar kapasitas berlebih (dibantu <b>AWS Compute Optimizer</b> & <b>Trusted Advisor</b>).',
            '<b>Otomatisasi</b> (CloudFormation, Auto Scaling, Systems Manager) mengurangi kerja manual, menekan human error, dan mempercepat deployment.',
            '<b>Economies of scale</b>: karena jutaan pelanggan berbagi infrastruktur AWS, biaya per unit makin rendah dan AWS sering meneruskan penghematan itu dalam bentuk penurunan harga.'
          ],
          k: [
            ['CapEx to OpEx', 'biaya tetap → biaya variabel'],
            ['economies of scale', 'skala besar menekan harga'],
            ['rightsizing', 'sesuaikan ukuran dengan beban nyata'],
            ['BYOL', 'pakai lisensi sendiri → Dedicated Hosts / License Manager'],
            ['license included', 'lisensi sudah termasuk tarif AWS'],
            ['on-premises hidden costs', 'listrik, pendingin, ruang, maintenance'],
            ['automation benefits', 'kurangi error & kerja manual'],
            ['Free Tier', 'Always Free, 12 Months Free, Short-Term Trials']
          ],
          s: ['AWS Pricing Calculator', 'AWS Compute Optimizer', 'AWS License Manager', 'Migration Evaluator', 'AWS Trusted Advisor']
        }
      ]
    },
    {
      id: 'clf-d2',
      n: 2,
      name: 'Security and Compliance',
      idn: 'Keamanan & Kepatuhan',
      weight: '30%',
      one: 'Model tanggung jawab bersama, kontrol akses IAM, enkripsi, proteksi jaringan, dan audit kepatuhan.',
      to: 'Dengan pondasi keamanan siap, pilih layanan teknologi yang tepat di Domain 3.',
      intro: 'Materi Domain 2 sedang ditambahkan.',
      from: '<b>Domain 1:</b> konsep cloud & Well-Architected menjadi dasar keamanan di AWS.',
      next: '<b>Domain 3:</b> layanan compute, database, jaringan, dan storage berjalan di atas pondasi keamanan ini.',
      flows: [],
      tasks: []
    },
    {
      id: 'clf-d3',
      n: 3,
      name: 'Cloud Technology and Services',
      idn: 'Teknologi & Layanan Cloud',
      weight: '34%',
      one: 'Infrastruktur global dan layanan inti AWS: compute, database, jaringan, storage, AI/ML, analitik, dan integrasi.',
      to: 'Setelah tahu layanan mana yang dipakai, hitung biaya dan pilih paket dukungan di Domain 4.',
      intro: 'Materi Domain 3 sedang ditambahkan.',
      from: '<b>Domain 2:</b> setiap layanan dikonfigurasi dengan IAM, enkripsi, dan kontrol jaringan.',
      next: '<b>Domain 4:</b> pemilihan layanan menentukan model harga, biaya transfer data, dan kebutuhan support.',
      flows: [],
      tasks: []
    },
    {
      id: 'clf-d4',
      n: 4,
      name: 'Billing, Pricing, and Support',
      idn: 'Tagihan, Harga & Dukungan',
      weight: '12%',
      one: 'Model harga compute & storage, alat anggaran dan tagihan, paket AWS Support, serta jaringan partner.',
      to: 'Hasil evaluasi biaya & kesehatan akun kembali menyempurnakan arsitektur di Domain 1.',
      intro: 'Materi Domain 4 sedang ditambahkan.',
      from: '<b>Domain 3:</b> arsitektur layanan yang dipilih memengaruhi biaya dan kebutuhan bantuan teknis.',
      next: '<b>Kembali ke Domain 1:</b> temuan biaya dan optimasi memicu rightsizing dan review Well-Architected.',
      flows: [],
      tasks: []
    }
  ],
  services: [],
  questions: []
};
