/* AWS Certified Solutions Architect - Associate (SAA-C03) - Original Bilingual Practice Question Bank */
window.SAA_QUESTIONS = [
  // ===================== DOMAIN 1: Design Secure Architectures (40 questions) =====================
  {
    id: 'saa-d1-01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html',
    q: {
      en: 'An IAM user in the bucket owner\'s account has a group policy allowing s3:* on the bucket and its objects. The bucket policy explicitly denies s3:DeleteObject to everyone except a security role. No other restrictions apply. Which operations can the user perform directly?',
      id: 'IAM user di akun pemilik bucket punya group policy yang mengizinkan s3:* pada bucket dan objeknya. Bucket policy secara eksplisit menolak s3:DeleteObject untuk semua kecuali satu role keamanan. Tidak ada batasan lain. Operasi mana yang bisa dilakukan langsung oleh user?'
    },
    options: [
      { en: 'Delete objects but not read them', id: 'Hanya menghapus objek' },
      { en: 'Read and delete objects', id: 'Membaca dan menghapus objek' },
      { en: 'Read objects only', id: 'Hanya membaca objek' },
      { en: 'Neither read nor delete objects', id: 'Tidak bisa membaca ataupun menghapus objek' }
    ],
    answer: 2,
    why: {
      en: 'The group grants both actions. The bucket\'s explicit deny overrides the grant for deletion alone.',
      id: 'Grup mengizinkan keduanya. Deny eksplisit di bucket mengalahkan izin hapus saja.'
    },
    wrong: [
      { en: 'Deletion is the restricted action.', id: 'Justru penghapusan yang dibatasi.' },
      { en: 'The user is outside the exception.', id: 'User tidak termasuk pengecualian.' },
      { en: '', id: '' },
      { en: 'The read grant still applies.', id: 'Izin baca masih berlaku.' }
    ],
    keywords: [
      ['allowing s3:*', 'mengizinkan s3:*', 'Izin awal luas'],
      ['explicitly denies', 'secara eksplisit menolak', 'Cek aksi yang ditolak']
    ],
    tip: {
      en: 'Check which action the deny covers.',
      id: 'Cek aksi yang terkena deny.'
    }
  },
  {
    id: 'saa-d1-02',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html',
    q: {
      en: 'An organization attaches an SCP to its root that denies ec2:RunInstances outside eu-central-1. Administrators in the management account and a member account use regular IAM roles with full EC2 permissions. Which administrators can still launch instances in us-east-1?',
      id: 'Organisasi memasang SCP di root organisasi yang menolak ec2:RunInstances di luar eu-central-1. Admin di akun manajemen dan satu akun anggota memakai IAM role biasa dengan izin EC2 penuh. Admin mana yang masih bisa meluncurkan instance di us-east-1?'
    },
    options: [
      { en: 'Only management account administrators', id: 'Hanya admin akun manajemen' },
      { en: 'Administrators in both accounts', id: 'Admin di kedua akun' },
      { en: 'Only the member account administrators', id: 'Hanya admin akun anggota' },
      { en: 'Administrators in neither account', id: 'Admin kedua akun sama-sama tidak bisa' }
    ],
    answer: 0,
    why: {
      en: 'An SCP at the root limits regular roles in member accounts. It leaves the management account outside its scope.',
      id: 'SCP di root membatasi role biasa di akun anggota. Akun manajemen berada di luar cakupannya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'The member role is subject to the deny.', id: 'Role anggota terkena deny.' },
      { en: 'The exception applies to the management account.', id: 'Pengecualiannya untuk akun manajemen.' },
      { en: 'The management role keeps its EC2 permissions.', id: 'Role manajemen tetap punya izin EC2.' }
    ],
    keywords: [
      ['management account', 'akun manajemen', 'Di luar SCP'],
      ['member account', 'akun anggota', 'Terkena SCP']
    ],
    tip: {
      en: 'Identify the account that owns each role.',
      id: 'Cek akun pemilik tiap role.'
    }
  },
  {
    id: 'saa-d1-03',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html',
    q: {
      en: 'A SaaS security vendor needs read-only access to audit Amazon S3 bucket configurations in a company AWS account. The company must grant temporary, least-privilege cross-account access while preventing the confused deputy problem. Which approach should a solutions architect recommend?',
      id: 'Sebuah vendor keamanan SaaS memerlukan akses read-only untuk mengaudit konfigurasi bucket Amazon S3 di akun AWS perusahaan. Perusahaan harus memberikan akses lintas akun sementara dengan prinsip least-privilege sekaligus mencegah masalah confused deputy. Pendekatan mana yang harus direkomendasikan?'
    },
    options: [
      { en: 'Give the vendor an IAM user with an S3 audit policy.', id: 'Beri vendor IAM user dengan policy audit S3.' },
      { en: 'Trust the vendor role and restrict sessions by source IP.', id: 'Percayai role vendor dan batasi sesi berdasarkan IP asal.' },
      { en: 'Trust the vendor account and limit the role session duration.', id: 'Percayai akun vendor dan batasi durasi sesi role.' },
      { en: 'Require a vendor-assigned external ID on the audit role.', id: 'Wajibkan external ID dari vendor pada role audit.' }
    ],
    answer: 3,
    why: {
      en: 'The vendor assumes a read-only role with STS. Its trust policy checks a unique external ID that the vendor assigns per customer.',
      id: 'Vendor memakai STS untuk mengambil role baca saja. Trust policy memeriksa external ID unik yang vendor tetapkan per pelanggan.'
    },
    wrong: [
      { en: 'A user\'s access keys are long-lived.', id: 'Access key user berumur panjang.' },
      { en: 'Different customers can share the same vendor IP.', id: 'Beberapa pelanggan bisa memakai IP vendor yang sama.' },
      { en: 'A short session still permits a request for the wrong customer.', id: 'Sesi singkat masih bisa dipakai untuk pelanggan yang salah.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['temporary', 'sementara', 'Gunakan STS'],
      ['confused deputy', 'confused deputy', 'Bedakan pelanggan vendor']
    ],
    tip: {
      en: 'A shared vendor needs a distinct ID per customer.',
      id: 'Vendor bersama perlu ID berbeda per pelanggan.'
    }
  },
  {
    id: 'saa-d1-04',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/singlesignon/latest/userguide/gs-okta.html',
    q: {
      en: 'An enterprise has 40 AWS accounts managed in AWS Organizations and uses Okta as its corporate identity provider. The company wants engineers to sign in once with their corporate credentials and access assigned AWS accounts based on job function with the LEAST operational overhead. What should a solutions architect configure?',
      id: 'Sebuah perusahaan memiliki 40 akun AWS yang dikelola di AWS Organizations dan memakai Okta sebagai identity provider korporat. Perusahaan ingin para engineer login sekali dengan kredensial kantor lalu mengakses akun AWS sesuai peran kerjanya dengan beban operasional PALING kecil. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Federate Okta to a central IAM role and maintain role trusts in every account.', id: 'Hubungkan Okta ke IAM role pusat dan kelola trust role di setiap akun.' },
      { en: 'Connect Okta to IAM Identity Center and assign permission sets to groups.', id: 'Hubungkan Okta ke IAM Identity Center dan berikan permission set ke grup.' },
      { en: 'Set up an individual SAML 2.0 identity provider manually inside each of the 40 AWS accounts.', id: 'Siapkan SAML 2.0 identity provider secara manual di masing-masing dari 40 akun AWS.' },
      { en: 'Configure Amazon Cognito User Pools in each account and link them to Okta via OIDC.', id: 'Konfigurasikan Amazon Cognito User Pools di setiap akun lalu hubungkan ke Okta lewat OIDC.' }
    ],
    answer: 1,
    why: {
      en: 'One federation setup lets groups use permission sets across organization accounts.',
      id: 'Satu konfigurasi federasi memungkinkan grup memakai permission set di banyak akun organisasi.'
    },
    wrong: [
      { en: 'Role chaining adds per-account trust management.', id: 'Rangkaian role perlu pengelolaan trust per akun.' },
      { en: '', id: '' },
      { en: 'Managing separate IAM SAML providers in 40 accounts creates unnecessary operational overhead compared to IAM Identity Center.', id: 'Mengelola SAML provider manual di 40 akun jauh lebih merepotkan dibanding IAM Identity Center.' },
      { en: 'Amazon Cognito is designed for external web and mobile application end-users, not workforce AWS console SSO.', id: 'Amazon Cognito dirancang untuk pengguna akhir aplikasi web/mobile, bukan SSO karyawan ke konsol AWS.' }
    ],
    keywords: [
      ['40 AWS accounts', '40 akun AWS', 'Kelola akses terpusat'],
      ['Okta', 'Okta', 'Pakai IdP yang ada']
    ],
    tip: {
      en: 'Many accounts with one workforce directory point to Identity Center.',
      id: 'Banyak akun dengan satu direktori karyawan mengarah ke Identity Center.'
    }
  },
  {
    id: 'saa-d1-05',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html',
    q: {
      en: 'A company keeps all employee records in Microsoft Active Directory on premises. It needs an AWS directory gateway that forwards authentication requests to the existing domain controllers without caching directory information in the cloud. Which solution meets this requirement?',
      id: 'Perusahaan menyimpan semua data karyawan di Microsoft Active Directory lokal. Perusahaan butuh gateway direktori AWS yang meneruskan permintaan autentikasi ke domain controller yang ada tanpa menyimpan cache data direktori di cloud. Solusi mana yang sesuai?'
    },
    options: [
      { en: 'IAM Identity Center directory', id: 'Direktori IAM Identity Center' },
      { en: 'AWS Managed Microsoft AD', id: 'AWS Managed Microsoft AD' },
      { en: 'Self-managed AD replicas on EC2', id: 'Replika AD yang dikelola sendiri di EC2' },
      { en: 'AD Connector', id: 'AD Connector' }
    ],
    answer: 3,
    why: {
      en: 'AD Connector forwards requests to the on-premises directory without caching its contents.',
      id: 'AD Connector meneruskan permintaan ke direktori lokal tanpa menyimpan cache isinya.'
    },
    wrong: [
      { en: 'This stores workforce identities instead of forwarding AD requests.', id: 'Direktori ini menyimpan identitas karyawan dan tidak meneruskan permintaan AD.' },
      { en: 'AWS Managed Microsoft AD runs a full Active Directory domain inside AWS, which stores directory objects in AWS unless only used via trust—and adds cost when a simple proxy is required.', id: 'AWS Managed Microsoft AD menjalankan domain AD penuh di AWS dan lebih berat dibanding proxy sederhana bila semua data wajib tetap di on-premises.' },
      { en: 'Replicas store directory data on EC2.', id: 'Replika menyimpan data direktori di EC2.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['forwards', 'meneruskan', 'Perlu perantara'],
      ['without caching', 'tanpa menyimpan cache', 'Hindari replika']
    ],
    tip: {
      en: 'Look for the directory gateway when the records stay on premises.',
      id: 'Cari gateway direktori kalau datanya harus tetap lokal.'
    }
  },
  {
    id: 'saa-d1-06',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html',
    q: {
      en: 'A company is migrating .NET applications and Amazon RDS for SQL Server databases to AWS. The applications require Kerberos Windows Authentication, seamless domain-join for EC2 instances, and a two-way forest trust with the existing on-premises Active Directory. Which directory solution should the solutions architect choose?',
      id: 'Sebuah perusahaan memigrasikan aplikasi .NET dan database Amazon RDS for SQL Server ke AWS. Aplikasi membutuhkan Windows Authentication berbasis Kerberos, domain-join mulus untuk instance EC2, dan two-way forest trust dengan Active Directory on-premises yang ada. Solusi direktori mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Managed Microsoft AD with a two-way trust', id: 'AWS Managed Microsoft AD dengan trust dua arah' },
      { en: 'AD Connector linked to the existing forest', id: 'AD Connector ke forest yang ada' },
      { en: 'AWS Managed Microsoft AD with a one-way trust', id: 'AWS Managed Microsoft AD dengan trust satu arah' },
      { en: 'Additional EC2 domain controllers in the existing forest', id: 'Domain controller EC2 tambahan di forest yang ada' }
    ],
    answer: 0,
    why: {
      en: 'Managed Microsoft AD provides a separate Windows forest that can establish trusts in both directions.',
      id: 'Managed Microsoft AD menyediakan forest Windows terpisah yang mendukung trust dua arah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A connector forwards requests into an existing directory.', id: 'Connector meneruskan permintaan ke direktori yang ada.' },
      { en: 'Only one direction would be trusted.', id: 'Hanya satu arah yang dipercaya.' },
      { en: 'Extending the same forest creates no second forest.', id: 'Memperluas forest lama tidak membuat forest kedua.' }
    ],
    keywords: [
      ['Kerberos', 'Kerberos', 'Butuh AD'],
      ['two-way forest trust', 'two-way forest trust', 'Dua forest saling percaya']
    ],
    tip: {
      en: 'Check both the number of forests and the direction of trust.',
      id: 'Cek jumlah forest dan arah trust.'
    }
  },
  {
    id: 'saa-d1-07',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html',
    q: {
      en: 'A startup has a standalone production account. Its engineers already use federated roles. A review finds that the root user has a password and an unused access key. Which actions should the team take to secure both console and programmatic access?',
      id: 'Startup punya akun produksi mandiri. Engineer sudah memakai role federasi. Audit menemukan root user punya password dan access key yang tidak dipakai. Langkah mana yang mengamankan akses konsol sekaligus program?'
    },
    options: [
      { en: 'Rotate the root password and rotate the access key.', id: 'Rotasi password root dan access key.' },
      { en: 'Enable root MFA and delete the access key.', id: 'Aktifkan MFA root dan hapus key yang tidak dipakai.' },
      { en: 'Enable root MFA and store the key in Secrets Manager.', id: 'Aktifkan MFA root dan simpan key di Secrets Manager.' },
      { en: 'Delete the key and increase the IAM password length requirement.', id: 'Hapus key dan naikkan syarat panjang password IAM.' }
    ],
    answer: 1,
    why: {
      en: 'MFA protects root sign-in. Removing the key eliminates a separate long-lived path to root access.',
      id: 'MFA melindungi login root. Menghapus key menutup jalur akses root jangka panjang.'
    },
    wrong: [
      { en: 'Rotation leaves a live key and no second factor.', id: 'Rotasi menyisakan key aktif tanpa faktor kedua.' },
      { en: '', id: '' },
      { en: 'Storing an unnecessary key keeps it usable.', id: 'Key yang disimpan masih bisa dipakai.' },
      { en: 'The IAM user password policy does not secure root sign-in.', id: 'Policy password IAM user tidak melindungi login root.' }
    ],
    keywords: [
      ['standalone', 'mandiri', 'Amankan root lokal'],
      ['unused access key', 'access key yang tidak dipakai', 'Hapus akses permanen']
    ],
    tip: {
      en: 'Separate console login from access key use.',
      id: 'Bedakan login konsol dan pemakaian access key.'
    }
  },
  {
    id: 'saa-d1-08',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html',
    q: {
      en: 'An application in Account A needs to read objects from an Amazon S3 bucket in Account B while retaining its existing IAM permissions to write results to a DynamoDB table in Account A using a single set of role credentials. Which cross-account access mechanism satisfies this with the LEAST complexity?',
      id: 'Sebuah aplikasi di Akun A perlu membaca objek dari bucket Amazon S3 di Akun B sambil tetap mempertahankan izin IAM miliknya untuk menulis hasil ke tabel DynamoDB di Akun A dengan satu set kredensial role. Mekanisme akses lintas akun mana yang memenuhi ini dengan kompleksitas PALING rendah?'
    },
    options: [
      { en: 'Switch to a role in B for reads and back to A for writes.', id: 'Beralih ke role di B untuk membaca dan kembali ke A untuk menulis.' },
      { en: 'Grant the role s3:GetObject only in its identity policy in A.', id: 'Izinkan s3:GetObject hanya di identity policy role di A.' },
      { en: 'Allow reads in both the role policy in A and bucket policy in B.', id: 'Izinkan baca di policy role di A dan policy bucket di B.' },
      { en: 'Grant the role s3:GetObject only in the bucket policy in B.', id: 'Izinkan s3:GetObject hanya di bucket policy di B.' }
    ],
    answer: 2,
    why: {
      en: 'Direct cross-account reads require permission on both sides. The application keeps its original role for DynamoDB.',
      id: 'Akses baca langsung lintas akun butuh izin dari kedua sisi. Aplikasi tetap memakai role awal untuk DynamoDB.'
    },
    wrong: [
      { en: 'Switching roles uses different credentials.', id: 'Berganti role memakai kredensial berbeda.' },
      { en: 'The bucket owner has not granted access.', id: 'Pemilik bucket belum memberi akses.' },
      { en: '', id: '' },
      { en: 'The caller\'s account must authorize the read too.', id: 'Akun pemanggil juga harus mengizinkan baca.' }
    ],
    keywords: [
      ['Account B', 'Akun B', 'Pemilik bucket'],
      ['single set', 'satu set', 'Tanpa ganti role']
    ],
    tip: {
      en: 'One set of credentials can rely on two policies.',
      id: 'Satu set kredensial bisa memakai dua policy.'
    }
  },
  {
    id: 'saa-d1-09',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html',
    q: {
      en: 'A fast-growing financial company expects to onboard 30 new product teams over the next year, each needing its own isolated AWS accounts for dev, staging, and production with pre-configured centralized logging, security guardrails, and standardized account provisioning. Which AWS service provides this multi-account landing zone with the LEAST effort?',
      id: 'Sebuah perusahaan keuangan yang berkembang pesat akan menambah 30 tim produk baru dalam setahun ke depan, masing-masing butuh akun AWS terpisah untuk dev, staging, dan produksi dengan logging terpusat, guardrail keamanan, dan provisioning akun terstandar. Layanan AWS mana yang menyediakan multi-account landing zone ini dengan usaha PALING sedikit?'
    },
    options: [
      { en: 'AWS Control Tower', id: 'AWS Control Tower' },
      { en: 'AWS Organizations', id: 'AWS Organizations' },
      { en: 'AWS CloudFormation StackSets', id: 'AWS CloudFormation StackSets' },
      { en: 'AWS Service Catalog', id: 'AWS Service Catalog' }
    ],
    answer: 0,
    why: {
      en: 'Control Tower sets up a governed landing zone with centralized logs and Account Factory for repeatable provisioning.',
      id: 'Control Tower menyiapkan landing zone dengan aturan terpusat, log bersama, dan Account Factory untuk membuat akun secara konsisten.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Organizations structures accounts but does not set up the complete logging baseline alone.', id: 'Organizations menata akun tapi tidak menyiapkan seluruh logging dasar sendiri.' },
      { en: 'StackSets deploys resources across accounts that already exist.', id: 'StackSets memasang resource di akun yang sudah ada.' },
      { en: 'A product portfolio alone lacks landing zone governance.', id: 'Portofolio produk saja belum mengatur landing zone.' }
    ],
    keywords: [
      ['centralized logging', 'logging terpusat', 'Log lintas akun'],
      ['landing zone', 'landing zone', 'Control Tower']
    ],
    tip: {
      en: 'Look for provisioning and governance together.',
      id: 'Cari provisioning sekaligus tata kelola.'
    }
  },
  {
    id: 'saa-d1-10',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html',
    q: {
      en: 'An application running on Amazon EC2 instances currently reads AWS access keys from a local configuration file to put objects into an Amazon S3 bucket. During a security review, auditors flag the static credentials as a high-severity finding. What is the MOST secure way to fix this?',
      id: 'Sebuah aplikasi yang berjalan di instance Amazon EC2 saat ini membaca AWS access keys dari file konfigurasi lokal untuk mengunggah objek ke bucket Amazon S3. Saat audit keamanan, auditor menandai kredensial statis tersebut sebagai temuan berisiko tinggi. Cara PALING aman untuk memperbaikinya adalah?'
    },
    options: [
      { en: 'Rotate the IAM keys automatically with Secrets Manager.', id: 'Rotasi key IAM otomatis lewat Secrets Manager.' },
      { en: 'Encrypt the configuration file with a customer managed KMS key.', id: 'Enkripsi file konfigurasi dengan KMS key kelolaan pelanggan.' },
      { en: 'Move the keys to Parameter Store as SecureString values.', id: 'Pindahkan key ke Parameter Store sebagai SecureString.' },
      { en: 'Replace the keys with an EC2 role scoped to S3 uploads.', id: 'Ganti key dengan role EC2 khusus unggah S3.' }
    ],
    answer: 3,
    why: {
      en: 'An instance profile supplies temporary role credentials. Grant only the required PutObject access and revoke the static keys.',
      id: 'Instance profile menyediakan kredensial role sementara. Beri izin PutObject seperlunya dan cabut key statis.'
    },
    wrong: [
      { en: 'Rotation keeps the dependency on IAM keys.', id: 'Rotasi masih bergantung pada key IAM.' },
      { en: 'File encryption still leaves a reusable key.', id: 'Enkripsi file masih menyisakan key yang bisa dipakai ulang.' },
      { en: 'SecureString protects stored keys but leaves them long-lived.', id: 'SecureString melindungi key yang disimpan tapi masa berlakunya tetap panjang.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['EC2 instances', 'instance Amazon EC2', 'Instance profile'],
      ['static credentials', 'kredensial statis', 'Cabut key lama']
    ],
    tip: {
      en: 'Give the instance a role for its uploads.',
      id: 'Beri instance role untuk mengunggah.'
    }
  },
  {
    id: 'saa-d1-11',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html',
    q: {
      en: 'A platform team wants to allow developers to create their own IAM roles for new Lambda functions in a shared development account, without allowing developers to escalate their own privileges to AdministratorAccess. Which IAM feature enforces this upper limit on developer-created roles?',
      id: 'Sebuah tim platform ingin mengizinkan developer membuat IAM role sendiri untuk fungsi Lambda baru di akun development bersama, tanpa memungkinkan developer menaikkan hak akses mereka sendiri menjadi AdministratorAccess. Fitur IAM mana yang menegakkan batas atas pada role buatan developer ini?'
    },
    options: [
      { en: 'IAM role trust policies', id: 'Trust policy IAM role' },
      { en: 'IAM session policies', id: 'Policy sesi IAM' },
      { en: 'IAM managed policies attached to roles', id: 'Managed policy IAM yang dipasang ke role' },
      { en: 'IAM permissions boundaries', id: 'Permissions boundary IAM' }
    ],
    answer: 3,
    why: {
      en: 'Require a boundary at role creation and restrict changes to it. It caps the permissions that identity policies can grant.',
      id: 'Wajibkan boundary saat role dibuat dan batasi perubahannya. Boundary membatasi izin yang bisa diberikan identity policy.'
    },
    wrong: [
      { en: 'Trust controls who can assume the role.', id: 'Trust mengatur siapa yang bisa mengambil role.' },
      { en: 'A session policy limits a particular session.', id: 'Policy sesi membatasi sesi tertentu.' },
      { en: 'Attaching a grant alone does not cap additional grants.', id: 'Memberi izin saja tidak membatasi izin tambahan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['create their own IAM roles', 'membuat IAM role sendiri', 'Delegasi'],
      ['upper limit', 'batas atas', 'Pasang boundary']
    ],
    tip: {
      en: 'A boundary limits the role\'s grants without granting permissions itself.',
      id: 'Boundary membatasi izin role tanpa memberi izin sendiri.'
    }
  },
  {
    id: 'saa-d1-12',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html',
    q: {
      en: 'A company migrates a PostgreSQL database from self-managed Amazon EC2 instances to Amazon RDS for PostgreSQL. Under the AWS Shared Responsibility Model, which security responsibility shifts from the customer to AWS after this migration?',
      id: 'Sebuah perusahaan memigrasikan database PostgreSQL dari instance Amazon EC2 yang dikelola sendiri ke Amazon RDS for PostgreSQL. Di bawah AWS Shared Responsibility Model, tanggung jawab keamanan mana yang berpindah dari pelanggan ke AWS setelah migrasi ini?'
    },
    options: [
      { en: 'Managing database user accounts, schemas, and table-level permissions.', id: 'Mengelola akun pengguna database, skema, dan izin level tabel.' },
      { en: 'Configuring VPC security group rules controlling which application subnets can reach port 5432.', id: 'Mengonfigurasi aturan VPC security group yang mengontrol subnet aplikasi mana yang bisa mengakses port 5432.' },
      { en: 'Patching the underlying operating system and database engine software.', id: 'Melakukan patching pada sistem operasi dasar dan software engine database.' },
      { en: 'Enabling encryption at rest and managing customer data classification.', id: 'Mengaktifkan enkripsi at rest dan mengelola klasifikasi data pelanggan.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon RDS is a managed database service, so AWS takes over patching and maintaining the underlying guest OS and database engine. The customer remains responsible for data, DB users/schemas, security groups, and encryption configuration.',
      id: 'Amazon RDS adalah layanan database terkelola, sehingga AWS mengambil alih patching sistem operasi dan engine database. Pelanggan tetap bertanggung jawab atas data, user/skema DB, security group, dan pengaturan enkripsi.'
    },
    wrong: [
      { en: 'Database schemas, accounts, and application-level access remain the customer responsibility.', id: 'Skema database, akun DB, dan izin tingkat aplikasi tetap menjadi tanggung jawab pelanggan.' },
      { en: 'Network firewall rules such as VPC Security Groups remain configured by the customer.', id: 'Aturan firewall jaringan seperti VPC Security Group tetap dikonfigurasi oleh pelanggan.' },
      { en: '', id: '' },
      { en: 'Customer data protection and encryption choices always remain the customer responsibility.', id: 'Perlindungan data pelanggan dan pilihan enkripsi selalu menjadi tanggung jawab pelanggan.' }
    ],
    keywords: [
      ['EC2 instances to Amazon RDS', 'instance Amazon EC2 yang dikelola sendiri ke Amazon RDS', 'Patching OS & DB engine berpindah ke AWS'],
      ['AWS Shared Responsibility Model', 'AWS Shared Responsibility Model', 'Data, IAM, SG tetap tanggung jawab pelanggan']
    ],
    tip: {
      en: 'EC2 → RDS shifts guest OS & DB engine patching to AWS; data, SG, DB users stay with customer.',
      id: 'EC2 → RDS memindahkan patching OS & engine DB ke AWS; data, SG, dan user DB tetap di pelanggan.'
    }
  },
  {
    id: 'saa-d1-13',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html',
    q: {
      en: 'An S3 bucket owner wants to allow reads by authorized principals from all current and future accounts in one AWS organization. Membership should be evaluated on each request. Which condition key should the owner use in the bucket policy?',
      id: 'Pemilik bucket S3 ingin mengizinkan baca untuk principal berizin dari semua akun sekarang dan mendatang di satu organisasi AWS. Keanggotaan harus diperiksa di setiap permintaan. Condition key mana yang dipakai di bucket policy?'
    },
    options: [
      { en: 'aws:PrincipalOrgID', id: 'aws:PrincipalOrgID' },
      { en: 'aws:PrincipalAccount', id: 'aws:PrincipalAccount' },
      { en: 'aws:ResourceOrgID', id: 'aws:ResourceOrgID' },
      { en: 'aws:SourceOrgID', id: 'aws:SourceOrgID' }
    ],
    answer: 0,
    why: {
      en: 'PrincipalOrgID checks the organization of the requesting principal. Membership changes apply without editing an account list.',
      id: 'PrincipalOrgID mengecek organisasi principal peminta. Perubahan anggota berlaku tanpa mengedit daftar akun.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'This identifies one account at a time.', id: 'Ini mengenali akun satu per satu.' },
      { en: 'This checks the resource owner.', id: 'Ini mengecek pemilik resource.' },
      { en: 'This is for the source of a service-to-service request.', id: 'Ini untuk sumber permintaan antarlayanan.' }
    ],
    keywords: [
      ['authorized principals', 'principal berizin', 'Periksa pemanggil'],
      ['future accounts', 'akun sekarang dan mendatang', 'Gunakan ID organisasi']
    ],
    tip: {
      en: 'Check the caller\'s organization, not the bucket\'s.',
      id: 'Periksa organisasi pemanggil, bukan organisasi bucket.'
    }
  },
  {
    id: 'saa-d1-14',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html',
    q: {
      en: 'IAM users already have permission to terminate instances. A team must deny termination when MFA is absent, including requests signed with long-term access keys that omit the MFA context key. Which condition should the team put in a Deny statement?',
      id: 'IAM user sudah punya izin menghentikan instance secara permanen. Tim harus menolak terminasi tanpa MFA, termasuk permintaan dengan access key jangka panjang yang tidak menyertakan context key MFA. Kondisi mana yang dipasang di pernyataan Deny?'
    },
    options: [
      { en: 'Bool aws:MultiFactorAuthPresent = false', id: 'Bool aws:MultiFactorAuthPresent = false' },
      { en: 'BoolIfExists aws:MultiFactorAuthPresent = false', id: 'BoolIfExists aws:MultiFactorAuthPresent = false' },
      { en: 'Null aws:MultiFactorAuthPresent = true', id: 'Null aws:MultiFactorAuthPresent = true' },
      { en: 'Bool aws:MultiFactorAuthPresent = true', id: 'Bool aws:MultiFactorAuthPresent = true' }
    ],
    answer: 1,
    why: {
      en: 'BoolIfExists with false matches both a missing key and a false value. The deny overrides the existing grant.',
      id: 'BoolIfExists dengan false cocok saat key hilang atau nilainya false. Deny mengalahkan izin awal.'
    },
    wrong: [
      { en: 'Bool misses requests without the key.', id: 'Bool melewatkan permintaan tanpa key.' },
      { en: '', id: '' },
      { en: 'Null alone misses a present but false value.', id: 'Null saja melewatkan key yang ada tapi bernilai false.' },
      { en: 'This denies sessions that used MFA.', id: 'Ini menolak sesi yang memakai MFA.' }
    ],
    keywords: [
      ['long-term access keys', 'access key jangka panjang', 'Key MFA bisa hilang'],
      ['omit', 'tidak menyertakan', 'Gunakan IfExists']
    ],
    tip: {
      en: 'Handle missing and false separately when evaluating MFA.',
      id: 'Perhitungkan key hilang dan nilai false saat mengecek MFA.'
    }
  },
  {
    id: 'saa-d1-15',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html',
    q: {
      en: 'A mobile gaming company wants players to sign up and log in using email, Google, or Apple accounts, and then directly upload their profile photos from the mobile app to a private Amazon S3 bucket using temporary, scoped AWS credentials. Which combination of services satisfies this requirement?',
      id: 'Sebuah perusahaan game mobile ingin pemain mendaftar dan login memakai email, Google, atau Apple, lalu mengunggah foto profil langsung dari aplikasi mobile ke bucket Amazon S3 privat memakai kredensial AWS sementara yang terbatas. Kombinasi layanan mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Cognito user pool and S3 presigned URLs', id: 'User pool Cognito dan URL bertanda tangan S3' },
      { en: 'Cognito identity pool and IAM Identity Center', id: 'Identity pool Cognito dan IAM Identity Center' },
      { en: 'Cognito user pool and Cognito identity pool', id: 'User pool dan identity pool Cognito' },
      { en: 'Cognito user pool and API Gateway JWT authorizer', id: 'User pool Cognito dan JWT authorizer API Gateway' }
    ],
    answer: 2,
    why: {
      en: 'The user pool handles sign-in. The identity pool exchanges the token for temporary role credentials scoped to uploads.',
      id: 'User pool menangani login. Identity pool menukar token dengan kredensial role sementara khusus unggah.'
    },
    wrong: [
      { en: 'A signed URL provides a request, not AWS credentials.', id: 'URL memberi akses untuk permintaan tertentu saja.' },
      { en: 'Workforce access does not supply player registration.', id: 'Akses karyawan tidak menyediakan pendaftaran pemain.' },
      { en: '', id: '' },
      { en: 'An authorizer checks tokens at an API, without issuing upload credentials.', id: 'Authorizer mengecek token API tanpa menerbitkan kredensial unggah.' }
    ],
    keywords: [
      ['sign up', 'mendaftar', 'User pool'],
      ['temporary', 'sementara', 'Identity pool']
    ],
    tip: {
      en: 'Separate player identity from AWS permissions.',
      id: 'Pisahkan identitas pemain dan izin AWS.'
    }
  },
  {
    id: 'saa-d1-16',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
    q: {
      en: 'A media company serves static images from an Amazon S3 bucket through an Amazon CloudFront distribution. The bucket objects are encrypted with AWS KMS (SSE-KMS), and the security team requires that users cannot bypass CloudFront to access the S3 bucket directly via its S3 URL. Which configuration follows current AWS best practices?',
      id: 'Sebuah perusahaan media menyajikan gambar statis dari bucket Amazon S3 lewat distribusi Amazon CloudFront. Objek bucket dienkripsi dengan AWS KMS (SSE-KMS), dan tim keamanan mewajibkan pengguna tidak bisa melewati CloudFront untuk mengakses URL S3 secara langsung. Konfigurasi mana yang mengikuti praktik terbaik AWS terkini?'
    },
    options: [
      { en: 'Use OAC with a bucket grant and leave the KMS key policy private to administrators.', id: 'Pakai OAC dengan izin bucket dan batasi key policy KMS ke admin.' },
      { en: 'Use OAC and scope both bucket and KMS grants to the distribution.', id: 'Pakai OAC dan batasi izin bucket serta KMS ke distribusi itu.' },
      { en: 'Use signed viewer URLs and leave the S3 objects publicly readable.', id: 'Pakai URL bertanda tangan untuk pengguna dan biarkan objek S3 bisa dibaca publik.' },
      { en: 'Use an origin access identity with grants on the bucket and key.', id: 'Pakai origin access identity dengan izin bucket dan key.' }
    ],
    answer: 1,
    why: {
      en: 'Keep S3 private. OAC signs origin requests, and CloudFront needs both GetObject and permission to decrypt with the customer managed key.',
      id: 'Jaga S3 tetap privat. OAC menandatangani permintaan ke origin. CloudFront perlu GetObject dan izin dekripsi dengan key kelolaan pelanggan.'
    },
    wrong: [
      { en: 'The distribution cannot decrypt the objects.', id: 'Distribusi tidak bisa mendekripsi objek.' },
      { en: '', id: '' },
      { en: 'Viewer controls alone leave a direct path to S3.', id: 'Kontrol pengguna saja masih membuka jalur langsung ke S3.' },
      { en: 'OAI lacks SSE-KMS support.', id: 'OAI tidak mendukung SSE-KMS.' }
    ],
    keywords: [
      ['SSE-KMS', 'SSE-KMS', 'Izinkan dekripsi'],
      ['cannot bypass', 'tidak bisa melewati', 'Batasi akses origin']
    ],
    tip: {
      en: 'For encrypted origins check both policies.',
      id: 'Untuk origin terenkripsi, cek kedua policy.'
    }
  },
  {
    id: 'saa-d1-17',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html',
    q: {
      en: 'An e-commerce web application runs behind an Application Load Balancer and Amazon CloudFront. Recently, attackers attempted SQL injection queries and scraped product pages at thousands of requests per minute from rotating IP addresses. Which AWS service should the solutions architect integrate to mitigate these Layer 7 threats?',
      id: 'Sebuah aplikasi web e-commerce berjalan di belakang Application Load Balancer dan Amazon CloudFront. Akhir-akhir ini penyerang mencoba query SQL injection dan melakukan scraping halaman produk hingga ribuan request per menit dari alamat IP yang berganti-ganti. Layanan AWS mana yang harus diintegrasikan untuk meredam ancaman Layer 7 ini?'
    },
    options: [
      { en: 'AWS WAF', id: 'AWS WAF' },
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' },
      { en: 'AWS Network Firewall', id: 'AWS Network Firewall' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' }
    ],
    answer: 0,
    why: {
      en: 'A CloudFront web ACL can inspect requests for SQL injection and apply rate limits or bot controls to scraping traffic.',
      id: 'Web ACL di CloudFront bisa mengecek SQL injection dan memakai batas laju atau kontrol bot untuk trafik scraping.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Standard targets network and transport DDoS attacks.', id: 'Standard menangani DDoS di lapisan jaringan dan transport.' },
      { en: 'VPC inspection does not attach to the distribution.', id: 'Inspeksi VPC tidak dipasang di distribusi.' },
      { en: 'Findings do not filter viewer requests inline.', id: 'Temuan tidak menyaring permintaan pengguna secara langsung.' }
    ],
    keywords: [
      ['SQL injection', 'SQL injection', 'Periksa isi HTTP'],
      ['scraped', 'scraping', 'Batasi bot']
    ],
    tip: {
      en: 'Filter Layer 7 requests at CloudFront.',
      id: 'Saring permintaan Layer 7 di CloudFront.'
    }
  },
  {
    id: 'saa-d1-18',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/waf/latest/developerguide/shield-policies.html',
    q: {
      en: 'A company already subscribes to Shield Advanced. Its security team needs to apply DDoS protection policies centrally across eligible resources in multiple AWS Organizations accounts, including new accounts that enter the policy scope. Which combination fits?',
      id: 'Perusahaan sudah berlangganan Shield Advanced. Tim keamanan perlu menerapkan policy perlindungan DDoS secara terpusat untuk resource yang memenuhi syarat di banyak akun AWS Organizations, termasuk akun baru yang masuk cakupan policy. Kombinasi mana yang cocok?'
    },
    options: [
      { en: 'AWS Config and AWS Shield Advanced', id: 'AWS Config and AWS Shield Advanced' },
      { en: 'AWS Shield Advanced and Amazon GuardDuty', id: 'AWS Shield Advanced and Amazon GuardDuty' },
      { en: 'AWS Security Hub and AWS Shield Advanced', id: 'AWS Security Hub and AWS Shield Advanced' },
      { en: 'AWS Shield Advanced and AWS Firewall Manager', id: 'AWS Shield Advanced and AWS Firewall Manager' }
    ],
    answer: 3,
    why: {
      en: 'Firewall Manager manages Shield Advanced policies for resources in the selected organization scope.',
      id: 'Firewall Manager mengelola policy Shield Advanced untuk resource dalam cakupan organisasi yang dipilih.'
    },
    wrong: [
      { en: 'Config evaluates resource configuration.', id: 'Config mengevaluasi konfigurasi resource.' },
      { en: 'GuardDuty detects threats rather than deploying policies.', id: 'GuardDuty mendeteksi ancaman tanpa memasang policy.' },
      { en: 'Security Hub consolidates security findings.', id: 'Security Hub merangkum temuan keamanan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['centrally', 'secara terpusat', 'Firewall Manager'],
      ['new accounts', 'akun baru', 'Cakupan organisasi']
    ],
    tip: {
      en: 'Look for policy deployment across accounts.',
      id: 'Cari penerapan policy lintas akun.'
    }
  },
  {
    id: 'saa-d1-19',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html',
    q: {
      en: 'A healthcare enterprise requires stateful deep packet inspection, intrusion prevention (IPS) using Suricata rules, and outbound FQDN domain filtering for all VPC egress traffic before it reaches the internet. Which AWS managed service should the solutions architect deploy in the VPC?',
      id: 'Sebuah perusahaan kesehatan mewajibkan stateful deep packet inspection, intrusion prevention (IPS) memakai aturan Suricata, dan penyaringan domain FQDN keluar untuk seluruh trafik egress VPC sebelum mencapai internet. Layanan terkelola AWS mana yang harus di-deploy di dalam VPC?'
    },
    options: [
      { en: 'AWS WAF', id: 'AWS WAF' },
      { en: 'AWS Network Firewall', id: 'AWS Network Firewall' },
      { en: 'VPC Security Groups', id: 'VPC Security Groups' },
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' }
    ],
    answer: 1,
    why: {
      en: 'AWS Network Firewall is a managed VPC-level stateful firewall and IDS/IPS service that supports Suricata-compatible rules, deep packet inspection, and outbound domain/FQDN allowlisting or denylisting.',
      id: 'AWS Network Firewall adalah firewall stateful dan IDS/IPS terkelola di tingkat VPC yang mendukung aturan kompatibel Suricata, deep packet inspection, serta penyaringan domain/FQDN keluar.'
    },
    wrong: [
      { en: 'AWS WAF protects inbound HTTP/HTTPS endpoints (CloudFront/ALB/API Gateway), not general VPC outbound packet inspection or Suricata IPS.', id: 'AWS WAF melindungi endpoint HTTP/HTTPS masuk (CloudFront/ALB/API Gateway), bukan inspeksi egress VPC atau Suricata IPS.' },
      { en: '', id: '' },
      { en: 'Security Groups only filter IP/CIDR and port rules; they cannot perform deep packet inspection or FQDN domain filtering.', id: 'Security Group hanya menyaring IP/CIDR dan port, tidak bisa deep packet inspection atau filter FQDN.' },
      { en: 'Shield Standard mitigates volumetric network DDoS attacks rather than providing IPS or outbound domain filtering.', id: 'Shield Standard meredam serangan DDoS jaringan, bukan IPS atau penyaringan domain keluar.' }
    ],
    keywords: [
      ['stateful deep packet inspection, intrusion prevention (IPS) using Suricata rules', 'stateful deep packet inspection, intrusion prevention (IPS) memakai aturan Suricata', 'Pilih AWS Network Firewall'],
      ['outbound FQDN domain filtering', 'penyaringan domain FQDN keluar', 'Fitur inti AWS Network Firewall']
    ],
    tip: {
      en: 'VPC-level stateful DPI / Suricata IPS / outbound FQDN filtering → AWS Network Firewall',
      id: 'DPI stateful tingkat VPC / Suricata IPS / filter FQDN keluar → AWS Network Firewall'
    }
  },
  {
    id: 'saa-d1-20',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
    q: {
      en: 'A security operations team notices suspicious port-scanning traffic originating from a single external IP address (203.0.113.45/32) hitting an application subnet. The team must explicitly block that IP address at the subnet boundary while ensuring legitimate return traffic continues to flow. Which networking configuration should they apply?',
      id: 'Tim operasi keamanan mendeteksi trafik port-scanning mencurigakan dari satu alamat IP eksternal (203.0.113.45/32) menuju subnet aplikasi. Tim harus memblokir IP tersebut secara eksplisit di batas subnet sambil memastikan trafik balasan yang sah tetap lancar. Konfigurasi jaringan mana yang harus diterapkan?'
    },
    options: [
      { en: 'Remove the source from the instance security group\'s SSH allow list.', id: 'Hapus sumber dari daftar izin SSH security group instance.' },
      { en: 'Add an inbound ACL deny after the matching allow rule.', id: 'Tambahkan deny masuk ACL setelah aturan allow yang cocok.' },
      { en: 'Add an inbound ACL deny before the matching allow rule.', id: 'Tambahkan deny masuk ACL sebelum aturan allow yang cocok.' },
      { en: 'Add an outbound ACL deny before the matching allow rule.', id: 'Tambahkan deny keluar ACL sebelum aturan allow yang cocok.' }
    ],
    answer: 2,
    why: {
      en: 'A subnet network ACL uses the first matching rule. Deny the source /32 before broader inbound allows and preserve return rules.',
      id: 'Network ACL subnet memakai aturan pertama yang cocok. Tolak sumber /32 sebelum izin masuk yang lebih luas dan pertahankan aturan balasan.'
    },
    wrong: [
      { en: 'This affects one port at the instance.', id: 'Ini hanya memengaruhi satu port di instance.' },
      { en: 'Evaluation stops at the allow.', id: 'Evaluasi berhenti di allow.' },
      { en: '', id: '' },
      { en: 'Outbound filtering still lets the scan enter.', id: 'Filter keluar masih membiarkan pemindaian masuk.' }
    ],
    keywords: [
      ['subnet boundary', 'batas subnet', 'Network ACL'],
      ['explicitly block', 'memblokir IP tersebut secara eksplisit', 'Deny dulu']
    ],
    tip: {
      en: 'Check direction and rule order.',
      id: 'Cek arah dan urutan aturan.'
    }
  },
  {
    id: 'saa-d1-21',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html',
    q: {
      en: 'Batch processing EC2 instances in isolated private subnets with no internet gateway or NAT gateway must read raw files from Amazon S3 and write metadata to Amazon DynamoDB without any traffic traversing the public internet. Which solution meets this requirement at ZERO additional hourly endpoint cost?',
      id: 'Instance EC2 pemrosesan batch di private subnet terisolasi tanpa internet gateway maupun NAT gateway harus membaca file mentah dari Amazon S3 dan menulis metadata ke Amazon DynamoDB tanpa trafik melewati internet publik. Solusi mana yang memenuhi ini dengan biaya endpoint per jam NOL?'
    },
    options: [
      { en: 'Interface endpoints for both services', id: 'Interface endpoint untuk keduanya' },
      { en: 'Gateway endpoints for both services', id: 'Gateway endpoint untuk keduanya' },
      { en: 'An S3 interface endpoint and a DynamoDB gateway endpoint', id: 'Interface endpoint S3 dan gateway endpoint DynamoDB' },
      { en: 'An S3 gateway endpoint and a DynamoDB interface endpoint', id: 'Gateway endpoint S3 dan interface endpoint DynamoDB' }
    ],
    answer: 1,
    why: {
      en: 'Associate both gateway endpoints with the private route tables. Neither adds hourly endpoint charges.',
      id: 'Hubungkan kedua gateway endpoint ke tabel rute privat. Keduanya bebas biaya endpoint per jam.'
    },
    wrong: [
      { en: 'Both interface endpoints incur hourly charges.', id: 'Kedua interface endpoint dikenai biaya per jam.' },
      { en: '', id: '' },
      { en: 'The S3 interface adds hourly cost.', id: 'Interface S3 menambah biaya per jam.' },
      { en: 'The DynamoDB interface adds hourly cost.', id: 'Interface DynamoDB menambah biaya per jam.' }
    ],
    keywords: [
      ['isolated', 'terisolasi', 'Gunakan endpoint'],
      ['ZERO', 'NOL', 'Gateway endpoint']
    ],
    tip: {
      en: 'Check hourly charges for each endpoint type.',
      id: 'Cek biaya per jam tiap jenis endpoint.'
    }
  },
  {
    id: 'saa-d1-22',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html',
    q: {
      en: 'A B2B software provider hosts a payment API behind a Network Load Balancer in its VPC (10.0.0.0/16). Several enterprise customers also use 10.0.0.0/16 in their own AWS VPCs and require private, unidirectional access to this API without traversing the public internet. Which networking feature should the provider use?',
      id: 'Sebuah penyedia software B2B menghosting API pembayaran di belakang Network Load Balancer di VPC-nya (10.0.0.0/16). Beberapa pelanggan enterprise juga memakai 10.0.0.0/16 di VPC AWS mereka dan membutuhkan akses privat searah ke API ini tanpa lewat internet publik. Fitur jaringan mana yang harus dipakai penyedia?'
    },
    options: [
      { en: 'AWS PrivateLink with an NLB endpoint service', id: 'AWS PrivateLink dengan endpoint service berbasis NLB' },
      { en: 'VPC Peering between the provider VPC and each customer VPC.', id: 'VPC Peering antara VPC penyedia dan setiap VPC pelanggan.' },
      { en: 'AWS Transit Gateway connecting all customer VPCs to the provider VPC.', id: 'AWS Transit Gateway yang menyambungkan semua VPC pelanggan ke VPC penyedia.' },
      { en: 'A Site-to-Site VPN between the networks without address translation', id: 'Site-to-Site VPN antara jaringan tanpa translasi alamat' }
    ],
    answer: 0,
    why: {
      en: 'PrivateLink exposes the NLB service through local interface endpoints in consumer VPCs. The networks can overlap.',
      id: 'PrivateLink menyediakan layanan NLB lewat interface endpoint lokal di VPC pelanggan. Rentang IP boleh sama.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'VPC Peering does not support overlapping CIDR blocks and exposes full bidirectional VPC routing.', id: 'VPC Peering tidak bisa dipakai bila CIDR overlap dan membuka routing dua arah antar VPC.' },
      { en: 'Transit Gateway cannot directly route between VPCs with identical overlapping CIDR blocks without complex NAT.', id: 'Transit Gateway tidak dapat langsung merutekan dua VPC dengan CIDR identik yang bertabrakan tanpa NAT rumit.' },
      { en: 'The duplicate IP ranges remain ambiguous over a routed VPN.', id: 'Rentang IP yang sama tetap ambigu lewat VPN dengan routing.' }
    ],
    keywords: [
      ['10.0.0.0/16', '10.0.0.0/16', 'CIDR sama'],
      ['unidirectional', 'searah', 'Akses layanan saja']
    ],
    tip: {
      en: 'Overlapping networks favor service endpoints.',
      id: 'Untuk jaringan tumpang tindih, cari endpoint layanan.'
    }
  },
  {
    id: 'saa-d1-23',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html',
    q: {
      en: 'A web application runs on Amazon EC2 instances in IPv4-only private subnets across two Availability Zones. The instances must periodically download OS security patches from external repositories on the internet, must never accept unsolicited inbound internet connections, and must remain able to reach the internet if a single Availability Zone fails. Which architecture meets these requirements?',
      id: 'Sebuah aplikasi web berjalan di instance Amazon EC2 pada private subnet khusus IPv4 di dua Availability Zone. Instance harus rutin mengunduh patch keamanan OS dari repositori eksternal di internet, tidak boleh menerima koneksi masuk langsung dari internet, dan tetap bisa mengakses internet jika satu Availability Zone gagal. Arsitektur mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Route both private subnets directly to an internet gateway.', id: 'Arahkan kedua subnet privat langsung ke internet gateway.' },
      { en: 'Deploy a single NAT Gateway in Availability Zone A and point both private subnet route tables to it.', id: 'Deploy satu NAT Gateway di Availability Zone A lalu arahkan route table kedua private subnet ke sana.' },
      { en: 'Route each private subnet through a public zonal NAT gateway in the other AZ.', id: 'Arahkan tiap subnet privat lewat NAT gateway publik zonal di AZ sebelah.' },
      { en: 'Route each private subnet through a public zonal NAT gateway in its own AZ.', id: 'Arahkan tiap subnet privat lewat NAT gateway publik zonal di AZ yang sama.' }
    ],
    answer: 3,
    why: {
      en: 'A local public NAT gateway in each AZ lets surviving instances initiate outbound IPv4 connections independently.',
      id: 'NAT gateway publik lokal di tiap AZ membuat instance yang bertahan bisa memulai koneksi IPv4 keluar secara mandiri.'
    },
    wrong: [
      { en: 'Routing directly to an Internet Gateway turns the subnets into public subnets and exposes instances if they have public IPs.', id: 'Mengarahkan langsung ke Internet Gateway mengubah subnet menjadi public subnet dan membuka eksposur internet.' },
      { en: 'A single NAT Gateway in one AZ is a single point of failure; if AZ A goes down, AZ B loses outbound internet access.', id: 'Satu NAT Gateway di satu AZ adalah single point of failure; bila AZ A mati, AZ B ikut putus internet.' },
      { en: 'A failure removes the surviving subnet\'s egress path.', id: 'Gangguan memutus jalur keluar subnet yang masih aktif.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['IPv4-only', 'khusus IPv4', 'NAT publik'],
      ['single Availability Zone fails', 'satu Availability Zone gagal', 'Hindari ketergantungan lintas AZ']
    ],
    tip: {
      en: 'Trace the remaining route after an AZ fails.',
      id: 'Telusuri rute yang tersisa saat satu AZ gagal.'
    }
  },
  {
    id: 'saa-d1-24',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html',
    q: {
      en: 'An application hosted on Amazon ECS connects to an Amazon Aurora PostgreSQL database. Security compliance mandates that database credentials must never be stored in source code or container environment variables, must be encrypted at rest, and must rotate automatically every 30 days without manual intervention. Which solution meets these requirements with the LEAST operational overhead?',
      id: 'Sebuah aplikasi di Amazon ECS terhubung ke database Amazon Aurora PostgreSQL. Kepatuhan keamanan mewajibkan kredensial database tidak boleh disimpan di kode sumber atau environment variable container, harus terenkripsi at rest, dan wajib berotasi otomatis setiap 30 hari tanpa campur tangan manual. Solusi mana yang memenuhi ini dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Fetch a SecureString at runtime and build a scheduled rotation function.', id: 'Ambil SecureString saat runtime dan buat fungsi rotasi terjadwal.' },
      { en: 'Inject a rotating Secrets Manager secret into ECS environment variables.', id: 'Masukkan secret yang dirotasi Secrets Manager ke environment variable ECS.' },
      { en: 'Read an encrypted S3 object and run a custom rotation task on ECS.', id: 'Baca objek S3 terenkripsi dan jalankan tugas rotasi khusus di ECS.' },
      { en: 'Fetch the secret at runtime from Secrets Manager with scheduled rotation.', id: 'Ambil secret saat runtime dari Secrets Manager dengan rotasi terjadwal.' }
    ],
    answer: 3,
    why: {
      en: 'Use the task role to retrieve the encrypted secret and configure database rotation every 30 days. Refresh cached credentials after rotation.',
      id: 'Pakai task role untuk mengambil secret terenkripsi dan atur rotasi database tiap 30 hari. Perbarui cache kredensial setelah rotasi.'
    },
    wrong: [
      { en: 'The team owns the rotation logic.', id: 'Tim harus mengelola logika rotasi.' },
      { en: 'Environment variables are forbidden here.', id: 'Environment variable dilarang di sini.' },
      { en: 'A separate rotation task adds maintenance.', id: 'Tugas rotasi terpisah menambah pekerjaan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['30 days', '30 hari', 'Jadwal rotasi'],
      ['environment variables', 'environment variable', 'Ambil saat runtime']
    ],
    tip: {
      en: 'Look for rotation without storing credentials in the container configuration.',
      id: 'Cari rotasi tanpa menyimpan kredensial di konfigurasi container.'
    }
  },
  {
    id: 'saa-d1-25',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html',
    q: {
      en: 'A bank uses AWS Direct Connect. Its network team needs IPsec protection between the customer gateway and an AWS VPN endpoint while keeping traffic on the dedicated connection. Which design should the team choose?',
      id: 'Bank memakai AWS Direct Connect. Tim jaringan perlu perlindungan IPsec dari customer gateway sampai endpoint VPN AWS sambil menjaga trafik tetap di koneksi khusus itu. Desain mana yang sesuai?'
    },
    options: [
      { en: 'Site-to-Site VPN over the public internet', id: 'Site-to-Site VPN lewat internet publik' },
      { en: 'MACsec on the dedicated connection', id: 'MACsec di koneksi khusus' },
      { en: 'Site-to-Site VPN over Direct Connect', id: 'Site-to-Site VPN lewat Direct Connect' },
      { en: 'TLS between clients and the application', id: 'TLS antara klien dan aplikasi' }
    ],
    answer: 2,
    why: {
      en: 'Site-to-Site VPN can run over Direct Connect, adding IPsec tunnels to the dedicated path.',
      id: 'Site-to-Site VPN bisa lewat Direct Connect sehingga jalur khusus mendapat tunnel IPsec.'
    },
    wrong: [
      { en: 'This uses a different transport path.', id: 'Ini memakai jalur transport lain.' },
      { en: 'MACsec secures the Ethernet link.', id: 'MACsec melindungi link Ethernet.' },
      { en: '', id: '' },
      { en: 'TLS protects individual application connections.', id: 'TLS melindungi tiap koneksi aplikasi.' }
    ],
    keywords: [
      ['IPsec', 'IPsec', 'VPN'],
      ['dedicated connection', 'koneksi khusus', 'Direct Connect']
    ],
    tip: {
      en: 'Check both tunnel type and underlying route.',
      id: 'Cek jenis tunnel dan rute dasarnya.'
    }
  },
  {
    id: 'saa-d1-26',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html',
    q: {
      en: 'An engineering team currently connects to private Amazon EC2 Linux instances via SSH through a public bastion host. Security wants to eliminate the bastion host, close inbound TCP port 22 completely, remove SSH key pairs, and record every interactive shell session in CloudWatch Logs. Which AWS feature should the architect implement?',
      id: 'Sebuah tim engineering saat ini terhubung ke instance Amazon EC2 Linux privat lewat SSH melalui bastion host publik. Tim keamanan ingin menghapus bastion host, menutup port TCP 22 masuk sepenuhnya, menghapus SSH key pair, dan merekam setiap sesi shell interaktif ke CloudWatch Logs. Fitur AWS mana yang harus diterapkan?'
    },
    options: [
      { en: 'AWS Systems Manager Session Manager', id: 'AWS Systems Manager Session Manager' },
      { en: 'EC2 Instance Connect with a public Elastic IP on each private instance.', id: 'EC2 Instance Connect dengan Elastic IP publik pada setiap instance privat.' },
      { en: 'AWS Client VPN and SSH with certificate authentication', id: 'AWS Client VPN dan SSH dengan autentikasi sertifikat' },
      { en: 'An EC2 Instance Connect Endpoint with SSH', id: 'EC2 Instance Connect Endpoint dengan SSH' }
    ],
    answer: 0,
    why: {
      en: 'Use standard Session Manager shell sessions with CloudWatch logging enabled. The agent connects out, so inbound SSH can stay closed.',
      id: 'Pakai sesi shell standar Session Manager dengan logging CloudWatch aktif. Agen membuat koneksi keluar sehingga SSH masuk bisa tetap ditutup.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Instance Connect over SSH still needs an open SSH port.', id: 'Instance Connect lewat SSH tetap butuh port SSH terbuka.' },
      { en: 'The host still needs an inbound SSH listener.', id: 'Host masih perlu menerima SSH masuk.' },
      { en: 'A private endpoint removes the public hop but still uses SSH.', id: 'Endpoint privat menghilangkan jalur publik tapi tetap memakai SSH.' }
    ],
    keywords: [
      ['close inbound', 'menutup port', 'Tanpa SSH masuk'],
      ['CloudWatch Logs', 'CloudWatch Logs', 'Aktifkan log shell']
    ],
    tip: {
      en: 'Choose a logged native shell session, not SSH tunneling.',
      id: 'Pilih sesi shell bawaan dengan log, bukan tunnel SSH.'
    }
  },
  {
    id: 'saa-d1-27',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html',
    q: {
      en: 'A security architect needs continuous, agentless threat detection across multiple AWS accounts to alert when an EC2 instance communicates with known cryptocurrency mining domains or when unusual IAM API calls occur, and wants to automatically isolate compromised instances. Which architecture delivers this with the LEAST operational effort?',
      id: 'Seorang arsitek keamanan membutuhkan deteksi ancaman berkelanjutan tanpa agen di banyak akun AWS untuk memberi alert saat instance EC2 berkomunikasi dengan domain crypto mining atau saat muncul panggilan API IAM yang janggal, serta otomatis mengisolasi instance yang terkompromi. Arsitektur mana yang memenuhi ini dengan usaha operasional PALING kecil?'
    },
    options: [
      { en: 'Inspector findings routed to Lambda through EventBridge', id: 'Temuan Inspector ke Lambda lewat EventBridge' },
      { en: 'GuardDuty findings routed to Lambda through EventBridge', id: 'Temuan GuardDuty ke Lambda lewat EventBridge' },
      { en: 'GuardDuty findings sent to an SNS email subscription', id: 'Temuan GuardDuty ke langganan email SNS' },
      { en: 'Config compliance changes routed to Lambda through EventBridge', id: 'Perubahan kepatuhan Config ke Lambda lewat EventBridge' }
    ],
    answer: 1,
    why: {
      en: 'GuardDuty detects suspicious activity. An EventBridge rule can invoke a Lambda function that isolates the affected instance with restrictive security groups.',
      id: 'GuardDuty mendeteksi aktivitas mencurigakan. Aturan EventBridge bisa memanggil Lambda untuk mengisolasi instance terkait dengan security group ketat.'
    },
    wrong: [
      { en: 'Inspector scans for vulnerabilities.', id: 'Inspector memindai kerentanan.' },
      { en: '', id: '' },
      { en: 'Email alerts require someone to act.', id: 'Email masih butuh tindakan manusia.' },
      { en: 'Configuration compliance misses runtime threats.', id: 'Kepatuhan konfigurasi melewatkan ancaman saat berjalan.' }
    ],
    keywords: [
      ['mining domains', 'domain crypto mining', 'GuardDuty'],
      ['automatically isolate', 'otomatis mengisolasi', 'Picu Lambda']
    ],
    tip: {
      en: 'Pair threat detection with an automated response.',
      id: 'Pasangkan deteksi ancaman dengan respons otomatis.'
    }
  },
  {
    id: 'saa-d1-28',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html',
    q: {
      en: 'A regulated healthcare application stores patient records in Amazon S3. By default, S3 encrypts all new objects with SSE-S3. However, auditors now require a CloudTrail record of KMS decrypt calls and a key policy they can edit, plus the ability to separate key management permissions from S3 administrators. Which S3 encryption option should be configured?',
      id: 'Sebuah aplikasi kesehatan teregulasi menyimpan rekam medis di Amazon S3. Secara default S3 mengenkripsi semua objek baru dengan SSE-S3. Namun auditor kini mewajibkan catatan CloudTrail untuk panggilan dekripsi KMS dan key policy yang bisa mereka edit, plus pemisahan izin manajemen kunci dari admin S3. Opsi enkripsi S3 mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'SSE-S3 with CloudTrail data events', id: 'SSE-S3 dengan data event CloudTrail' },
      { en: 'SSE-KMS with the AWS managed key', id: 'SSE-KMS dengan key kelolaan AWS' },
      { en: 'SSE-KMS with a customer managed key', id: 'SSE-KMS dengan key kelolaan pelanggan' },
      { en: 'SSE-C with keys held by the security team', id: 'SSE-C dengan key di tim keamanan' }
    ],
    answer: 2,
    why: {
      en: 'A customer managed KMS key has an editable key policy. CloudTrail can record KMS API calls separately from S3 requests.',
      id: 'KMS key kelolaan pelanggan punya policy yang bisa diedit. CloudTrail bisa mencatat panggilan API KMS terpisah dari permintaan S3.'
    },
    wrong: [
      { en: 'S3 manages these keys outside the customer\'s KMS policies.', id: 'S3 mengelola key ini di luar policy KMS pelanggan.' },
      { en: 'Customers cannot edit that key policy.', id: 'Pelanggan tidak bisa mengedit policy key itu.' },
      { en: '', id: '' },
      { en: 'SSE-C uses keys supplied with requests, without KMS decrypt calls.', id: 'SSE-C memakai key dari peminta tanpa panggilan dekripsi KMS.' }
    ],
    keywords: [
      ['key policy', 'key policy', 'Kontrol pelanggan'],
      ['CloudTrail', 'CloudTrail', 'Audit API']
    ],
    tip: {
      en: 'Check who can change the key policy.',
      id: 'Cek siapa yang bisa mengubah policy key.'
    }
  },
  {
    id: 'saa-d1-29',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingDSSEncryption.html',
    q: {
      en: 'A defense contractor must store classified documents in Amazon S3 and comply with a strict mandate requiring two separate, independent layers of server-side encryption applied to every object at rest using AWS KMS keys, without modifying client applications to encrypt data locally. Which S3 encryption mode satisfies this requirement?',
      id: 'Sebuah kontraktor pertahanan harus menyimpan dokumen rahasia di Amazon S3 dan mematuhi mandat ketat yang mewajibkan dua lapisan enkripsi server-side independen pada setiap objek at rest memakai kunci AWS KMS, tanpa mengubah aplikasi klien untuk mengenkripsi data secara lokal. Mode enkripsi S3 mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'SSE-S3', id: 'SSE-S3' },
      { en: 'DSSE-KMS', id: 'DSSE-KMS' },
      { en: 'SSE-C', id: 'SSE-C' },
      { en: 'SSE-KMS', id: 'SSE-KMS' }
    ],
    answer: 1,
    why: {
      en: 'DSSE-KMS applies two independent layers on the server when S3 stores the object.',
      id: 'DSSE-KMS menerapkan dua lapisan independen di server saat S3 menyimpan objek.'
    },
    wrong: [
      { en: 'S3 manages a single encryption layer.', id: 'S3 mengelola satu lapisan.' },
      { en: '', id: '' },
      { en: 'The caller supplies a key for one layer.', id: 'Pemanggil memasok key untuk satu lapisan.' },
      { en: 'Standard SSE-KMS applies one layer.', id: 'SSE-KMS biasa memakai satu lapisan.' }
    ],
    keywords: [
      ['two separate', 'dua lapisan', 'Pilih DSSE'],
      ['server-side', 'server-side', 'S3 yang mengenkripsi']
    ],
    tip: {
      en: 'Count server-side layers, not keys.',
      id: 'Hitung lapisan di server, bukan jumlah key.'
    }
  },
  {
    id: 'saa-d1-30',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html',
    q: {
      en: 'A company must store sensitive datasets in an S3 bucket that allows customer-provided keys, but internal policy states that AWS must perform the encryption and decryption operations while the customer manages and retains full control of the encryption keys completely outside AWS, passing the key in each HTTPS request. Which S3 encryption option matches this requirement?',
      id: 'Sebuah perusahaan harus menyimpan dataset sensitif di bucket S3 yang mengizinkan key dari pelanggan, namun kebijakan internal menetapkan bahwa AWS yang melakukan proses enkripsi/dekripsi sementara pelanggan mengelola penuh kunci enkripsinya di luar AWS dan mengirim kunci tersebut di setiap request HTTPS. Opsi enkripsi S3 mana yang cocok?'
    },
    options: [
      { en: 'SSE-S3', id: 'SSE-S3' },
      { en: 'Client-Side Encryption', id: 'Client-Side Encryption' },
      { en: 'SSE-KMS with AWS managed keys', id: 'SSE-KMS dengan AWS managed keys' },
      { en: 'SSE-C', id: 'SSE-C' }
    ],
    answer: 3,
    why: {
      en: 'With SSE-C the client supplies the key over HTTPS and S3 performs encryption. New buckets block SSE-C by default, so verify the bucket setting first.',
      id: 'Dengan SSE-C klien mengirim key lewat HTTPS dan S3 melakukan enkripsi. Bucket baru memblokir SSE-C secara default, jadi cek pengaturannya dulu.'
    },
    wrong: [
      { en: 'With SSE-S3, Amazon S3 generates and manages the encryption keys inside AWS.', id: 'Pada SSE-S3, Amazon S3 yang membuat dan mengelola kunci di dalam AWS.' },
      { en: 'With Client-Side Encryption, the customer performs encryption locally before uploading, rather than AWS performing the encryption.', id: 'Pada Client-Side Encryption, klien sendiri yang mengenkripsi data sebelum upload, bukan AWS.' },
      { en: 'With SSE-KMS, AWS KMS stores and manages the key material inside AWS.', id: 'Pada SSE-KMS, kunci disimpan dan dikelola di dalam AWS KMS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['each HTTPS request', 'setiap request HTTPS', 'Kirim key'],
      ['outside AWS', 'di luar AWS', 'Key di pelanggan']
    ],
    tip: {
      en: 'Distinguish who holds the key from who encrypts.',
      id: 'Bedakan pemegang key dan pelaksana enkripsi.'
    }
  },
  {
    id: 'saa-d1-31',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html',
    q: {
      en: 'A global fintech application encrypts sensitive transaction fields client-side using the AWS Encryption SDK in us-east-1 and replicates the encrypted records to eu-west-1 via DynamoDB Global Tables. Users in Europe must decrypt these records locally in eu-west-1 with low latency and without re-encrypting the data or making cross-Region KMS calls. Which AWS KMS feature solves this?',
      id: 'Sebuah aplikasi fintech global mengenkripsi kolom transaksi sensitif di sisi klien memakai AWS Encryption SDK di us-east-1 lalu mereplikasinya ke eu-west-1 lewat DynamoDB Global Tables. Pengguna di Eropa harus mendekripsi data tersebut secara lokal di eu-west-1 berlatensi rendah tanpa mengenkripsi ulang atau memanggil KMS lintas Region. Fitur AWS KMS mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Related KMS multi-Region keys', id: 'KMS multi-Region key yang saling terkait' },
      { en: 'Independent keys with identical key policies', id: 'Key terpisah dengan policy yang sama' },
      { en: 'Single-Region keys with matching aliases', id: 'Key satu Region dengan alias yang sama' },
      { en: 'A single key with cross-Region access', id: 'Satu key dengan akses lintas Region' }
    ],
    answer: 0,
    why: {
      en: 'Related keys share key material and ID. Use a multi-Region-aware keyring to decrypt the client ciphertext locally.',
      id: 'Key terkait berbagi material dan ID. Gunakan keyring yang mendukung multi-Region untuk dekripsi lokal.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Policies control authorization, not key material.', id: 'Policy mengatur izin, bukan material key.' },
      { en: 'Aliases do not share key material.', id: 'Alias tidak menyamakan material key.' },
      { en: 'The call still reaches the original Region.', id: 'Panggilan tetap menuju Region awal.' }
    ],
    keywords: [
      ['client-side', 'di sisi klien', 'Periksa keyring'],
      ['decrypt these records locally', 'mendekripsi data tersebut secara lokal', 'Replika key']
    ],
    tip: {
      en: 'Local decryption needs related key material.',
      id: 'Dekripsi lokal perlu material key terkait.'
    }
  },
  {
    id: 'saa-d1-32',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html',
    q: {
      en: 'A payment processor must comply with a banking regulation stating that cryptographic keys must be generated and stored exclusively inside dedicated, single-tenant hardware security modules (HSMs) validated to FIPS 140-2/3 Level 3, where the customer retains control over HSM users and AWS has zero access to the keys. Which AWS service meets this mandate?',
      id: 'Sebuah pemroses pembayaran harus mematuhi regulasi perbankan yang mewajibkan kunci kriptografi dibuat dan disimpan secara eksklusif di dalam hardware security module (HSM) dedicated single-tenant berstandar FIPS 140-2/3 Level 3, di mana pelanggan memegang kendali atas pengguna HSM dan AWS tidak punya akses ke kunci. Layanan AWS mana yang memenuhi mandat ini?'
    },
    options: [
      { en: 'AWS KMS with AWS managed keys', id: 'AWS KMS dengan AWS managed keys' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS CloudHSM', id: 'AWS CloudHSM' },
      { en: 'AWS Systems Manager Parameter Store', id: 'AWS Systems Manager Parameter Store' }
    ],
    answer: 2,
    why: {
      en: 'CloudHSM provides dedicated single-tenant modules. The customer manages HSM users and key access while AWS maintains hardware.',
      id: 'CloudHSM menyediakan modul khusus satu pelanggan. Pelanggan mengelola user HSM dan akses key, AWS merawat perangkatnya.'
    },
    wrong: [
      { en: 'Standard AWS KMS runs on multi-tenant shared HSM infrastructure managed by AWS.', id: 'AWS KMS standar berjalan pada infrastruktur HSM multi-tenant bersama yang dikelola AWS.' },
      { en: 'Secrets Manager stores application secrets encrypted via KMS; it is not a single-tenant hardware HSM.', id: 'Secrets Manager menyimpan rahasia aplikasi terenkripsi KMS, bukan HSM hardware single-tenant.' },
      { en: '', id: '' },
      { en: 'Parameter Store uses AWS KMS under the hood and does not provide dedicated single-tenant HSM hardware.', id: 'Parameter Store memakai AWS KMS di belakang layar dan tidak menyediakan hardware HSM dedicated.' }
    ],
    keywords: [
      ['single-tenant', 'single-tenant', 'Perangkat khusus'],
      ['HSM users', 'pengguna HSM', 'Pelanggan kelola akses']
    ],
    tip: {
      en: 'Direct HSM user administration points to CloudHSM.',
      id: 'Administrasi user HSM langsung mengarah ke CloudHSM.'
    }
  },
  {
    id: 'saa-d1-33',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html',
    q: {
      en: 'A company hosts its web application in ap-southeast-1 behind an Amazon CloudFront distribution and wants to attach a custom HTTPS SSL/TLS certificate managed by AWS Certificate Manager (ACM) with automatic renewal. However, the certificate requested in ap-southeast-1 does not appear in the CloudFront dropdown. Where should the architect request a DNS-validated public ACM viewer certificate?',
      id: 'Sebuah perusahaan menghosting aplikasi web di ap-southeast-1 di belakang distribusi Amazon CloudFront dan ingin memasang sertifikat SSL/TLS kustom dari AWS Certificate Manager (ACM) dengan perpanjangan otomatis. Namun sertifikat yang dibuat di ap-southeast-1 tidak muncul di pilihan CloudFront. Di mana arsitek harus meminta sertifikat publik ACM untuk pengguna dengan validasi DNS?'
    },
    options: [
      { en: 'us-east-1', id: 'us-east-1' },
      { en: 'ap-southeast-1', id: 'ap-southeast-1' },
      { en: 'us-west-2', id: 'us-west-2' },
      { en: 'eu-central-1', id: 'eu-central-1' }
    ],
    answer: 0,
    why: {
      en: 'CloudFront uses ACM viewer certificates from us-east-1 regardless of the origin location. Keep the validation records for renewal.',
      id: 'CloudFront memakai sertifikat ACM pengguna dari us-east-1 di mana pun origin berada. Simpan record validasi untuk perpanjangan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'The origin Region does not determine viewer certificate placement.', id: 'Region origin tidak menentukan lokasi sertifikat pengguna.' },
      { en: 'Oregon is outside the required Region.', id: 'Oregon di luar Region wajib.' },
      { en: 'A Frankfurt certificate cannot be selected for viewers.', id: 'Sertifikat Frankfurt tidak bisa dipilih untuk pengguna CloudFront.' }
    ],
    keywords: [
      ['viewer certificate', 'sertifikat publik ACM untuk pengguna', 'Cek sisi pengguna'],
      ['CloudFront', 'CloudFront', 'us-east-1']
    ],
    tip: {
      en: 'Separate viewer TLS from origin TLS.',
      id: 'Bedakan TLS pengguna dan TLS origin.'
    }
  },
  {
    id: 'saa-d1-34',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.html',
    q: {
      en: 'A compliance rule requires that all data transferred to and from an Amazon S3 bucket must be encrypted in transit using TLS/HTTPS, and any unencrypted HTTP request must be rejected automatically. How should a solutions architect enforce this?',
      id: 'Aturan kepatuhan mewajibkan seluruh data yang dikirim ke dan dari sebuah bucket Amazon S3 harus terenkripsi in transit memakai TLS/HTTPS, dan setiap permintaan HTTP tak terenkripsi harus ditolak otomatis. Bagaimana cara menegakkannya?'
    },
    options: [
      { en: 'Set default encryption to SSE-KMS.', id: 'Atur enkripsi default ke SSE-KMS.' },
      { en: 'Deny requests when aws:SecureTransport is false.', id: 'Tolak permintaan saat aws:SecureTransport false.' },
      { en: 'Allow requests when aws:SecureTransport is true.', id: 'Izinkan permintaan saat aws:SecureTransport true.' },
      { en: 'Deny requests from outside the corporate VPC.', id: 'Tolak permintaan dari luar VPC kantor.' }
    ],
    answer: 1,
    why: {
      en: 'An explicit bucket policy deny for insecure transport overrides other grants on the bucket and objects.',
      id: 'Deny eksplisit untuk transport tidak aman di bucket policy mengalahkan izin lain pada bucket dan objek.'
    },
    wrong: [
      { en: 'This protects data at rest.', id: 'Ini melindungi data tersimpan.' },
      { en: '', id: '' },
      { en: 'Other grants could still permit HTTP.', id: 'Izin lain masih bisa membolehkan HTTP.' },
      { en: 'Location does not guarantee TLS.', id: 'Lokasi tidak menjamin TLS.' }
    ],
    keywords: [
      ['in transit', 'in transit', 'Cek transport'],
      ['rejected', 'ditolak', 'Pakai deny']
    ],
    tip: {
      en: 'Rejection requires a deny that covers HTTP.',
      id: 'Untuk menolak HTTP, gunakan deny.'
    }
  },
  {
    id: 'saa-d1-35',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html',
    q: {
      en: 'A brokerage firm must retain trade confirmation records in Amazon S3 for 7 years under strict Write-Once-Read-Many (WORM) regulations. Not even the AWS account root user may delete or overwrite a protected object version before the 7-year retention period expires. Which S3 feature satisfies this mandate?',
      id: 'Sebuah perusahaan sekuritas wajib menyimpan catatan konfirmasi transaksi di Amazon S3 selama 7 tahun di bawah regulasi Write-Once-Read-Many (WORM) yang ketat. Bahkan root user akun AWS tidak boleh menghapus atau menimpa versi objek terlindungi sebelum masa retensi 7 tahun berakhir. Fitur S3 mana yang memenuhi mandat ini?'
    },
    options: [
      { en: 'S3 Versioning with a bucket policy denying s3:DeleteObject for IAM users.', id: 'S3 Versioning dengan bucket policy yang menolak s3:DeleteObject untuk IAM user.' },
      { en: 'S3 Object Lock configured in Governance mode with a 7-year retention period.', id: 'S3 Object Lock yang dikonfigurasi dalam Governance mode dengan masa retensi 7 tahun.' },
      { en: 'S3 Lifecycle rule transitioning objects to S3 Glacier Deep Archive.', id: 'Aturan S3 Lifecycle yang memindahkan objek ke S3 Glacier Deep Archive.' },
      { en: 'S3 Object Lock in Compliance mode with seven-year retention', id: 'S3 Object Lock mode Compliance dengan retensi tujuh tahun' }
    ],
    answer: 3,
    why: {
      en: 'Compliance mode prevents even root from deleting a protected version or shortening retention. New versions can still be written.',
      id: 'Mode Compliance mencegah root sekalipun menghapus versi terlindungi atau mempersingkat retensi. Versi baru tetap bisa dibuat.'
    },
    wrong: [
      { en: 'The root user or an administrator can still modify the bucket policy and delete object versions.', id: 'Root user atau administrator masih bisa mengubah bucket policy lalu menghapus versi objek.' },
      { en: 'Governance mode allows users with special s3:BypassGovernanceRetention permissions to override retention or delete objects.', id: 'Governance mode masih memungkinkan user dengan izin khusus s3:BypassGovernanceRetention menghapus atau mengubah retensi.' },
      { en: 'Moving objects to Glacier Deep Archive lowers storage cost but does not prevent deletion.', id: 'Memindahkan ke Glacier Deep Archive hanya menghemat biaya, tidak mencegah penghapusan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['root user', 'root user', 'Tanpa bypass'],
      ['protected object version', 'versi objek terlindungi', 'WORM per versi']
    ],
    tip: {
      en: 'Root restrictions point to compliance mode.',
      id: 'Larangan bagi root mengarah ke mode Compliance.'
    }
  },
  {
    id: 'saa-d1-36',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html',
    q: {
      en: 'A retail company collects customer feedback files from multiple business units into a central Amazon S3 data lake. The privacy team must automatically scan all S3 buckets to discover accidentally uploaded Personally Identifiable Information (PII) such as credit card numbers and national IDs, and route findings to AWS Security Hub. Which AWS service should be enabled?',
      id: 'Sebuah perusahaan ritel mengumpulkan file masukan pelanggan dari banyak unit bisnis ke data lake Amazon S3 terpusat. Tim privasi harus memindai semua bucket S3 secara otomatis untuk menemukan Personally Identifiable Information (PII) yang tak sengaja terunggah seperti nomor kartu kredit dan KTP, lalu mengirim temuannya ke AWS Security Hub. Layanan AWS mana yang harus diaktifkan?'
    },
    options: [
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'AWS Config', id: 'AWS Config' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching to automatically discover, classify, and report sensitive data and PII stored in Amazon S3 buckets, integrating natively with Security Hub and EventBridge.',
      id: 'Amazon Macie memakai machine learning dan pencocokan pola untuk secara otomatis menemukan, mengklasifikasikan, serta melaporkan data sensitif/PII di bucket Amazon S3, terintegrasi langsung dengan Security Hub dan EventBridge.'
    },
    wrong: [
      { en: 'GuardDuty detects malicious threats and anomalous API/network behavior rather than scanning S3 object contents for PII.', id: 'GuardDuty mendeteksi ancaman dan perilaku janggal, bukan memindai isi objek S3 untuk mencari PII.' },
      { en: 'Inspector scans EC2, ECR images, and Lambda functions for software CVE vulnerabilities.', id: 'Inspector memindai kerentanan CVE software di EC2, ECR, dan Lambda.' },
      { en: '', id: '' },
      { en: 'AWS Config evaluates resource configuration settings (such as bucket encryption or public access), not the PII content inside files.', id: 'AWS Config memeriksa konfigurasi resource, bukan isi PII di dalam file.' }
    ],
    keywords: [
      ['scan all S3 buckets to discover', 'memindai semua bucket S3 secara otomatis untuk menemukan', 'Ciri khas Amazon Macie'],
      ['Personally Identifiable Information (PII)', 'Personally Identifiable Information (PII)', 'Pilih Amazon Macie']
    ],
    tip: {
      en: 'Discover sensitive data / PII inside Amazon S3 → Amazon Macie',
      id: 'Temukan data sensitif / PII di dalam Amazon S3 → Amazon Macie'
    }
  },
  {
    id: 'saa-d1-37',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html',
    q: {
      en: 'An application role in Account A can read a bucket in Account B but downloads fail on SSE-KMS objects. CloudTrail shows denied Decrypt requests against a customer managed key in B. Without using grants, which policies must allow decryption for direct access?',
      id: 'Role aplikasi di Akun A bisa membaca bucket di Akun B tapi gagal mengunduh objek SSE-KMS. CloudTrail mencatat Decrypt ditolak pada key kelolaan pelanggan di B. Tanpa KMS grant, policy mana yang harus mengizinkan dekripsi untuk akses langsung?'
    },
    options: [
      { en: 'Bucket policy in B and role policy in A', id: 'Policy bucket di B dan policy role di A' },
      { en: 'Role policy in A and key policy in B', id: 'Policy role di A dan policy key di B' },
      { en: 'Key policy in B and bucket policy in B', id: 'Policy key di B dan policy bucket di B' },
      { en: 'Role trust policy in A and key policy in B', id: 'Trust policy role di A dan policy key di B' }
    ],
    answer: 1,
    why: {
      en: 'The owner authorizes cross-account key use, and the caller\'s identity policy must also allow kms:Decrypt.',
      id: 'Pemilik key mengizinkan akses lintas akun dan identity policy pemanggil juga harus mengizinkan kms:Decrypt.'
    },
    wrong: [
      { en: 'The key owner has not authorized access.', id: 'Izin pemilik key belum ada.' },
      { en: '', id: '' },
      { en: 'The calling role lacks an IAM grant for KMS.', id: 'Role pemanggil belum mendapat izin IAM untuk KMS.' },
      { en: 'Trust governs role assumption, not API actions by the role.', id: 'Trust mengatur siapa yang bisa mengambil role, bukan aksi API role.' }
    ],
    keywords: [
      ['Decrypt', 'Decrypt', 'Periksa KMS'],
      ['direct access', 'akses langsung', 'Izin di kedua akun']
    ],
    tip: {
      en: 'A successful bucket read does not imply KMS permissions.',
      id: 'Berhasil membaca bucket belum berarti punya izin KMS.'
    }
  },
  {
    id: 'saa-d1-38',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html',
    q: {
      en: 'A company already copies backups into an isolated AWS Backup vault. After a review period, even administrators of the backup account must be unable to delete recovery points early or remove the retention control. What should the company configure?',
      id: 'Perusahaan sudah menyalin backup ke vault AWS Backup terisolasi. Setelah masa tinjauan, admin akun backup sekalipun tidak boleh bisa menghapus recovery point lebih awal atau mencabut kontrol retensi. Apa yang harus diatur?'
    },
    options: [
      { en: 'Vault Lock in compliance mode', id: 'Vault Lock mode compliance' },
      { en: 'Vault Lock in governance mode', id: 'Vault Lock mode governance' },
      { en: 'A vault access policy denying deletion', id: 'Policy akses vault yang menolak penghapusan' },
      { en: 'A backup plan with a retention period', id: 'Backup plan dengan masa retensi' }
    ],
    answer: 0,
    why: {
      en: 'After the grace period a compliance lock cannot be changed or removed. Recovery points remain until their retention ends.',
      id: 'Setelah masa tenggang, kunci compliance tidak bisa diubah atau dicabut. Recovery point bertahan sampai retensinya selesai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Privileged users can remove a governance lock.', id: 'User berizin bisa mencabut kunci governance.' },
      { en: 'An administrator can change the policy.', id: 'Admin bisa mengubah policy.' },
      { en: 'A schedule alone does not prevent early deletion.', id: 'Jadwal saja tidak mencegah penghapusan dini.' }
    ],
    keywords: [
      ['review period', 'masa tinjauan', 'Masa tenggang'],
      ['even administrators', 'admin akun backup sekalipun', 'Compliance']
    ],
    tip: {
      en: 'Check whether the lock itself can be removed.',
      id: 'Cek apakah kuncinya sendiri bisa dicabut.'
    }
  },
  {
    id: 'saa-d1-39',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html',
    q: {
      en: 'A company has an unencrypted RDS for MySQL instance. It needs a new encrypted instance with the same data and a customer managed KMS key. Writes can stop during the migration. Which snapshot procedure meets these requirements?',
      id: 'Perusahaan punya instance RDS for MySQL tanpa enkripsi. Tim butuh instance baru terenkripsi dengan data sama dan KMS key kelolaan pelanggan. Penulisan bisa dihentikan selama migrasi. Prosedur snapshot mana yang sesuai?'
    },
    options: [
      { en: 'Restore the original snapshot and require TLS on the new instance.', id: 'Pulihkan snapshot asli dan wajibkan TLS di instance baru.' },
      { en: 'Copy the snapshot using the default AWS managed RDS key and restore it.', id: 'Salin snapshot dengan key RDS default kelolaan AWS lalu pulihkan.' },
      { en: 'Restore the original snapshot and encrypt a subsequent snapshot copy.', id: 'Pulihkan snapshot asli lalu enkripsi salinan snapshot berikutnya.' },
      { en: 'Copy the snapshot using the customer key and restore the encrypted copy.', id: 'Salin snapshot dengan key pelanggan lalu pulihkan salinan terenkripsi.' }
    ],
    answer: 3,
    why: {
      en: 'Select the customer key when copying the snapshot. Restoring that copy creates encrypted storage for the replacement instance.',
      id: 'Pilih key pelanggan saat menyalin snapshot. Memulihkan salinan itu menghasilkan storage terenkripsi untuk instance pengganti.'
    },
    wrong: [
      { en: 'TLS protects connections.', id: 'TLS melindungi koneksi.' },
      { en: 'The key must be customer managed.', id: 'Key harus dikelola pelanggan.' },
      { en: 'A later copy leaves the restored instance unchanged.', id: 'Salinan berikutnya tidak mengubah instance hasil pemulihan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['unencrypted', 'tanpa enkripsi', 'Buat salinan'],
      ['customer managed', 'kelolaan pelanggan', 'Pilih key sendiri']
    ],
    tip: {
      en: 'Encrypt the copy before restoring it.',
      id: 'Enkripsi salinan sebelum memulihkannya.'
    }
  },
  {
    id: 'saa-d1-40',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html',
    q: {
      en: 'A hospital is reviewing its cloud provider. Auditors need downloadable third-party reports on AWS controls, including SOC reports and ISO certifications. They already have the hospital\'s own configuration history. Which service provides the missing documents?',
      id: 'Rumah sakit mengevaluasi penyedia cloud. Auditor butuh laporan pihak ketiga yang bisa diunduh tentang kontrol AWS, termasuk laporan SOC dan sertifikasi ISO. Riwayat konfigurasi rumah sakit sudah ada. Layanan mana yang menyediakan dokumen sisanya?'
    },
    options: [
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS Security Hub', id: 'AWS Security Hub' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' }
    ],
    answer: 2,
    why: {
      en: 'Artifact provides independent compliance reports about AWS infrastructure and services.',
      id: 'Artifact menyediakan laporan kepatuhan independen tentang infrastruktur dan layanan AWS.'
    },
    wrong: [
      { en: 'Config tracks customer resource configurations.', id: 'Config melacak konfigurasi resource pelanggan.' },
      { en: 'Security Hub collects findings on workloads.', id: 'Security Hub mengumpulkan temuan workload.' },
      { en: '', id: '' },
      { en: 'CloudTrail records account activity.', id: 'CloudTrail mencatat aktivitas akun.' }
    ],
    keywords: [
      ['AWS controls', 'kontrol AWS', 'Audit penyedia'],
      ['SOC reports', 'laporan SOC', 'Unduh dari Artifact']
    ],
    tip: {
      en: 'Identify whose controls the auditors are reviewing.',
      id: 'Cek kontrol milik siapa yang diaudit.'
    }
  },

  // ===================== DOMAIN 2: Design Resilient Architectures (35 questions) =====================
  {
    id: 'saa-d2-01',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html',
    q: {
      en: 'An online ticket platform experiences unpredictable 20x surges in booking requests during concert launches. Currently, the web tier calls the order-processing EC2 backend synchronously, causing timeouts and dropped orders whenever the backend cannot keep up. How should a solutions architect decouple these tiers for maximum resilience with the LEAST operational overhead?',
      id: 'Sebuah platform tiket online mengalami lonjakan request pemesanan 20x lipat tak terduga saat peluncuran konser. Saat ini web tier memanggil backend pemroses pesanan EC2 secara sinkron, menyebabkan timeout dan pesanan hilang saat backend kewalahan. Bagaimana cara memisahkan (decouple) kedua tier ini agar paling tangguh dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Use ALB request counts to scale the synchronous backend.', id: 'Skalakan backend sinkron berdasarkan jumlah permintaan ALB.' },
      { en: 'Buffer orders in SQS and scale workers by backlog per instance.', id: 'Tampung pesanan di SQS dan skalakan worker berdasarkan backlog per instance.' },
      { en: 'Run a replicated ActiveMQ cluster on EC2 between the tiers.', id: 'Jalankan cluster ActiveMQ bereplikasi di EC2 di antara kedua tier.' },
      { en: 'Send orders directly to worker HTTP endpoints through SNS.', id: 'Kirim pesanan langsung ke endpoint HTTP worker lewat SNS.' }
    ],
    answer: 1,
    why: {
      en: 'SQS buffers bursts while workers pull jobs at their own rate. Backlog per instance accounts for available processing capacity.',
      id: 'SQS menampung lonjakan sambil worker mengambil tugas sesuai kemampuannya. Backlog per instance memperhitungkan kapasitas yang tersedia.'
    },
    wrong: [
      { en: 'Requests still wait for processing.', id: 'Permintaan masih menunggu pemrosesan.' },
      { en: '', id: '' },
      { en: 'Managing brokers adds operational work.', id: 'Mengelola broker menambah pekerjaan.' },
      { en: 'Push delivery lacks a worker-controlled backlog.', id: 'Pengiriman push tidak menyediakan antrean yang ditarik worker.' }
    ],
    keywords: [
      ['20x', '20x', 'Tampung lonjakan'],
      ['synchronously', 'secara sinkron', 'Pisahkan dengan antrean']
    ],
    tip: {
      en: 'Let workers pull orders when ready.',
      id: 'Biarkan worker mengambil pesanan saat siap.'
    }
  },
  {
    id: 'saa-d2-02',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html',
    q: {
      en: 'A ledger uses idempotent workers. It needs Amazon SQS to preserve arrival order within each account while allowing different accounts to run concurrently. Transactions for one account can come from several branches. Which queue configuration meets both requirements?',
      id: 'Buku besar memakai worker idempoten. Amazon SQS harus menjaga urutan kedatangan per akun sambil memproses akun berbeda secara paralel. Transaksi satu akun bisa datang dari beberapa cabang. Konfigurasi antrean mana yang sesuai?'
    },
    options: [
      { en: 'FIFO with one message group per branch', id: 'FIFO dengan satu grup pesan per cabang' },
      { en: 'Standard with the account ID as a message attribute', id: 'Standard dengan ID akun sebagai atribut pesan' },
      { en: 'FIFO with a single group for the ledger', id: 'FIFO dengan satu grup untuk seluruh buku besar' },
      { en: 'FIFO with one message group per account', id: 'FIFO dengan satu grup pesan per akun' }
    ],
    answer: 3,
    why: {
      en: 'A FIFO group serializes delivery within one account. Other groups can progress independently.',
      id: 'Grup FIFO menjaga urutan pengiriman satu akun. Grup lain bisa berjalan sendiri.'
    },
    wrong: [
      { en: 'Branches split one account across groups.', id: 'Cabang memisahkan satu akun ke beberapa grup.' },
      { en: 'A Standard queue does not guarantee order.', id: 'Antrean Standard tidak menjamin urutan.' },
      { en: 'One group serializes unrelated accounts.', id: 'Satu grup memaksa akun berbeda mengantre.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['within each account', 'per akun', 'Tentukan grup'],
      ['concurrently', 'secara paralel', 'Pisahkan grup']
    ],
    tip: {
      en: 'Group by the entity that requires order.',
      id: 'Kelompokkan berdasarkan entitas yang perlu urutan.'
    }
  },
  {
    id: 'saa-d2-03',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html',
    q: {
      en: 'An image-processing worker polls an Amazon SQS queue. Each large image takes up to 90 seconds to process, while the queue Visibility Timeout is still at the default 30 seconds. As a result, images are processed multiple times concurrently, and malformed files loop endlessly blocking workers. Which two changes fix both issues?',
      id: 'Sebuah worker pemroses gambar mengambil pesan dari antrean Amazon SQS. Setiap gambar besar butuh hingga 90 detik untuk diproses, sedangkan Visibility Timeout antrean masih di default 30 detik. Akibatnya gambar diproses berulang kali bersamaan, dan file rusak terus berputar tanpa henti. Dua perubahan mana yang memperbaiki kedua masalah ini?'
    },
    options: [
      { en: 'Extend visibility to 120 seconds and configure a dead-letter queue.', id: 'Naikkan visibilitas ke 120 detik dan atur dead-letter queue.' },
      { en: 'Keep visibility at 30 seconds and configure a dead-letter queue.', id: 'Pertahankan 30 detik dan atur dead-letter queue.' },
      { en: 'Extend visibility to 120 seconds and enable long polling.', id: 'Naikkan visibilitas ke 120 detik dan aktifkan long polling.' },
      { en: 'Increase message retention and enable long polling.', id: 'Tambah retensi pesan dan aktifkan long polling.' }
    ],
    answer: 0,
    why: {
      en: 'Cover normal processing with the timeout and redrive repeatedly failing messages to a DLQ. Keep workers idempotent because duplicate delivery remains possible.',
      id: 'Pastikan timeout cukup untuk proses normal dan arahkan pesan yang berulang kali gagal ke DLQ. Worker tetap perlu idempoten karena pengiriman ganda masih mungkin.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A healthy job can outlast that window.', id: 'Tugas normal bisa melebihi waktu itu.' },
      { en: 'Polling does not isolate bad files.', id: 'Polling tidak memisahkan file rusak.' },
      { en: 'Neither setting extends the processing window.', id: 'Keduanya tidak memperpanjang waktu proses.' }
    ],
    keywords: [
      ['90 seconds', '90 detik', 'Lebihi waktu proses'],
      ['malformed files', 'file rusak', 'Pisahkan ke DLQ']
    ],
    tip: {
      en: 'Separate slow jobs from persistent failures.',
      id: 'Pisahkan tugas lambat dan kegagalan berulang.'
    }
  },
  {
    id: 'saa-d2-04',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html',
    q: {
      en: 'When a customer places an order on an e-commerce site, three independent microservices—Billing, Inventory, and Shipping Analytics—must each receive a copy of the order event and process it asynchronously at their own pace without losing messages if one service is temporarily down. Which messaging pattern should the architect implement?',
      id: 'Saat pelanggan memesan di situs e-commerce, tiga microservice independen—Billing, Inventory, dan Shipping Analytics—masing-masing harus menerima salinan event pesanan dan memprosesnya secara asinkron sesuai kecepatan sendiri tanpa kehilangan pesan jika satu layanan sempat mati. Pola messaging mana yang harus diterapkan?'
    },
    options: [
      { en: 'Let all three services compete for messages on one SQS queue.', id: 'Biarkan tiga layanan berebut pesan di satu antrean SQS.' },
      { en: 'Subscribe one shared worker queue to an SNS topic.', id: 'Hubungkan satu antrean worker bersama ke topik SNS.' },
      { en: 'Subscribe one SQS queue per service to an SNS topic.', id: 'Hubungkan satu antrean SQS per layanan ke topik SNS.' },
      { en: 'Route each order to one of three queues by order ID.', id: 'Arahkan tiap pesanan ke satu dari tiga antrean berdasarkan ID pesanan.' }
    ],
    answer: 2,
    why: {
      en: 'SNS fans out a copy to each queue. Each service drains its own backlog after an outage.',
      id: 'SNS mengirim salinan ke tiap antrean. Setiap layanan memproses antreannya sendiri setelah pulih.'
    },
    wrong: [
      { en: 'Competing workers divide the work.', id: 'Worker berbagi tugas.' },
      { en: 'A single subscription gets one stream of copies.', id: 'Satu langganan mendapat satu aliran salinan.' },
      { en: '', id: '' },
      { en: 'Partitioning sends each event to only one service.', id: 'Partisi mengirim tiap event ke satu layanan saja.' }
    ],
    keywords: [
      ['each receive a copy', 'masing-masing harus menerima salinan', 'Fan-out'],
      ['own pace', 'kecepatan sendiri', 'Antrean terpisah']
    ],
    tip: {
      en: 'One copy per independent backlog needs fan-out.',
      id: 'Gunakan fan-out agar tiap antrean mendapat salinan.'
    }
  },
  {
    id: 'saa-d2-05',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-saas.html',
    q: {
      en: 'A company wants to trigger different downstream workflows whenever support tickets are updated in Zendesk (a third-party SaaS partner) and whenever specific custom application events occur, routing messages based on JSON attributes without writing custom webhook polling servers. Which AWS service is BEST suited for this?',
      id: 'Sebuah perusahaan ingin memicu workflow hilir berbeda setiap kali tiket dukungan diperbarui di Zendesk (mitra SaaS pihak ketiga) serta saat muncul event aplikasi kustom tertentu, dengan merutekan pesan berdasarkan atribut JSON tanpa menulis server webhook polling sendiri. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' },
      { en: 'Amazon SNS', id: 'Amazon SNS' },
      { en: 'Amazon Kinesis Data Streams', id: 'Amazon Kinesis Data Streams' }
    ],
    answer: 0,
    why: {
      en: 'Use a partner event bus for Zendesk and rules matching event content to select workflow targets.',
      id: 'Gunakan partner event bus untuk Zendesk dan aturan berdasarkan isi event untuk memilih tujuan workflow.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AppFlow transfers records between applications.', id: 'AppFlow memindahkan record antar aplikasi.' },
      { en: 'SNS filters publications but lacks a native partner event bus.', id: 'SNS menyaring publikasi tanpa partner event bus bawaan.' },
      { en: 'A stream requires producers and consumer processing.', id: 'Stream perlu produsen dan pemrosesan konsumen.' }
    ],
    keywords: [
      ['SaaS partner', 'mitra SaaS', 'Partner bus'],
      ['JSON attributes', 'atribut JSON', 'Pola event']
    ],
    tip: {
      en: 'Look for partner events plus routing rules.',
      id: 'Cari event mitra dan aturan routing.'
    }
  },
  {
    id: 'saa-d2-06',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html',
    q: {
      en: 'An enterprise is migrating a legacy Java logistics application to AWS under a tight deadline. The application communicates between modules using standard JMS and AMQP protocols via an on-premises ActiveMQ broker, and the codebase cannot be rewritten to use proprietary AWS SDK APIs. Which managed AWS service should replace the self-managed broker?',
      id: 'Sebuah perusahaan memigrasikan aplikasi logistik Java legacy ke AWS dengan tenggat ketat. Aplikasi berkomunikasi antar modul memakai protokol standar JMS dan AMQP lewat broker ActiveMQ on-premises, dan kode tidak bisa ditulis ulang untuk memakai API SDK AWS. Layanan terkelola AWS mana yang harus menggantikan broker tersebut?'
    },
    options: [
      { en: 'Amazon SQS Standard', id: 'Amazon SQS Standard' },
      { en: 'Amazon SNS', id: 'Amazon SNS' },
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'Amazon MQ', id: 'Amazon MQ' }
    ],
    answer: 3,
    why: {
      en: 'Amazon MQ is a managed message broker for Apache ActiveMQ and RabbitMQ that supports industry-standard protocols (JMS, AMQP, MQTT, STOMP, OpenWire), letting legacy apps migrate with minimal or zero code changes.',
      id: 'Amazon MQ adalah message broker terkelola untuk Apache ActiveMQ dan RabbitMQ yang mendukung protokol standar (JMS, AMQP, MQTT, STOMP, OpenWire), sehingga aplikasi legacy bisa migrasi tanpa menulis ulang kode.'
    },
    wrong: [
      { en: 'Amazon SQS uses proprietary AWS HTTPS APIs and requires rewriting AMQP/JMS broker integration code.', id: 'Amazon SQS memakai API AWS tersendiri sehingga memaksa penulisan ulang kode broker JMS/AMQP.' },
      { en: 'SNS does not speak native AMQP/JMS broker protocols.', id: 'SNS tidak mendukung protokol broker native AMQP/JMS.' },
      { en: 'EventBridge is a serverless JSON event bus, not a JMS/AMQP broker.', id: 'EventBridge adalah event bus JSON serverless, bukan broker JMS/AMQP.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['standard JMS and AMQP protocols via an on-premises ActiveMQ broker', 'protokol standar JMS dan AMQP lewat broker ActiveMQ on-premises', 'Pilih Amazon MQ'],
      ['codebase cannot be rewritten', 'kode tidak bisa ditulis ulang', 'Amazon MQ menggantikan broker on-premises langsung']
    ],
    tip: {
      en: 'Legacy app using JMS, AMQP, MQTT, ActiveMQ/RabbitMQ without code rewrite → Amazon MQ (not SQS/SNS).',
      id: 'Aplikasi legacy pakai JMS, AMQP, MQTT, ActiveMQ/RabbitMQ tanpa ubah kode → Amazon MQ (bukan SQS/SNS).'
    }
  },
  {
    id: 'saa-d2-07',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html',
    q: {
      en: 'An insurance claims workflow involves document extraction, fraud scoring, a manual adjuster approval pause that can wait up to 14 days for human sign-off, and automated payout with exact audit history and guaranteed single execution. Which AWS orchestration option should the architect select?',
      id: 'Sebuah alur klaim asuransi melibatkan ekstraksi dokumen, penilaian fraud, jeda persetujuan manual penilai yang bisa menunggu hingga 14 hari untuk tanda tangan manusia, serta pembayaran otomatis dengan riwayat audit lengkap dan jaminan eksekusi tepat sekali. Opsi orkestrasi AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'A Lambda function with synchronous invocation', id: 'Fungsi Lambda dengan pemanggilan sinkron' },
      { en: 'A Step Functions Standard workflow with callback', id: 'Workflow Step Functions Standard dengan callback' },
      { en: 'An asynchronous Step Functions Express workflow', id: 'Workflow Step Functions Express asinkron' },
      { en: 'A synchronous Step Functions Express workflow', id: 'Workflow Step Functions Express sinkron' }
    ],
    answer: 1,
    why: {
      en: 'A Standard workflow can pause for a task token and retain execution history. Make the payout idempotent if retries are configured.',
      id: 'Workflow Standard bisa menunggu task token dan menyimpan riwayat eksekusi. Buat pembayaran idempoten jika ada retry.'
    },
    wrong: [
      { en: 'A single invocation cannot wait two weeks.', id: 'Satu eksekusi tidak bisa menunggu dua minggu.' },
      { en: '', id: '' },
      { en: 'Express lacks callback tasks.', id: 'Express tidak mendukung tugas callback.' },
      { en: 'Synchronous Express also has a five-minute limit.', id: 'Express sinkron juga dibatasi lima menit.' }
    ],
    keywords: [
      ['14 days', '14 hari', 'Standard'],
      ['manual', 'manual', 'Callback']
    ],
    tip: {
      en: 'Human approval needs a durable wait.',
      id: 'Persetujuan manusia perlu mekanisme tunggu yang tahan lama.'
    }
  },
  {
    id: 'saa-d2-08',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html',
    q: {
      en: 'A telemetry pipeline starts a large number of three-second validation workflows from events. Each step is idempotent. The producer should continue immediately and the team prefers billing by requests and duration over per-state charges. Which execution model fits?',
      id: 'Pipeline telemetri memulai banyak workflow validasi tiga detik dari event. Tiap langkah idempoten. Produsen harus langsung lanjut dan tim memilih tagihan berdasarkan permintaan serta durasi ketimbang per transisi state. Model eksekusi mana yang cocok?'
    },
    options: [
      { en: 'Step Functions Standard', id: 'Step Functions Standard' },
      { en: 'Step Functions Synchronous Express', id: 'Step Functions Synchronous Express' },
      { en: 'Step Functions Asynchronous Express', id: 'Step Functions Asynchronous Express' },
      { en: 'Step Functions Standard with callback tasks', id: 'Step Functions Standard dengan tugas callback' }
    ],
    answer: 2,
    why: {
      en: 'Asynchronous Express returns after accepting the execution and bills by executions, duration and memory. Idempotency handles possible repeats.',
      id: 'Express asinkron langsung merespons setelah menerima eksekusi. Biaya mengikuti jumlah eksekusi, durasi dan memori. Idempotensi menangani pengulangan.'
    },
    wrong: [
      { en: 'Standard bills by state transition.', id: 'Standard menagih per transisi state.' },
      { en: 'Synchronous calls wait for results.', id: 'Panggilan sinkron menunggu hasil.' },
      { en: '', id: '' },
      { en: 'Callbacks still use Standard pricing.', id: 'Callback tetap memakai tarif Standard.' }
    ],
    keywords: [
      ['idempotent', 'idempoten', 'Aman diulang'],
      ['continue immediately', 'langsung lanjut', 'Asinkron']
    ],
    tip: {
      en: 'Check whether the caller waits for a result.',
      id: 'Cek apakah pemanggil menunggu hasil.'
    }
  },
  {
    id: 'saa-d2-09',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/tasks-scheduled-eventbridge-scheduler.html',
    q: {
      en: 'A data team runs a standalone ECS task for Python ETL every hour that processes large genomics files and takes 40 minutes to complete. They want a serverless compute option with the LEAST operational overhead and no EC2 instances to patch or manage. Which service should they choose?',
      id: 'Sebuah tim data menjalankan task ECS mandiri untuk ETL Python setiap jam untuk memproses file genomik besar yang butuh waktu 40 menit. Mereka menginginkan opsi komputasi serverless dengan beban operasional PALING kecil tanpa instance EC2 untuk di-patch atau dikelola. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'Schedule a single standard Lambda invocation per file.', id: 'Jadwalkan satu pemanggilan Lambda standar per file.' },
      { en: 'Schedule an ECS task on Fargate with EventBridge Scheduler.', id: 'Jadwalkan task ECS di Fargate lewat EventBridge Scheduler.' },
      { en: 'Schedule an ECS task on an EC2 Auto Scaling group.', id: 'Jadwalkan task ECS di Auto Scaling group EC2.' },
      { en: 'Run an hourly cron job on a dedicated EC2 container host.', id: 'Jalankan cron per jam di host container EC2 khusus.' }
    ],
    answer: 1,
    why: {
      en: 'Scheduler starts the Fargate task on time without a permanent worker or a fleet of customer-managed hosts.',
      id: 'Scheduler memulai task Fargate sesuai waktu tanpa worker permanen atau armada host kelolaan pelanggan.'
    },
    wrong: [
      { en: 'A standard Lambda invocation cannot run for 40 minutes.', id: 'Pemanggilan Lambda standar tidak bisa berjalan 40 menit.' },
      { en: '', id: '' },
      { en: 'The team still manages hosts.', id: 'Tim masih mengelola host.' },
      { en: 'The dedicated host needs patching.', id: 'Host khusus perlu patch.' }
    ],
    keywords: [
      ['every hour', 'setiap jam', 'Scheduler'],
      ['40 minutes', '40 menit', 'Task Fargate']
    ],
    tip: {
      en: 'Look for a scheduled long-running container.',
      id: 'Cari container terjadwal berdurasi panjang.'
    }
  },
  {
    id: 'saa-d2-10',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html',
    q: {
      en: 'A checkout API built with Amazon API Gateway and AWS Lambda (Java runtime) normally responds in 80 ms, but experiences 2.5-second latency spikes whenever traffic scales up after quiet periods. Business stakeholders require consistent sub-200 ms response times even during sudden morning traffic surges. Which setting keeps execution environments initialized ahead of the surge?',
      id: 'Sebuah API checkout yang dibangun memakai Amazon API Gateway dan AWS Lambda (runtime Java) biasanya merespons dalam 80 ms, namun mengalami lonjakan latensi 2,5 detik setiap kali traffic naik setelah periode sepi. Pemangku kepentingan mewajibkan respons konsisten di bawah 200 ms bahkan saat lonjakan pagi mendadak. Pengaturan mana yang menjaga lingkungan eksekusi sudah siap sebelum lonjakan?'
    },
    options: [
      { en: 'Increase Lambda Reserved Concurrency to 500.', id: 'Naikkan Lambda Reserved Concurrency menjadi 500.' },
      { en: 'Enable Lambda SnapStart on a supported version.', id: 'Aktifkan Lambda SnapStart di versi yang didukung.' },
      { en: 'Increase the Lambda ephemeral /tmp storage from 512 MB to 10 GB.', id: 'Naikkan penyimpanan sementara /tmp Lambda dari 512 MB menjadi 10 GB.' },
      { en: 'Schedule provisioned concurrency before peak traffic.', id: 'Jadwalkan provisioned concurrency sebelum jam sibuk.' }
    ],
    answer: 3,
    why: {
      en: 'Provisioned concurrency prepares environments before requests arrive. Size it for the expected surge and measure end-to-end latency.',
      id: 'Provisioned concurrency menyiapkan lingkungan sebelum permintaan tiba. Sesuaikan kapasitas dengan lonjakan dan ukur latensi ujung ke ujung.'
    },
    wrong: [
      { en: 'Reserved Concurrency reserves capacity from the account pool and caps maximum concurrency, but does NOT keep execution environments pre-warmed against cold starts.', id: 'Reserved Concurrency hanya memesan kuota dan membatasi konkurensi maksimum, TIDAK membuat environment tetap hangat untuk mencegah cold start.' },
      { en: 'SnapStart restores snapshots on demand instead of keeping a pool ready.', id: 'SnapStart memulihkan snapshot saat diminta, tanpa menjaga sekumpulan lingkungan tetap siap.' },
      { en: 'Increasing /tmp scratch space does not eliminate runtime initialization cold starts.', id: 'Menambah ruang disk /tmp tidak menghilangkan cold start inisialisasi runtime.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['initialized', 'sudah siap', 'Provisioned concurrency'],
      ['morning', 'pagi', 'Jadwalkan']
    ],
    tip: {
      en: 'Pre-initialization addresses startup latency.',
      id: 'Inisialisasi awal mengurangi latensi startup.'
    }
  },
  {
    id: 'saa-d2-11',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html',
    q: {
      en: 'A non-critical batch AWS Lambda function runs in the same AWS Region as mission-critical checkout Lambda functions. When a large S3 upload burst triggers thousands of concurrent invocations of the batch function, it consumes the entire account regional concurrency limit and throttles the checkout API. How can the architect isolate and cap the batch function?',
      id: 'Sebuah fungsi AWS Lambda batch non-kritis berjalan di Region AWS yang sama dengan fungsi Lambda checkout yang kritis. Saat lonjakan upload S3 memicu ribuan eksekusi bersamaan pada fungsi batch, kuota konkurensi regional akun habis dan menyebabkan API checkout terkena throttling. Bagaimana cara mengisolasi dan membatasi fungsi batch tersebut?'
    },
    options: [
      { en: 'Enable Lambda Provisioned Concurrency on the batch function.', id: 'Aktifkan Lambda Provisioned Concurrency pada fungsi batch.' },
      { en: 'Increase the batch function memory to 10,240 MB.', id: 'Naikkan memori fungsi batch menjadi 10.240 MB.' },
      { en: 'Set reserved concurrency on the batch function.', id: 'Atur reserved concurrency pada fungsi batch.' },
      { en: 'Request a higher account concurrency quota for the Region.', id: 'Minta kenaikan kuota konkurensi akun di Region itu.' }
    ],
    answer: 2,
    why: {
      en: 'Reserved concurrency sets a function-specific ceiling. Leave enough regional capacity for checkout.',
      id: 'Reserved concurrency memberi batas atas khusus fungsi. Sisakan kapasitas regional untuk checkout.'
    },
    wrong: [
      { en: 'Provisioned Concurrency pre-warms instances for low latency; it does not stop a function from scaling beyond that number and starving other functions.', id: 'Provisioned Concurrency hanya menghangatkan instance, tidak membatasi fungsi agar tidak melebihi kuota.' },
      { en: 'Increasing memory gives more CPU per invocation but does not cap how many concurrent executions the batch function can launch.', id: 'Menaikkan memori hanya menambah CPU per eksekusi, bukan membatasi jumlah eksekusi bersamaan.' },
      { en: '', id: '' },
      { en: 'Extra shared capacity leaves the batch function uncapped.', id: 'Kapasitas bersama tambahan tidak membatasi fungsi batch.' }
    ],
    keywords: [
      ['cap', 'membatasi', 'Reserved concurrency'],
      ['batch function', 'fungsi batch', 'Batasi sumber lonjakan']
    ],
    tip: {
      en: 'Cap the noisy function directly.',
      id: 'Batasi langsung fungsi pemicu lonjakan.'
    }
  },
  {
    id: 'saa-d2-12',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html',
    q: {
      en: 'A small startup is containerizing its Node.js microservices and wants to deploy them behind an Application Load Balancer with automatic scaling, task-level IAM roles, and ZERO EC2 host management, patching, or cluster capacity planning. Which container architecture is the MOST operationally efficient?',
      id: 'Sebuah startup kecil mengemas microservice Node.js ke container dan ingin men-deploy-nya di belakang Application Load Balancer dengan scaling otomatis, IAM role per task, dan NOL pengelolaan host EC2, patching, atau perencanaan kapasitas cluster. Arsitektur container mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Amazon ECS services on AWS Fargate with Service Auto Scaling', id: 'Layanan Amazon ECS di AWS Fargate dengan Service Auto Scaling' },
      { en: 'Amazon ECS with the EC2 launch type using manually managed Auto Scaling groups.', id: 'Amazon ECS dengan EC2 launch type memakai Auto Scaling group yang dikelola manual.' },
      { en: 'Amazon EKS running self-managed GPU worker nodes.', id: 'Amazon EKS yang menjalankan worker node GPU yang dikelola sendiri.' },
      { en: 'Self-managed Kubernetes installed on Amazon EC2 instances across two Availability Zones.', id: 'Kubernetes yang dikelola sendiri pada instance Amazon EC2 di dua Availability Zone.' }
    ],
    answer: 0,
    why: {
      en: 'Fargate supplies task infrastructure while ECS scales task count behind the ALB and assigns task roles.',
      id: 'Fargate menyediakan infrastruktur task sementara ECS mengatur jumlah task di belakang ALB dan memasang task role.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'ECS on EC2 launch type still requires patching AMIs and managing cluster EC2 capacity.', id: 'ECS dengan EC2 launch type tetap menuntut patching AMI dan pengelolaan kapasitas EC2.' },
      { en: 'EKS with self-managed GPU nodes adds Kubernetes complexity and unneeded hardware management.', id: 'EKS dengan worker node GPU mandiri menambah kerumitan Kubernetes dan pengelolaan server yang tak perlu.' },
      { en: 'Self-managed Kubernetes on EC2 has the highest operational burden.', id: 'Kubernetes mandiri di EC2 memiliki beban operasional paling berat.' }
    ],
    keywords: [
      ['task-level IAM roles', 'IAM role per task', 'ECS'],
      ['ZERO EC2 host management', 'NOL pengelolaan host EC2', 'Fargate']
    ],
    tip: {
      en: 'Scale tasks without maintaining hosts.',
      id: 'Skalakan task tanpa merawat host.'
    }
  },
  {
    id: 'saa-d2-13',
    domain: 2,
    task: '2.1',
    source: 'https://aws.amazon.com/caching/',
    q: {
      en: 'An online store runs a fleet of web servers in an EC2 Auto Scaling group behind an Application Load Balancer. Currently, shopping cart sessions are stored in local server memory, so whenever Auto Scaling scales in or replaces an unhealthy instance, shoppers lose their carts. How should a solutions architect redesign session management?',
      id: 'Sebuah toko online menjalankan armada web server dalam EC2 Auto Scaling group di belakang Application Load Balancer. Saat ini sesi keranjang belanja disimpan di memori lokal server, sehingga setiap kali Auto Scaling melakukan scale-in atau mengganti instance rusak, isi keranjang pembeli hilang. Bagaimana cara mendesain ulang manajemen sesi?'
    },
    options: [
      { en: 'Enable scale-in protection on active web instances.', id: 'Aktifkan proteksi scale-in di instance web aktif.' },
      { en: 'Enable duration-based stickiness on the ALB.', id: 'Aktifkan stickiness berbasis durasi di ALB.' },
      { en: 'Extend connection draining on the ALB target group.', id: 'Perpanjang waktu pengosongan koneksi target group ALB.' },
      { en: 'Move carts to a shared replicated ElastiCache store.', id: 'Pindahkan keranjang ke ElastiCache bersama dengan replikasi.' }
    ],
    answer: 3,
    why: {
      en: 'Any replacement server can retrieve a cart by session ID from the shared cache.',
      id: 'Server pengganti bisa mengambil keranjang berdasarkan ID sesi dari cache bersama.'
    },
    wrong: [
      { en: 'Unhealthy instances can still be replaced.', id: 'Instance rusak tetap bisa diganti.' },
      { en: 'Affinity ends when the target disappears.', id: 'Afinitas berakhir saat target hilang.' },
      { en: 'Draining preserves in-flight requests only.', id: 'Pengosongan menjaga permintaan yang sedang berjalan saja.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['local server memory', 'memori lokal server', 'Risiko kehilangan sesi'],
      ['replaces', 'mengganti', 'Simpan di luar server']
    ],
    tip: {
      en: 'Keep session state outside replaceable workers.',
      id: 'Simpan sesi di luar worker yang bisa diganti.'
    }
  },
  {
    id: 'saa-d2-14',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html',
    q: {
      en: 'A weather data company exposes a public REST API backed by AWS Lambda that serves hourly forecasts to thousands of mobile apps. The company needs per-client API key throttling, usage plans for paid tiers, and response caching for 5 minutes to reduce redundant Lambda invocations. Which AWS service should sit in front of Lambda?',
      id: 'Sebuah perusahaan data cuaca mengekspos REST API publik di depan AWS Lambda yang menyajikan prakiraan per jam ke ribuan aplikasi mobile. Perusahaan membutuhkan pembatasan (throttling) API key per klien, usage plans untuk paket berbayar, serta caching respons selama 5 menit untuk menekan pemanggilan Lambda berulang. Layanan AWS mana yang harus dipasang di depan Lambda?'
    },
    options: [
      { en: 'Amazon API Gateway REST API', id: 'Amazon API Gateway REST API' },
      { en: 'Amazon API Gateway HTTP API', id: 'Amazon API Gateway HTTP API' },
      { en: 'Amazon CloudFront distribution', id: 'Distribusi Amazon CloudFront' },
      { en: 'Application Load Balancer', id: 'Application Load Balancer' }
    ],
    answer: 0,
    why: {
      en: 'REST API usage plans apply best-effort throttling per API key. Stage caching can reuse forecasts for five minutes.',
      id: 'Usage plan REST API menerapkan throttling per API key secara best effort. Cache stage bisa memakai ulang prakiraan selama lima menit.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'HTTP APIs lack usage plans.', id: 'HTTP API tidak punya usage plan.' },
      { en: 'Edge caching alone lacks client usage plans.', id: 'Cache edge saja tidak menyediakan usage plan per klien.' },
      { en: 'ALB routes requests without API key quotas.', id: 'ALB merutekan permintaan tanpa kuota API key.' }
    ],
    keywords: [
      ['usage plans', 'usage plans', 'REST API'],
      ['5 minutes', '5 menit', 'TTL cache']
    ],
    tip: {
      en: 'Check which API type includes usage plans.',
      id: 'Cek jenis API yang punya usage plan.'
    }
  },
  {
    id: 'saa-d2-15',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/appsync/latest/devguide/aws-appsync-real-time-data.html',
    q: {
      en: 'A collaborative field-service mobile app needs to combine data from Amazon DynamoDB and Amazon Aurora into a single GraphQL endpoint, and push real-time job updates to connected devices through managed subscriptions. Which service fits BEST?',
      id: 'Sebuah aplikasi mobile kolaboratif petugas lapangan perlu menggabungkan data dari Amazon DynamoDB dan Amazon Aurora ke dalam satu endpoint GraphQL, dan mendorong pembaruan tugas secara real-time ke perangkat terhubung lewat subscription terkelola. Layanan mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon API Gateway REST API', id: 'Amazon API Gateway REST API' },
      { en: 'Application Load Balancer with WebSockets', id: 'Application Load Balancer dengan WebSockets' },
      { en: 'AWS AppSync', id: 'AWS AppSync' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' }
    ],
    answer: 2,
    why: {
      en: 'AppSync connects a GraphQL schema to data sources and pushes mutation results to subscribed clients.',
      id: 'AppSync menghubungkan skema GraphQL ke sumber data dan mengirim hasil mutasi ke klien yang berlangganan.'
    },
    wrong: [
      { en: 'API Gateway REST APIs lack managed GraphQL subscriptions.', id: 'REST API di API Gateway tidak menyediakan subscription GraphQL terkelola.' },
      { en: 'An ALB can route requests but does not resolve GraphQL fields.', id: 'ALB bisa merutekan permintaan tapi tidak memproses kolom GraphQL.' },
      { en: '', id: '' },
      { en: 'Amazon AppFlow transfers data between SaaS apps (like Salesforce) and AWS services, not mobile GraphQL APIs.', id: 'Amazon AppFlow mentransfer data antara aplikasi SaaS dan layanan AWS, bukan API GraphQL mobile.' }
    ],
    keywords: [
      ['GraphQL', 'GraphQL', 'AppSync'],
      ['subscriptions', 'subscription', 'Pembaruan langsung']
    ],
    tip: {
      en: 'Managed GraphQL subscriptions point to AppSync.',
      id: 'Subscription GraphQL terkelola mengarah ke AppSync.'
    }
  },
  {
    id: 'saa-d2-16',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html',
    q: {
      en: 'External retail partners upload daily inventory CSV files using legacy SFTP clients that cannot be updated to use the S3 API. Currently, the company maintains two EC2 SFTP servers manually. The company wants a highly available, fully managed SFTP solution that stores uploaded files directly in Amazon S3 with the LEAST operational overhead. What should the architect recommend?',
      id: 'Mitra ritel eksternal mengunggah file CSV inventaris harian memakai klien SFTP lama yang tidak bisa diubah untuk memakai API S3. Saat ini perusahaan merawat dua server SFTP di EC2 secara manual. Perusahaan menginginkan solusi SFTP terkelola penuh dan highly available yang langsung menyimpan file ke Amazon S3 dengan beban operasional PALING kecil. Apa yang harus direkomendasikan?'
    },
    options: [
      { en: 'Deploy an SFTP container on Amazon EKS backed by EBS.', id: 'Deploy container SFTP di Amazon EKS dengan backend EBS.' },
      { en: 'Use an AWS Transfer Family SFTP endpoint backed by S3.', id: 'Pakai endpoint SFTP AWS Transfer Family dengan penyimpanan S3.' },
      { en: 'Enable S3 Transfer Acceleration and ask partners to switch to HTTP PUT.', id: 'Aktifkan S3 Transfer Acceleration dan minta mitra beralih ke HTTP PUT.' },
      { en: 'Use AWS DataSync agents installed on each partner server.', id: 'Gunakan agen AWS DataSync yang dipasang di setiap server mitra.' }
    ],
    answer: 1,
    why: {
      en: 'Transfer Family accepts existing SFTP clients and writes to S3 without customer-managed servers.',
      id: 'Transfer Family menerima klien SFTP lama dan menulis ke S3 tanpa server kelolaan pelanggan.'
    },
    wrong: [
      { en: 'Running SFTP containers on EKS still adds cluster operational overhead and EBS is single-AZ.', id: 'Menjalankan SFTP di EKS tetap menambah beban pengelolaan cluster dan EBS hanya single-AZ.' },
      { en: '', id: '' },
      { en: 'Partners cannot change their legacy SFTP clients to HTTP PUT.', id: 'Klien SFTP legacy milik mitra tidak dapat diubah ke HTTP PUT.' },
      { en: 'DataSync requires installing agents on source infrastructure and is for bulk sync rather than external partner SFTP endpoints.', id: 'DataSync butuh pemasangan agen di sisi sumber dan bukan pengganti endpoint SFTP untuk mitra eksternal.' }
    ],
    keywords: [
      ['legacy SFTP clients', 'klien SFTP lama', 'Pertahankan protokol'],
      ['directly in Amazon S3', 'langsung menyimpan file ke Amazon S3', 'Backend S3']
    ],
    tip: {
      en: 'Keep SFTP at the boundary and S3 behind it.',
      id: 'Pakai SFTP di depan dan S3 di belakang.'
    }
  },
  {
    id: 'saa-d2-17',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html',
    q: {
      en: 'An image service writes incoming photos to S3. A short Lambda function creates thumbnails in a separate bucket. The team wants S3 to start the function directly after each successful upload without scanning the bucket. Which mechanism should it use?',
      id: 'Layanan gambar menyimpan foto masuk di S3. Fungsi Lambda singkat membuat thumbnail di bucket terpisah. Tim ingin S3 langsung memulai fungsi setelah setiap unggahan berhasil tanpa memindai bucket. Mekanisme mana yang sesuai?'
    },
    options: [
      { en: 'S3 Batch Operations with Lambda', id: 'S3 Batch Operations dengan Lambda' },
      { en: 'S3 ObjectCreated event notifications', id: 'Notifikasi event ObjectCreated S3' },
      { en: 'S3 Inventory reports and scheduled processing', id: 'Laporan S3 Inventory dan pemrosesan terjadwal' },
      { en: 'EventBridge Scheduler with a Lambda target', id: 'EventBridge Scheduler dengan target Lambda' }
    ],
    answer: 1,
    why: {
      en: 'Configure a Lambda destination on the source bucket. Keep output separate to avoid recursion and handle duplicate deliveries.',
      id: 'Atur tujuan Lambda di bucket asal. Pisahkan hasil untuk menghindari rekursi dan tangani pengiriman ganda.'
    },
    wrong: [
      { en: 'Batch jobs process a manifest.', id: 'Job batch memproses manifest.' },
      { en: '', id: '' },
      { en: 'Inventory is periodic.', id: 'Inventory dibuat berkala.' },
      { en: 'A schedule follows time, not uploads.', id: 'Jadwal mengikuti waktu, bukan unggahan.' }
    ],
    keywords: [
      ['each successful upload', 'setiap unggahan berhasil', 'ObjectCreated'],
      ['directly', 'langsung', 'Tujuan Lambda']
    ],
    tip: {
      en: 'Match the upload event instead of polling.',
      id: 'Pakai event unggah tanpa polling.'
    }
  },
  {
    id: 'saa-d2-18',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
    q: {
      en: 'A SaaS CRM runs on Amazon RDS for PostgreSQL. Every morning at 09:00, finance teams execute complex read-only reporting queries that slow down live customer transactions on the primary database. The architect needs to isolate reporting reads from production writes with minimal application changes. What is the BEST solution?',
      id: 'Sebuah SaaS CRM berjalan di Amazon RDS for PostgreSQL. Setiap pagi pukul 09:00, tim keuangan menjalankan query laporan read-only yang berat hingga memperlambat transaksi pelanggan aktif di database utama. Arsitek perlu memisahkan beban baca laporan dari transaksi tulis produksi dengan perubahan aplikasi minimal. Apa solusi TERBAIK?'
    },
    options: [
      { en: 'Convert to a Multi-AZ DB instance with one standby.', id: 'Ubah ke DB instance Multi-AZ dengan satu standby.' },
      { en: 'Increase provisioned IOPS on the existing instance.', id: 'Naikkan provisioned IOPS di instance yang ada.' },
      { en: 'Add RDS Proxy in front of the current primary.', id: 'Tambahkan RDS Proxy di depan primary sekarang.' },
      { en: 'Direct reports to an RDS read replica endpoint.', id: 'Arahkan laporan ke endpoint read replica RDS.' }
    ],
    answer: 3,
    why: {
      en: 'A separate replica executes reports independently of the writer. Confirm that reporting tolerates replication lag.',
      id: 'Replika terpisah menjalankan laporan secara mandiri. Pastikan laporan bisa menerima jeda replikasi.'
    },
    wrong: [
      { en: 'That standby cannot serve queries.', id: 'Standby itu tidak melayani query.' },
      { en: 'Faster storage leaves reads on the writer.', id: 'Storage lebih cepat tetap membebani writer dengan bacaan.' },
      { en: 'Pooling still sends work to the primary.', id: 'Pooling tetap mengirim tugas ke primary.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['read-only', 'read-only', 'Read replica'],
      ['isolate', 'memisahkan', 'Endpoint terpisah']
    ],
    tip: {
      en: 'Separate reporting compute from writes.',
      id: 'Pisahkan komputasi laporan dari penulisan.'
    }
  },
  {
    id: 'saa-d2-19',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html',
    q: {
      en: 'An order-entry web application uses an Amazon RDS for MySQL database in a single Availability Zone. During a recent AZ power event, the database became unavailable for 30 minutes while engineers restored a snapshot. Management mandates automatic failover with zero data loss (synchronous replication) if an AZ fails, without changing application connection strings. Which change meets this requirement?',
      id: 'Sebuah aplikasi input pesanan memakai database Amazon RDS for MySQL di satu Availability Zone. Saat terjadi gangguan listrik AZ baru-baru ini, database mati 30 menit saat engineer melakukan restore snapshot. Manajemen mewajibkan failover otomatis tanpa kehilangan data (replikasi sinkron) jika satu AZ gagal, tanpa mengubah connection string aplikasi. Perubahan mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Enable a Multi-AZ DB instance deployment with one standby.', id: 'Aktifkan deployment DB instance Multi-AZ dengan satu standby.' },
      { en: 'Increase the RDS automated backup retention period to 35 days.', id: 'Naikkan masa retensi backup otomatis RDS menjadi 35 hari.' },
      { en: 'Create an asynchronous replica in a different AZ.', id: 'Buat replika asinkron di AZ berbeda.' },
      { en: 'Deploy RDS Proxy across subnets in two different AZs.', id: 'Pasang RDS Proxy di subnet di dua AZ berbeda.' }
    ],
    answer: 0,
    why: {
      en: 'RDS maintains a synchronous standby in another AZ and redirects the existing endpoint on failover. Clients must reconnect.',
      id: 'RDS menjaga standby sinkron di AZ lain dan mengalihkan endpoint yang sama saat failover. Klien perlu menyambung ulang.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Longer backup retention helps historical recovery, not automatic zero-data-loss AZ failover.', id: 'Masa retensi backup lebih lama tidak memberi failover otomatis saat AZ mati.' },
      { en: 'A read replica needs promotion and can lag.', id: 'Read replica perlu dipromosikan dan bisa tertinggal.' },
      { en: 'The proxy cannot create a second database copy.', id: 'Proxy tidak membuat salinan database kedua.' }
    ],
    keywords: [
      ['synchronous replication', 'replikasi sinkron', 'Standby'],
      ['automatic failover', 'failover otomatis', 'Multi-AZ']
    ],
    tip: {
      en: 'Look for automatic promotion behind the same endpoint.',
      id: 'Cari promosi otomatis di balik endpoint yang sama.'
    }
  },
  {
    id: 'saa-d2-20',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html',
    q: {
      en: 'A payments team needs a managed MySQL-compatible database. The writer and its readers must share one cluster volume with copies across three Availability Zones. A reader should take over automatically after writer failure. Which deployment fits?',
      id: 'Tim pembayaran perlu database terkelola yang kompatibel dengan MySQL. Writer dan reader harus berbagi satu volume cluster dengan salinan di tiga Availability Zone. Reader perlu mengambil alih otomatis saat writer gagal. Deployment mana yang sesuai?'
    },
    options: [
      { en: 'RDS for MySQL with a single standby', id: 'RDS for MySQL dengan satu standby' },
      { en: 'RDS for MySQL Multi-AZ DB cluster', id: 'Cluster DB RDS for MySQL Multi-AZ' },
      { en: 'Aurora MySQL with Aurora Replicas', id: 'Aurora MySQL dengan Aurora Replica' },
      { en: 'RDS for MySQL with read replicas', id: 'RDS for MySQL dengan read replica' }
    ],
    answer: 2,
    why: {
      en: 'Aurora instances share the distributed cluster volume. An Aurora Replica can become the new writer.',
      id: 'Instance Aurora berbagi volume cluster terdistribusi. Aurora Replica bisa menjadi writer baru.'
    },
    wrong: [
      { en: 'The standby has separate storage.', id: 'Standby punya storage terpisah.' },
      { en: 'These instances replicate between separate storage volumes.', id: 'Instance ini mereplikasi antarvolume terpisah.' },
      { en: '', id: '' },
      { en: 'Ordinary replicas maintain their own data copies.', id: 'Replika biasa menyimpan salinan data sendiri.' }
    ],
    keywords: [
      ['share one cluster volume', 'berbagi satu volume cluster', 'Aurora'],
      ['take over', 'mengambil alih', 'Promosi reader']
    ],
    tip: {
      en: 'Shared cluster storage distinguishes Aurora.',
      id: 'Storage cluster bersama menjadi ciri Aurora.'
    }
  },
  {
    id: 'saa-d2-21',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html',
    q: {
      en: 'A serverless backend uses AWS Lambda functions that scale rapidly to thousands of concurrent executions during flash sales, all connecting to an Amazon RDS for PostgreSQL Multi-AZ database. During surges, the database runs out of available connections and takes nearly 60 seconds to recover during failover. Which managed component should the architect insert between Lambda and RDS?',
      id: 'Sebuah backend serverless memakai fungsi AWS Lambda yang naik cepat hingga ribuan eksekusi bersamaan saat flash sale, semuanya terhubung ke database Amazon RDS for PostgreSQL Multi-AZ. Saat lonjakan, database kehabisan koneksi dan butuh hampir 60 detik pulih saat failover. Komponen terkelola mana yang harus disisipkan di antara Lambda dan RDS?'
    },
    options: [
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'Amazon RDS Proxy', id: 'Amazon RDS Proxy' },
      { en: 'An RDS read replica', id: 'Read replica RDS' }
    ],
    answer: 2,
    why: {
      en: 'RDS Proxy reuses database connections between clients and can reconnect to a new writer during failover.',
      id: 'RDS Proxy memakai ulang koneksi database antarklien dan bisa terhubung ke writer baru saat failover.'
    },
    wrong: [
      { en: 'An application cache can offload reads but does not pool PostgreSQL connections.', id: 'Cache aplikasi mengurangi bacaan tapi tidak mengelola pool koneksi PostgreSQL.' },
      { en: 'DAX is an in-memory cache exclusively for Amazon DynamoDB, not PostgreSQL/RDS.', id: 'DAX adalah cache in-memory khusus Amazon DynamoDB, bukan PostgreSQL/RDS.' },
      { en: '', id: '' },
      { en: 'A replica serves read traffic without multiplexing connections to the writer.', id: 'Replika melayani baca tanpa menggabungkan koneksi ke writer.' }
    ],
    keywords: [
      ['available connections', 'koneksi', 'Pool koneksi'],
      ['failover', 'failover', 'Alihkan ke writer baru']
    ],
    tip: {
      en: 'A burst of short connections points to a proxy.',
      id: 'Lonjakan koneksi singkat mengarah ke proxy.'
    }
  },
  {
    id: 'saa-d2-22',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html',
    q: {
      en: 'A SaaS application uses Aurora PostgreSQL in us-east-1. It needs a continuously updated secondary cluster in Europe for local reads and Regional disaster recovery. Replication should operate at the storage layer with minimal impact on the primary database engine. Which design fits?',
      id: 'Aplikasi SaaS memakai Aurora PostgreSQL di us-east-1. Tim butuh cluster sekunder yang terus diperbarui di Eropa untuk baca lokal dan pemulihan bencana Regional. Replikasi harus di lapisan storage dengan dampak kecil ke mesin database utama. Desain mana yang sesuai?'
    },
    options: [
      { en: 'Automated cross-Region Aurora snapshots copied every hour.', id: 'Snapshot Aurora lintas Region otomatis yang disalin setiap jam.' },
      { en: 'AWS DMS nightly batch sync to an RDS instance in eu-west-1.', id: 'Sinkronisasi batch malam AWS DMS ke instance RDS di eu-west-1.' },
      { en: 'RDS Multi-AZ inside us-east-1 only.', id: 'RDS Multi-AZ di dalam us-east-1 saja.' },
      { en: 'Aurora Global Database with a European secondary', id: 'Aurora Global Database dengan cluster sekunder di Eropa' }
    ],
    answer: 3,
    why: {
      en: 'Aurora Global Database replicates asynchronously at the storage layer. The secondary serves reads and can be promoted. Measure lag before relying on an RPO.',
      id: 'Aurora Global Database mereplikasi secara asinkron di lapisan storage. Cluster sekunder melayani baca dan bisa dipromosikan. Ukur jeda sebelum menetapkan RPO.'
    },
    wrong: [
      { en: 'Snapshots are periodic copies.', id: 'Snapshot berupa salinan berkala.' },
      { en: 'Nightly sync misses continuous updates.', id: 'Sinkronisasi malam melewatkan perubahan sepanjang hari.' },
      { en: 'Local redundancy stays in the US Region.', id: 'Redundansi lokal tetap di Region AS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['storage layer', 'lapisan storage', 'Replikasi Aurora'],
      ['Europe', 'Eropa', 'Lintas Region']
    ],
    tip: {
      en: 'Look for continuous replication below the engine.',
      id: 'Cari replikasi berkelanjutan di bawah mesin database.'
    }
  },
  {
    id: 'saa-d2-23',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html',
    q: {
      en: 'A multiplayer mobile game stores player profiles and active session states in Amazon DynamoDB. Players in North America, Europe, and Asia all require single-digit millisecond local reads AND local writes with automatic active-active replication across all three AWS Regions. Which DynamoDB feature should the architect enable?',
      id: 'Sebuah game mobile multiplayer menyimpan profil pemain dan state sesi aktif di Amazon DynamoDB. Pemain di Amerika Utara, Eropa, dan Asia semuanya membutuhkan baca lokal DAN tulis lokal berlatensi milidetik tunggal dengan replikasi active-active otomatis di ketiga AWS Region. Fitur DynamoDB mana yang harus diaktifkan?'
    },
    options: [
      { en: 'DynamoDB global tables with Regional replicas', id: 'Global table DynamoDB dengan replika Regional' },
      { en: 'DynamoDB Point-in-Time Recovery (PITR) with S3 export.', id: 'DynamoDB Point-in-Time Recovery (PITR) dengan ekspor S3.' },
      { en: 'DynamoDB Accelerator (DAX) in a single Region.', id: 'DynamoDB Accelerator (DAX) di satu Region.' },
      { en: 'DynamoDB On-Demand backups copied via AWS Backup.', id: 'Backup On-Demand DynamoDB yang disalin lewat AWS Backup.' }
    ],
    answer: 0,
    why: {
      en: 'Each global table replica can accept reads and writes. Multi-Region eventual consistency allows local writes without waiting for every Region.',
      id: 'Tiap replika global table melayani baca dan tulis. Konsistensi eventual lintas Region memungkinkan tulis lokal tanpa menunggu semua Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'PITR provides continuous regional backups for recovery, not active-active multi-Region writes.', id: 'PITR untuk pemulihan backup regional, bukan tulis active-active lintas Region.' },
      { en: 'DAX is a regional in-memory read cache and does not provide multi-Region active-active writes.', id: 'DAX adalah cache baca regional dan tidak menyediakan replikasi tulis active-active lintas Region.' },
      { en: 'Copied backups are for cold disaster recovery, not live active-active multi-Region access.', id: 'Salinan backup hanya untuk pemulihan bencana, bukan akses tulis aktif multi-Region.' }
    ],
    keywords: [
      ['local writes', 'tulis lokal', 'Multiaktif'],
      ['three AWS Regions', 'ketiga AWS Region', 'Global tables']
    ],
    tip: {
      en: 'Check where players can write, not just read.',
      id: 'Cek lokasi pemain bisa menulis, bukan cuma membaca.'
    }
  },
  {
    id: 'saa-d2-24',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html',
    q: {
      en: 'A legal firm has configured a cross-account S3 replication role and destination bucket permissions for contracts moving from us-east-1 to us-west-2. Both buckets are new and unversioned. What should the team enable before adding the live replication rule?',
      id: 'Firma hukum sudah mengatur role replikasi S3 lintas akun dan izin bucket tujuan untuk kontrak dari us-east-1 ke us-west-2. Kedua bucket baru dan belum memakai versioning. Apa yang perlu diaktifkan sebelum menambah aturan replikasi langsung?'
    },
    options: [
      { en: 'Versioning on the source alone', id: 'Versioning hanya di sumber' },
      { en: 'Versioning on both buckets', id: 'Versioning di kedua bucket' },
      { en: 'Object Lock on the source alone', id: 'Object Lock hanya di sumber' },
      { en: 'Versioning on the destination alone', id: 'Versioning hanya di tujuan' }
    ],
    answer: 1,
    why: {
      en: 'S3 replication tracks object versions at both ends. Configure cross-Region replication after enabling both buckets.',
      id: 'Replikasi S3 melacak versi objek di kedua sisi. Atur replikasi lintas Region setelah keduanya aktif.'
    },
    wrong: [
      { en: 'The destination must retain versions too.', id: 'Tujuan juga harus menyimpan versi.' },
      { en: '', id: '' },
      { en: 'Object Lock adds retention requirements without preparing the destination.', id: 'Object Lock menambah syarat retensi tanpa menyiapkan tujuan.' },
      { en: 'The source must track versions too.', id: 'Sumber juga harus melacak versi.' }
    ],
    keywords: [
      ['Both buckets', 'Kedua bucket', 'Cek kedua sisi'],
      ['replication rule', 'aturan replikasi', 'Perlu versioning']
    ],
    tip: {
      en: 'Check prerequisites on both ends.',
      id: 'Cek prasyarat di kedua sisi.'
    }
  },
  {
    id: 'saa-d2-25',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html',
    q: {
      en: 'A company hosts its primary website behind an Application Load Balancer in us-east-1 and maintains a static maintenance fallback page hosted in Amazon S3 in us-west-2. If the primary ALB becomes unhealthy, DNS must automatically direct all users to the fallback page until the primary recovers. Which Amazon Route 53 configuration should be used?',
      id: 'Sebuah perusahaan menghosting situs utama di belakang Application Load Balancer di us-east-1 dan menyiapkan halaman fallback statis di Amazon S3 di us-west-2. Jika ALB utama menjadi tidak sehat, DNS harus otomatis mengarahkan seluruh pengguna ke halaman fallback sampai sistem utama pulih. Konfigurasi Amazon Route 53 mana yang harus dipakai?'
    },
    options: [
      { en: 'Weighted routing with equal weights and health checks', id: 'Routing berbobot sama dengan pemeriksaan kesehatan' },
      { en: 'Simple routing to the primary load balancer', id: 'Routing sederhana ke load balancer utama' },
      { en: 'Geolocation routing to the nearest local site by country', id: 'Routing geolokasi ke situs lokal berdasarkan negara' },
      { en: 'Failover routing with health evaluation on the primary', id: 'Routing failover dengan pemeriksaan kesehatan primary' }
    ],
    answer: 3,
    why: {
      en: 'Failover routing returns the healthy primary first and the secondary during failure. Cached answers persist until expiry.',
      id: 'Routing failover mengutamakan primary sehat dan memakai sekunder saat gagal. Jawaban dalam cache bertahan sampai kedaluwarsa.'
    },
    wrong: [
      { en: 'Both sites would serve normal traffic.', id: 'Kedua situs akan menerima trafik normal.' },
      { en: 'There is no fallback record.', id: 'Tidak ada record cadangan.' },
      { en: 'Location alone does not prioritize the primary.', id: 'Lokasi saja tidak memprioritaskan primary.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['unhealthy', 'tidak sehat', 'Periksa kesehatan'],
      ['fallback', 'fallback', 'Sekunder pasif']
    ],
    tip: {
      en: 'A maintenance page should stay passive during normal operation.',
      id: 'Halaman pemeliharaan harus pasif saat operasi normal.'
    }
  },
  {
    id: 'saa-d2-26',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html',
    q: {
      en: 'A global SaaS application runs active-active full stacks in us-east-1, eu-central-1, and ap-northeast-1. New DNS answers should favor the healthy Region with the lowest estimated network delay, and traffic must automatically bypass any Region experiencing an outage. Which Route 53 policy should be configured?',
      id: 'Sebuah aplikasi SaaS global menjalankan stack aktif penuh (active-active) di us-east-1, eu-central-1, dan ap-northeast-1. Jawaban DNS baru harus mengutamakan Region sehat dengan perkiraan waktu tempuh jaringan terendah, dan trafik harus otomatis melewati Region yang sedang gangguan. Kebijakan Route 53 mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Latency routing with health checks', id: 'Routing latensi dengan pemeriksaan kesehatan' },
      { en: 'Failover routing with health checks', id: 'Routing failover dengan pemeriksaan kesehatan' },
      { en: 'Geolocation routing with health checks', id: 'Routing geolokasi dengan pemeriksaan kesehatan' },
      { en: 'Multivalue answer routing with health checks', id: 'Routing multivalue dengan pemeriksaan kesehatan' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 uses latency measurements to select a Region. Health checks remove unhealthy choices while healthy ones remain.',
      id: 'Route 53 memakai pengukuran latensi untuk memilih Region. Pemeriksaan kesehatan menyingkirkan pilihan yang gagal selama masih ada yang sehat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Failover follows priority.', id: 'Failover mengikuti prioritas.' },
      { en: 'Location rules follow geography.', id: 'Geolokasi mengikuti wilayah geografis.' },
      { en: 'Multiple healthy answers need not favor the fastest.', id: 'Beberapa jawaban sehat belum tentu mengutamakan yang tercepat.' }
    ],
    keywords: [
      ['estimated network delay', 'perkiraan waktu tempuh jaringan', 'Latensi'],
      ['outage', 'gangguan', 'Health check']
    ],
    tip: {
      en: 'Estimated delay differs from physical distance.',
      id: 'Perkiraan latensi berbeda dari jarak fisik.'
    }
  },
  {
    id: 'saa-d2-27',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html',
    q: {
      en: 'A banking application accepts non-HTTP TCP traffic on Network Load Balancers in two Regions. Clients require a fixed pair of public IPv4 addresses for firewall allowlists. Traffic must shift to healthy endpoints without waiting for DNS cache expiration. Which front end meets these requirements?',
      id: 'Aplikasi bank menerima TCP non-HTTP di Network Load Balancer di dua Region. Klien perlu sepasang alamat IPv4 publik tetap untuk allowlist firewall. Trafik harus beralih ke endpoint sehat tanpa menunggu cache DNS kedaluwarsa. Layanan depan mana yang sesuai?'
    },
    options: [
      { en: 'Route 53 failover records', id: 'Record failover Route 53' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' },
      { en: 'CloudFront origin groups', id: 'Grup origin CloudFront' },
      { en: 'Regional NLB Elastic IP addresses', id: 'Elastic IP NLB Regional' }
    ],
    answer: 1,
    why: {
      en: 'A standard IPv4 accelerator provides two static anycast addresses and routes new connections to healthy Regional endpoints.',
      id: 'Accelerator IPv4 standar memberi dua alamat anycast statis dan mengarahkan koneksi baru ke endpoint Regional sehat.'
    },
    wrong: [
      { en: 'Cached responses can delay redirection.', id: 'Cache bisa menunda pengalihan.' },
      { en: '', id: '' },
      { en: 'Origin failover targets web requests.', id: 'Failover origin ditujukan untuk permintaan web.' },
      { en: 'Individual NLB addresses remain tied to their Region.', id: 'Alamat NLB masing-masing tetap terikat ke Region.' }
    ],
    keywords: [
      ['fixed pair', 'sepasang', 'IP anycast'],
      ['DNS cache', 'cache DNS', 'Alihkan tanpa ubah DNS']
    ],
    tip: {
      en: 'Global fixed addresses for TCP point to an accelerator.',
      id: 'Alamat global tetap untuk TCP mengarah ke accelerator.'
    }
  },
  {
    id: 'saa-d2-28',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'An internal HR portal is non-critical and can tolerate up to 12 hours of downtime (RTO) and up to 4 hours of data loss (RPO) during a Regional disaster. Management wants the MOST cost-effective Disaster Recovery strategy in a secondary AWS Region. Which DR pattern should the architect design?',
      id: 'Sebuah portal HR internal bersifat non-kritis dan dapat mentoleransi downtime hingga 12 jam (RTO) serta kehilangan data hingga 4 jam (RPO) saat terjadi bencana Regional. Manajemen menginginkan strategi Disaster Recovery yang PALING hemat biaya di AWS Region sekunder. Pola DR mana yang harus dirancang?'
    },
    options: [
      { en: 'Multi-Site Active-Active', id: 'Multi-Site Active-Active' },
      { en: 'Warm Standby', id: 'Warm Standby' },
      { en: 'Backup and restore', id: 'Backup dan pemulihan' },
      { en: 'Pilot Light', id: 'Pilot Light' }
    ],
    answer: 2,
    why: {
      en: 'If tested restores fit 12 hours and copied backups stay within four hours of production, no standby stack needs to run.',
      id: 'Jika uji pemulihan cukup 12 jam dan salinan backup tertinggal maksimal empat jam dari produksi, stack cadangan tidak perlu menyala.'
    },
    wrong: [
      { en: 'Multi-Site Active-Active runs full production capacity in both Regions and is the most expensive DR option.', id: 'Multi-Site Active-Active menjalankan kapasitas produksi penuh di kedua Region dan paling mahal.' },
      { en: 'Warm Standby keeps a scaled-down copy of the entire stack running 24/7, costing far more than needed for a 12-hour RTO.', id: 'Warm Standby menyalakan versi kecil seluruh stack 24/7 sehingga jauh lebih mahal dari kebutuhan RTO 12 jam.' },
      { en: '', id: '' },
      { en: 'Pilot Light keeps a live replicated database running continuously in the DR Region, incurring unnecessary DB compute cost for a 4-hour RPO.', id: 'Pilot Light menyalakan database replikasi terus-menerus sehingga lebih mahal dibanding backup terjadwal untuk RPO 4 jam.' }
    ],
    keywords: [
      ['12 hours', '12 jam', 'Waktu pemulihan longgar'],
      ['MOST cost-effective', 'PALING hemat biaya', 'Hindari kapasitas siaga']
    ],
    tip: {
      en: 'Check actual restore time against the RTO.',
      id: 'Bandingkan waktu pemulihan nyata dengan RTO.'
    }
  },
  {
    id: 'saa-d2-29',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'An order management system requires a Disaster Recovery RPO of under 5 minutes and an RTO of 20 minutes while keeping standby Region compute costs as low as possible. The architect replicates the database continuously to the DR Region and keeps AMIs and CloudFormation templates ready, leaving all application EC2 instances turned off until a failover occurs. Which DR strategy is this?',
      id: 'Sebuah sistem manajemen pesanan mewajibkan RPO Disaster Recovery di bawah 5 menit dan RTO 20 menit sembari menekan biaya compute di Region standby serendah mungkin. Arsitek mereplikasi database terus-menerus ke Region DR dan menyiapkan AMI serta template CloudFormation, sementara seluruh instance EC2 aplikasi dibiarkan mati sampai failover terjadi. Strategi DR apakah ini?'
    },
    options: [
      { en: 'Multi-Site Active-Active', id: 'Multi-Site Active-Active' },
      { en: 'Backup and Restore', id: 'Backup and Restore' },
      { en: 'Warm Standby', id: 'Warm Standby' },
      { en: 'Pilot Light', id: 'Pilot Light' }
    ],
    answer: 3,
    why: {
      en: 'In Pilot Light DR, core data/databases are continuously replicated to the DR Region (giving low RPO), while application/web compute servers remain switched off (zero idle compute cost) and are provisioned/started only upon failover (tens of minutes RTO).',
      id: 'Pada DR Pilot Light, data/database inti terus direplikasi ke Region DR (RPO kecil), sedangkan server compute aplikasi dibiarkan mati (nol biaya compute menganggur) dan baru dinyalakan saat failover (RTO puluhan menit).'
    },
    wrong: [
      { en: 'Active-Active runs full-scale compute serving live production traffic in both Regions simultaneously.', id: 'Active-Active menjalankan compute skala penuh yang melayani trafik produksi di kedua Region.' },
      { en: 'Backup and Restore does not run continuous live database replication and has much higher RTO/RPO.', id: 'Backup and Restore tidak menjalankan replikasi DB langsung dan punya RTO/RPO berjam-jam.' },
      { en: 'Warm Standby keeps a scaled-down version of the application compute servers continuously running in the DR Region.', id: 'Warm Standby tetap menyalakan versi kecil server aplikasi terus-menerus di Region DR.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['replicates the database continuously to the DR Region', 'mereplikasi database terus-menerus ke Region DR', 'Ciri Pilot Light'],
      ['all application EC2 instances turned off until a failover occurs', 'seluruh instance EC2 aplikasi dibiarkan mati sampai failover terjadi', 'Pilot Light (vs Warm Standby yang compute-nya menyala kecil)']
    ],
    tip: {
      en: 'Live data replication ON + compute OFF until disaster → Pilot Light.',
      id: 'Replikasi data AKTIF + compute MATI sampai bencana → Pilot Light.'
    }
  },
  {
    id: 'saa-d2-30',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'A logistics platform requires Regional Disaster Recovery with an RTO of under 5 minutes and RPO of seconds, without paying for 100% full-scale production compute in the DR Region during normal operations. The architect deploys a continuously running, scaled-down copy of the entire application stack (ALB, minimal ASG, live replicated DB) in the DR Region that scales out rapidly on failover. Which DR strategy is this?',
      id: 'Sebuah platform logistik mewajibkan Disaster Recovery Regional dengan RTO di bawah 5 menit dan RPO dalam hitungan detik, tanpa membayar 100% kapasitas compute produksi penuh di Region DR pada kondisi normal. Arsitek men-deploy salinan skala kecil dari seluruh stack aplikasi (ALB, ASG minimal, DB replikasi aktif) yang selalu menyala di Region DR dan langsung scale-out saat failover. Strategi DR apakah ini?'
    },
    options: [
      { en: 'Backup and Restore', id: 'Backup and Restore' },
      { en: 'Pilot Light', id: 'Pilot Light' },
      { en: 'Warm Standby', id: 'Warm Standby' },
      { en: 'Multi-Site Active-Active', id: 'Multi-Site Active-Active' }
    ],
    answer: 2,
    why: {
      en: 'Warm Standby keeps a scaled-down, always-running version of the full environment active in the DR Region so it can immediately accept traffic and scale up to full production capacity within minutes.',
      id: 'Warm Standby menjaga versi skala kecil dari seluruh environment tetap menyala di Region DR sehingga bisa langsung menerima trafik dan melakukan scale-up ke kapasitas penuh dalam hitungan menit.'
    },
    wrong: [
      { en: 'Backup and Restore has hours-level RTO and no running stack in the DR Region.', id: 'Backup and Restore punya RTO berjam-jam dan tidak ada stack yang menyala di Region DR.' },
      { en: 'Pilot Light keeps application servers completely off until failover, resulting in slower RTO than Warm Standby.', id: 'Pilot Light mematikan seluruh server aplikasi sampai failover sehingga RTO lebih lambat dari Warm Standby.' },
      { en: '', id: '' },
      { en: 'Multi-Site Active-Active runs full production capacity actively serving users in both Regions at all times.', id: 'Multi-Site Active-Active menjalankan kapasitas penuh yang aktif melayani pengguna di kedua Region sepanjang waktu.' }
    ],
    keywords: [
      ['continuously running, scaled-down copy of the entire application stack', 'salinan skala kecil dari seluruh stack aplikasi', 'Definisi tepat Warm Standby'],
      ['RTO of under 5 minutes', 'RTO di bawah 5 menit', 'Warm Standby']
    ],
    tip: {
      en: 'Scaled-down full stack always running in DR Region, scale out on failover → Warm Standby.',
      id: 'Versi skala kecil dari seluruh stack selalu menyala di Region DR, scale out saat failover → Warm Standby.'
    }
  },
  {
    id: 'saa-d2-31',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'A global emergency dispatch platform cannot tolerate any noticeable downtime (near-zero RTO and RPO) even if an entire AWS Region goes offline. Both Regions must serve production requests during normal operation. Which Disaster Recovery architecture meets this strict availability requirement?',
      id: 'Sebuah platform layanan darurat global tidak boleh mengalami downtime berarti (RTO dan RPO mendekati nol) bahkan jika seluruh satu AWS Region mati. Kedua Region harus melayani permintaan produksi saat operasi normal. Arsitektur Disaster Recovery mana yang memenuhi syarat ketersediaan ketat ini?'
    },
    options: [
      { en: 'Multi-site active-active deployment', id: 'Deployment active-active multisitus' },
      { en: 'Pilot light with live data replication', id: 'Pilot light dengan replikasi data aktif' },
      { en: 'Cross-Region backup and restore', id: 'Backup dan pemulihan lintas Region' },
      { en: 'Warm standby with automatic scaling', id: 'Warm standby dengan scaling otomatis' }
    ],
    answer: 0,
    why: {
      en: 'Both sites already serve traffic. Plan spare capacity, data consistency and routing for the loss of one site.',
      id: 'Kedua situs sudah melayani trafik. Siapkan kapasitas cadangan, konsistensi data dan routing saat satu situs gagal.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Compute must start first.', id: 'Compute perlu dinyalakan dulu.' },
      { en: 'Restore must finish first.', id: 'Pemulihan harus selesai dulu.' },
      { en: 'A standby site normally waits for failover.', id: 'Situs standby biasanya menunggu failover.' }
    ],
    keywords: [
      ['Both Regions', 'Kedua Region', 'Multiaktif'],
      ['normal operation', 'operasi normal', 'Keduanya melayani trafik']
    ],
    tip: {
      en: 'Ask which sites serve users before failure.',
      id: 'Cek situs mana yang melayani pengguna sebelum gangguan.'
    }
  },
  {
    id: 'saa-d2-32',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_manage_service_limits_aware_quotas_and_constraints.html',
    q: {
      en: 'During a scheduled Disaster Recovery failover drill in a Warm Standby Region (us-west-2), the Auto Scaling group tries to scale from 4 to 80 c6i.4xlarge EC2 instances, but launches fail with a vCPU limit error after only 12 instances start. How should the solutions architect prevent this in future DR events?',
      id: 'Saat latihan failover Disaster Recovery terjadwal di Region Warm Standby (us-west-2), Auto Scaling group mencoba naik dari 4 ke 80 instance EC2 c6i.4xlarge, namun peluncuran gagal karena error batas vCPU setelah baru 12 instance menyala. Bagaimana cara mencegah hal ini pada kejadian DR mendatang?'
    },
    options: [
      { en: 'Raise the Auto Scaling group\'s maximum size in us-west-2.', id: 'Naikkan ukuran maksimum Auto Scaling group di us-west-2.' },
      { en: 'Request enough EC2 vCPU quota for peak demand in us-west-2.', id: 'Minta kuota vCPU EC2 yang cukup untuk beban puncak di us-west-2.' },
      { en: 'Increase the desired capacity before starting the drill.', id: 'Naikkan kapasitas target sebelum memulai latihan.' },
      { en: 'Request a higher EC2 vCPU quota in the primary Region.', id: 'Minta kenaikan kuota vCPU EC2 di Region utama.' }
    ],
    answer: 1,
    why: {
      en: 'Check peak vCPU requirements against the recovery Region\'s quota before failover. Request increases early and repeat the drill.',
      id: 'Bandingkan kebutuhan vCPU puncak dengan kuota Region pemulihan sebelum failover. Ajukan kenaikan lebih awal lalu ulangi latihan.'
    },
    wrong: [
      { en: 'Group size does not change account quotas.', id: 'Ukuran grup tidak mengubah kuota akun.' },
      { en: '', id: '' },
      { en: 'Desired capacity remains subject to the quota.', id: 'Kapasitas target tetap tunduk pada kuota.' },
      { en: 'The quota is Regional.', id: 'Kuota berlaku per Region.' }
    ],
    keywords: [
      ['vCPU limit', 'batas vCPU', 'Service Quotas'],
      ['us-west-2', 'us-west-2', 'Region pemulihan']
    ],
    tip: {
      en: 'Size quotas for failover load, not standby load.',
      id: 'Siapkan kuota untuk beban failover, bukan beban siaga.'
    }
  },
  {
    id: 'saa-d2-33',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html',
    q: {
      en: 'A checkout transaction flows asynchronously through Amazon API Gateway, three AWS Lambda functions, Amazon SQS, and Amazon DynamoDB. Users occasionally report 6-second delays, and engineers cannot tell which microservice or downstream call causes the bottleneck. Which AWS service provides end-to-end distributed tracing and a visual service map across these components?',
      id: 'Sebuah transaksi checkout mengalir secara asinkron melewati Amazon API Gateway, tiga fungsi AWS Lambda, Amazon SQS, dan Amazon DynamoDB. Pengguna sesekali melaporkan kelambatan 6 detik, dan engineer tidak tahu microservice atau panggilan hilir mana yang jadi bottleneck. Layanan AWS mana yang menyediakan distributed tracing end-to-end dan service map visual lintas komponen ini?'
    },
    options: [
      { en: 'AWS X-Ray', id: 'AWS X-Ray' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'VPC Flow Logs', id: 'VPC Flow Logs' },
      { en: 'AWS Config', id: 'AWS Config' }
    ],
    answer: 0,
    why: {
      en: 'AWS X-Ray traces individual requests end-to-end across distributed microservices (API Gateway, Lambda, SQS, SNS, DynamoDB, ECS) and builds a visual service map highlighting latency and error hotspots.',
      id: 'AWS X-Ray melacak setiap permintaan secara end-to-end lintas microservice terdistribusi (API Gateway, Lambda, SQS, SNS, DynamoDB, ECS) serta membuat service map visual untuk menyorot sumber latensi dan error.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudTrail audits AWS management/control-plane API calls, not application-level request latency traces.', id: 'CloudTrail mencatat audit API kontrol AWS, bukan trace latensi request aplikasi.' },
      { en: 'VPC Flow Logs capture IP packet metadata inside a VPC and cannot trace serverless Lambda/API Gateway segments.', id: 'VPC Flow Logs hanya mencatat metadata IP VPC dan tidak melacak segmen serverless Lambda/API Gateway.' },
      { en: 'AWS Config tracks resource configuration compliance over time, not live distributed request traces.', id: 'AWS Config melacak perubahan konfigurasi resource, bukan distributed tracing request.' }
    ],
    keywords: [
      ['flows asynchronously through Amazon API Gateway, three AWS Lambda functions, Amazon SQS, and Amazon DynamoDB', 'mengalir secara asinkron melewati Amazon API Gateway, tiga fungsi AWS Lambda, Amazon SQS, dan Amazon DynamoDB', 'Gunakan AWS X-Ray'],
      ['end-to-end distributed tracing and a visual service map', 'distributed tracing end-to-end dan service map visual', 'Fitur inti AWS X-Ray']
    ],
    tip: {
      en: 'Trace latency/errors across distributed microservices + service map → AWS X-Ray.',
      id: 'Lacak latensi/error lintas microservice terdistribusi + service map → AWS X-Ray.'
    }
  },
  {
    id: 'saa-d2-34',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html',
    q: {
      en: 'An operations team manually SSHes into running EC2 web servers to apply OS patches and deploy code updates. Over time, servers drift in configuration and fail unpredictably during scale-out. The architect wants to adopt immutable infrastructure so every deployment is repeatable, consistent, and quickly reversible. Which AWS pattern should they implement?',
      id: 'Sebuah tim operasi biasa SSH manual ke web server EC2 yang sedang berjalan untuk memasang patch OS dan update kode. Lama-kelamaan konfigurasi antar server melenceng (drift) dan gagal tak terduga saat scale-out. Arsitek ingin menerapkan immutable infrastructure agar setiap deployment konsisten, repeatable, dan cepat di-rollback. Pola AWS mana yang harus diterapkan?'
    },
    options: [
      { en: 'Use Systems Manager Run Command to patch the live fleet.', id: 'Gunakan Systems Manager Run Command untuk menambal server aktif.' },
      { en: 'Run a configuration agent periodically on each existing server.', id: 'Jalankan agen konfigurasi berkala di tiap server yang ada.' },
      { en: 'Apply patches in place using a Systems Manager maintenance window.', id: 'Pasang patch langsung lewat maintenance window Systems Manager.' },
      { en: 'Replace instances through instance refresh with a versioned AMI.', id: 'Ganti instance lewat instance refresh dengan AMI berversi.' }
    ],
    answer: 3,
    why: {
      en: 'Build and test a new image, then use a launch template version for the refresh. Keep the previous version for rollback.',
      id: 'Buat dan uji image baru lalu gunakan versi launch template untuk refresh. Simpan versi sebelumnya untuk rollback.'
    },
    wrong: [
      { en: 'Remote commands still modify live servers.', id: 'Perintah jarak jauh tetap mengubah server aktif.' },
      { en: 'The agent reconciles existing machines in place.', id: 'Agen menyesuaikan mesin yang sudah ada.' },
      { en: 'Scheduling patches does not replace machines.', id: 'Menjadwalkan patch tidak mengganti mesin.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['immutable infrastructure', 'immutable infrastructure', 'Ganti instance'],
      ['reversible', 'di-rollback', 'Simpan versi lama']
    ],
    tip: {
      en: 'Replace rather than repair drifting servers.',
      id: 'Ganti server yang konfigurasinya menyimpang.'
    }
  },
  {
    id: 'saa-d2-35',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html',
    q: {
      en: 'A legacy application on EC2 reads shared POSIX files. Its recovery plan calls for a steady state of one instance with automatic replacement in another AZ after an AZ outage. The replacement must mount the same files without restoring snapshots. Which design works?',
      id: 'Aplikasi lama di EC2 membaca file POSIX bersama. Rencana pemulihan menetapkan kondisi normal satu instance dengan penggantian otomatis di AZ lain saat AZ gagal. Pengganti harus memasang file yang sama tanpa memulihkan snapshot. Desain mana yang sesuai?'
    },
    options: [
      { en: 'Single-AZ Auto Scaling group with Regional EFS', id: 'Auto Scaling group satu AZ dengan EFS Regional' },
      { en: 'Multi-AZ Auto Scaling group with Regional EFS', id: 'Auto Scaling group multi-AZ dengan EFS Regional' },
      { en: 'Multi-AZ Auto Scaling group with EFS One Zone', id: 'Auto Scaling group multi-AZ dengan EFS One Zone' },
      { en: 'Multi-AZ Auto Scaling group with one gp3 data volume', id: 'Auto Scaling group multi-AZ dengan satu volume data gp3' }
    ],
    answer: 1,
    why: {
      en: 'Set desired capacity to one across multiple AZs. Auto Scaling replaces a failed instance and Regional EFS stays accessible across zones.',
      id: 'Atur kapasitas target satu di beberapa AZ. Auto Scaling mengganti instance gagal dan EFS Regional tetap bisa diakses lintas zona.'
    },
    wrong: [
      { en: 'Replacement is confined to the failed AZ.', id: 'Pengganti terbatas di AZ yang gagal.' },
      { en: '', id: '' },
      { en: 'One Zone files depend on one AZ.', id: 'File One Zone bergantung pada satu AZ.' },
      { en: 'An EBS volume attaches within one AZ.', id: 'Volume EBS dipasang dalam satu AZ.' }
    ],
    keywords: [
      ['another AZ', 'AZ lain', 'Grup multi-AZ'],
      ['same files', 'file yang sama', 'EFS Regional']
    ],
    tip: {
      en: 'Check both compute placement and file availability.',
      id: 'Cek lokasi compute dan ketersediaan file.'
    }
  },

  // ===================== DOMAIN 3: Design High-Performing Architectures (33 questions) =====================
  {
    id: 'saa-d3-01',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html',
    q: {
      en: 'A company runs a high-transaction SAP HANA database on a suitably sized Nitro-based EC2 instance and requires sustained 120,000 IOPS and sub-millisecond latency on persistent block storage. Which Amazon EBS volume type meets this performance requirement?',
      id: 'Sebuah perusahaan menjalankan database SAP HANA bertransaksi tinggi pada instance EC2 berbasis Nitro yang ukurannya memadai dan membutuhkan 120.000 IOPS berkelanjutan serta latensi sub-milidetik pada block storage persisten. Tipe volume Amazon EBS mana yang memenuhi syarat performa ini?'
    },
    options: [
      { en: 'Amazon EBS gp3', id: 'Amazon EBS gp3' },
      { en: 'Amazon EBS st1', id: 'Amazon EBS st1' },
      { en: 'Amazon EBS io1', id: 'Amazon EBS io1' },
      { en: 'Amazon EBS io2', id: 'Amazon EBS io2' }
    ],
    answer: 3,
    why: {
      en: 'On a capable Nitro instance, one properly sized io2 volume can deliver 120,000 provisioned IOPS with sub-millisecond latency.',
      id: 'Pada instance Nitro yang memadai, satu volume io2 berukuran sesuai bisa menyediakan 120.000 IOPS dengan latensi sub-milidetik.'
    },
    wrong: [
      { en: 'gp3 tops out at 80,000 IOPS per volume.', id: 'Batas gp3 adalah 80.000 IOPS per volume.' },
      { en: 'st1 targets sequential throughput.', id: 'st1 untuk throughput sekuensial.' },
      { en: 'io1 cannot reach 120,000 IOPS on one volume.', id: 'Satu volume io1 tidak mencapai 120.000 IOPS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['120,000 IOPS', '120.000 IOPS', 'Periksa batas per volume'],
      ['persistent block storage', 'block storage persisten', 'EBS']
    ],
    tip: {
      en: 'Verify both volume and instance limits.',
      id: 'Cek batas volume dan instance.'
    }
  },
  {
    id: 'saa-d3-02',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html',
    q: {
      en: 'An analytics cluster on Amazon EC2 sequentially writes large streaming log batches (up to 400 MiB/s per node) to attached data volumes while keeping storage costs low, and also needs a reliable boot volume for the Linux OS. Which combination of Amazon EBS volume types should the architect choose?',
      id: 'Sebuah cluster analitik di Amazon EC2 menulis batch log streaming besar secara sekuensial (hingga 400 MiB/s per node) ke volume data terpasang sambil menjaga biaya storage tetap rendah, sekaligus butuh volume boot andal untuk OS Linux. Kombinasi tipe volume Amazon EBS mana yang harus dipilih?'
    },
    options: [
      { en: 'Boot on gp3 and store logs on st1.', id: 'Boot di gp3 dan simpan log di st1.' },
      { en: 'Boot on gp3 and store logs on sc1.', id: 'Boot di gp3 dan simpan log di sc1.' },
      { en: 'Boot on io2 and store logs on sc1.', id: 'Boot di io2 dan simpan log di sc1.' },
      { en: 'Boot on io2 and store logs on io2.', id: 'Boot di io2 dan simpan log di io2.' }
    ],
    answer: 0,
    why: {
      en: 'Use a general-purpose SSD for boot and size st1 for the required sustained sequential throughput, leaving room for EBS bandwidth.',
      id: 'Pakai SSD serbaguna untuk boot dan pilih ukuran st1 sesuai throughput sekuensial berkelanjutan. Pastikan bandwidth EBS cukup.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'sc1 cannot deliver 400 MiB/s per volume.', id: 'sc1 tidak mencapai 400 MiB/detik per volume.' },
      { en: 'A faster boot disk cannot fix the sc1 bottleneck.', id: 'Disk boot lebih cepat tidak mengatasi batas sc1.' },
      { en: 'Provisioned IOPS SSDs cost more than needed for sequential logs.', id: 'SSD Provisioned IOPS terlalu mahal untuk log sekuensial ini.' }
    ],
    keywords: [
      ['sequentially', 'secara sekuensial', 'st1'],
      ['boot volume', 'volume boot', 'SSD']
    ],
    tip: {
      en: 'Check boot support separately from throughput.',
      id: 'Cek dukungan boot terpisah dari throughput.'
    }
  },
  {
    id: 'saa-d3-03',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html',
    q: {
      en: 'A content management system runs on Linux EC2 instances across three Availability Zones plus AWS Lambda functions that occasionally generate thumbnails. Both the EC2 fleet and Lambda functions must concurrently read and write to the exact same POSIX-compliant shared file system that grows and shrinks automatically without provisioning capacity upfront. Which AWS storage service fits best?',
      id: 'Sebuah sistem manajemen konten berjalan di instance EC2 Linux di tiga Availability Zone plus fungsi AWS Lambda yang sesekali membuat thumbnail. Baik armada EC2 maupun fungsi Lambda harus dapat membaca dan menulis bersamaan ke file system bersama kompatibel POSIX yang membesar dan mengecil otomatis tanpa provisioning kapasitas di awal. Layanan storage AWS mana yang paling pas?'
    },
    options: [
      { en: 'Amazon EBS io2 Multi-Attach', id: 'Amazon EBS io2 Multi-Attach' },
      { en: 'EC2 Instance Store.', id: 'EC2 Instance Store.' },
      { en: 'Amazon EFS Regional', id: 'Amazon EFS Regional' },
      { en: 'Amazon FSx for Windows File Server.', id: 'Amazon FSx for Windows File Server.' }
    ],
    answer: 2,
    why: {
      en: 'Regional EFS provides a common elastic NFS file system for EC2 and Lambda through mount targets in the VPC.',
      id: 'EFS Regional menyediakan file system NFS elastis bersama untuk EC2 dan Lambda lewat mount target di VPC.'
    },
    wrong: [
      { en: 'Shared block access stays in one AZ and requires a suitable file system.', id: 'Akses blok bersama terbatas satu AZ dan butuh file system yang sesuai.' },
      { en: 'EC2 Instance Store is local ephemeral storage tied to a single physical host and cannot be shared across instances or AZs.', id: 'EC2 Instance Store bersifat lokal sementara pada satu host fisik, tidak bisa dibagikan lintas instance/AZ.' },
      { en: '', id: '' },
      { en: 'FSx for Windows File Server uses SMB for Windows workloads rather than native Linux/Lambda NFS mounts.', id: 'FSx for Windows memakai protokol SMB untuk Windows, bukan mount NFS elastis untuk Linux/Lambda.' }
    ],
    keywords: [
      ['POSIX', 'POSIX', 'File bersama'],
      ['Lambda functions', 'fungsi Lambda', 'Mount EFS']
    ],
    tip: {
      en: 'Check which clients can mount the same file system.',
      id: 'Cek klien mana yang bisa memasang file system yang sama.'
    }
  },
  {
    id: 'saa-d3-04',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html',
    q: {
      en: 'A corporate engineering division migrates 50 Windows Server EC2 instances to AWS. The Windows applications require a fully managed, Multi-AZ shared file system supporting native SMB protocol, Windows NTFS ACL permissions, Shadow Copies, and Microsoft Active Directory integration. Which storage service should the solutions architect select?',
      id: 'Sebuah divisi engineering korporat memigrasikan 50 instance Windows Server EC2 ke AWS. Aplikasi Windows membutuhkan file system bersama Multi-AZ terkelola penuh yang mendukung protokol SMB native, izin NTFS ACL Windows, Shadow Copies, dan integrasi Microsoft Active Directory. Layanan storage mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'FSx for Windows File Server', id: 'FSx for Windows File Server' },
      { en: 'Amazon FSx for OpenZFS', id: 'Amazon FSx for OpenZFS' },
      { en: 'Amazon S3 File Gateway', id: 'Amazon S3 File Gateway' }
    ],
    answer: 1,
    why: {
      en: 'FSx for Windows runs Windows Server, supports AD and shadow copies, and offers Multi-AZ deployment.',
      id: 'FSx for Windows memakai Windows Server, mendukung AD dan shadow copy serta punya opsi multi-AZ.'
    },
    wrong: [
      { en: 'Amazon EFS supports NFS for Linux only and does not support SMB, NTFS ACLs, or Windows EC2 instances.', id: 'Amazon EFS hanya mendukung NFS untuk Linux, tidak mendukung SMB, NTFS ACL, atau Windows.' },
      { en: '', id: '' },
      { en: 'OpenZFS exposes NFS rather than Windows SMB shares.', id: 'OpenZFS memakai NFS, bukan share SMB Windows.' },
      { en: 'An S3-backed share lacks native Windows Volume Shadow Copies.', id: 'Share berbasis S3 tidak menyediakan Volume Shadow Copies bawaan Windows.' }
    ],
    keywords: [
      ['Shadow Copies', 'Shadow Copies', 'Fitur Windows Server'],
      ['SMB', 'SMB', 'File share Windows']
    ],
    tip: {
      en: 'Check Windows file features beyond SMB.',
      id: 'Cek fitur file Windows selain SMB.'
    }
  },
  {
    id: 'saa-d3-05',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html',
    q: {
      en: 'An autonomous vehicle research team trains deep learning models on hundreds of GPU EC2 instances that must read petabytes of training images stored in Amazon S3 at hundreds of gigabytes per second with sub-millisecond POSIX file system latency, and write final model checkpoints back to S3 seamlessly. Which storage service delivers this HPC performance?',
      id: 'Sebuah tim riset kendaraan otonom melatih model deep learning di ratusan instance EC2 GPU yang harus membaca petabyte gambar latih di Amazon S3 pada kecepatan ratusan gigabyte per detik dengan latensi file system POSIX sub-milidetik, lalu menulis checkpoint model kembali ke S3 dengan mulus. Layanan storage mana yang memberikan performa HPC ini?'
    },
    options: [
      { en: 'Amazon FSx for Lustre with an S3 data repository', id: 'Amazon FSx for Lustre dengan repositori S3' },
      { en: 'AWS Storage Gateway S3 File Gateway.', id: 'AWS Storage Gateway S3 File Gateway.' },
      { en: 'Amazon EBS st1 attached to each GPU instance.', id: 'Amazon EBS st1 yang dipasang di setiap instance GPU.' },
      { en: 'Amazon EFS Standard with Bursting Throughput.', id: 'Amazon EFS Standard dengan Bursting Throughput.' }
    ],
    answer: 0,
    why: {
      en: 'Lustre spreads parallel I/O across storage servers. Link the S3 repository and configure export for checkpoints.',
      id: 'Lustre membagi I/O paralel ke banyak server storage. Hubungkan repositori S3 dan atur ekspor checkpoint.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Storage Gateway is designed for on-premises hybrid caching, not hundred-GB/s cloud GPU training clusters.', id: 'Storage Gateway untuk cache hybrid on-premises, bukan cluster training GPU ratusan GB/s.' },
      { en: 'EBS st1 is magnetic HDD (max 500 MiB/s) and cannot be shared across hundreds of GPU instances.', id: 'EBS st1 adalah HDD (maks 500 MiB/s) dan tidak bisa dibagi ke ratusan instance GPU.' },
      { en: 'EFS does not deliver hundreds of GB/s parallel HPC throughput or native transparent S3 repository syncing like FSx for Lustre.', id: 'EFS tidak mencapai throughput HPC paralel ratusan GB/s atau sinkronisasi S3 native seperti FSx for Lustre.' }
    ],
    keywords: [
      ['GPU EC2 instances', 'instance EC2 GPU', 'I/O paralel'],
      ['back to S3', 'kembali ke S3', 'Ekspor hasil']
    ],
    tip: {
      en: 'Look for parallel file access with S3 integration.',
      id: 'Cari akses file paralel dengan integrasi S3.'
    }
  },
  {
    id: 'saa-d3-06',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html',
    q: {
      en: 'An enterprise runs mixed Linux, Windows, and VMware workloads on premises backed by NetApp arrays and relies on simultaneous NFS, SMB, and iSCSI multiprotocol access, instant storage cloning, and SnapMirror replication. They want to migrate this shared storage layer to AWS with minimal re-architecture. Which AWS storage service should they choose?',
      id: 'Sebuah perusahaan menjalankan workload campuran Linux, Windows, dan VMware di on-premises memakai array NetApp dan mengandalkan akses multiprotokol NFS, SMB, dan iSCSI bersamaan, instant cloning, serta replikasi SnapMirror. Mereka ingin memigrasikan lapisan storage bersama ini ke AWS dengan perubahan arsitektur minimal. Layanan storage AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon FSx for NetApp ONTAP', id: 'Amazon FSx for NetApp ONTAP' },
      { en: 'Amazon FSx for OpenZFS', id: 'Amazon FSx for OpenZFS' },
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' }
    ],
    answer: 1,
    why: {
      en: 'Amazon FSx for NetApp ONTAP is the only AWS file service supporting simultaneous multiprotocol NFS, SMB, and iSCSI access along with native NetApp features like SnapMirror replication, deduplication, and instant FlexClone.',
      id: 'Amazon FSx for NetApp ONTAP adalah satu-satunya layanan file AWS yang mendukung akses multiprotokol NFS, SMB, dan iSCSI bersamaan lengkap dengan fitur native NetApp seperti SnapMirror, deduplikasi, dan FlexClone.'
    },
    wrong: [
      { en: 'Amazon EFS only supports Linux NFS, not SMB, iSCSI, or SnapMirror.', id: 'Amazon EFS hanya mendukung Linux NFS, bukan SMB, iSCSI, atau SnapMirror.' },
      { en: '', id: '' },
      { en: 'FSx for OpenZFS supports NFS for Linux ZFS workloads, not SMB/iSCSI multiprotocol or NetApp SnapMirror.', id: 'FSx for OpenZFS mendukung NFS Linux ZFS, bukan multiprotokol SMB/iSCSI atau NetApp SnapMirror.' },
      { en: 'S3 is object storage and does not expose NFS, SMB, or iSCSI block/file protocols.', id: 'S3 adalah object storage dan tidak menyediakan protokol file/block NFS, SMB, atau iSCSI.' }
    ],
    keywords: [
      ['simultaneous NFS, SMB, and iSCSI multiprotocol access', 'akses multiprotokol NFS, SMB, dan iSCSI bersamaan', 'Ciri khas Amazon FSx for NetApp ONTAP'],
      ['SnapMirror replication', 'replikasi SnapMirror', 'Pilih Amazon FSx for NetApp ONTAP']
    ],
    tip: {
      en: 'Multiprotocol (NFS + SMB + iSCSI) or NetApp migration → Amazon FSx for NetApp ONTAP.',
      id: 'Multiprotokol (NFS + SMB + iSCSI) atau migrasi NetApp → Amazon FSx for NetApp ONTAP.'
    }
  },
  {
    id: 'saa-d3-07',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html',
    q: {
      en: 'A film post-production studio keeps 500 TB of video archives in Amazon S3, while local on-premises editing workstations need low-latency SMB/NFS access to the most recently edited 20 TB of footage without storing all 500 TB on premises. Which hybrid AWS storage service meets this need?',
      id: 'Sebuah studio pascaproduksi film menyimpan 500 TB arsip video di Amazon S3, sementara workstation editing lokal di on-premises membutuhkan akses SMB/NFS berlatensi rendah ke 20 TB rekaman terbaru tanpa harus menyimpan seluruh 500 TB di on-premises. Layanan storage hybrid AWS mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'AWS DataSync', id: 'AWS DataSync' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' },
      { en: 'Amazon S3 File Gateway', id: 'Amazon S3 File Gateway' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' }
    ],
    answer: 2,
    why: {
      en: 'S3 File Gateway presents an SMB or NFS share and keeps recently used data in a local cache. Size the cache for the working set.',
      id: 'S3 File Gateway menyediakan share SMB atau NFS dan menyimpan data yang baru dipakai di cache lokal. Sesuaikan ukuran cache dengan data aktif.'
    },
    wrong: [
      { en: 'DataSync performs scheduled/bulk online transfers between storage systems rather than acting as a live local caching SMB/NFS file gateway.', id: 'DataSync melakukan transfer data massal online, bukan bertindak sebagai gateway cache SMB/NFS lokal.' },
      { en: 'Transfer Family provides SFTP/FTPS/FTP endpoints, not low-latency local SMB/NFS caching.', id: 'Transfer Family menyediakan endpoint SFTP/FTPS/FTP, bukan cache lokal SMB/NFS.' },
      { en: '', id: '' },
      { en: 'S3 Transfer Acceleration speeds up internet uploads/downloads to S3 via CloudFront edges, not local SMB/NFS caching.', id: 'S3 Transfer Acceleration mempercepat upload/download jarak jauh, bukan cache file lokal SMB/NFS.' }
    ],
    keywords: [
      ['SMB/NFS', 'SMB/NFS', 'Share file'],
      ['20 TB', '20 TB', 'Ukuran data aktif']
    ],
    tip: {
      en: 'Cache active footage locally while keeping the archive in S3.',
      id: 'Simpan rekaman aktif di cache lokal dan arsip di S3.'
    }
  },
  {
    id: 'saa-d3-08',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html',
    q: {
      en: 'A CPU-intensive AWS Lambda function converts large PDF reports uploaded to S3 and currently runs with 512 MB of memory, taking 45 seconds per file and occasionally running out of scratch space when processing 2 GB PDFs. The team wants to dramatically reduce execution time and handle 2 GB temporary files without moving off Lambda. What should the architect configure?',
      id: 'Sebuah fungsi AWS Lambda yang berat di CPU mengonversi laporan PDF besar dari S3 dan saat ini memakai memori 512 MB, butuh 45 detik per file serta sesekali kehabisan ruang disk sementara saat memproses PDF 2 GB. Tim ingin memangkas waktu eksekusi secara drastis dan menangani file sementara 2 GB tanpa pindah dari Lambda. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Increase memory and the invocation timeout.', id: 'Tambah memori dan timeout eksekusi.' },
      { en: 'Increase reserved concurrency and /tmp storage.', id: 'Tambah reserved concurrency dan storage /tmp.' },
      { en: 'Increase provisioned concurrency and memory.', id: 'Tambah provisioned concurrency dan memori.' },
      { en: 'Increase memory and ephemeral /tmp storage.', id: 'Tambah memori dan storage sementara /tmp.' }
    ],
    answer: 3,
    why: {
      en: 'Lambda allocates CPU in proportion to memory. Configure /tmp separately with space for input, intermediate files and output.',
      id: 'Lambda memberi CPU sebanding dengan memori. Atur /tmp terpisah agar cukup untuk input, file sementara dan hasil.'
    },
    wrong: [
      { en: 'A longer timeout adds no scratch space.', id: 'Timeout lebih lama tidak menambah ruang disk.' },
      { en: 'Concurrency limits do not speed up one CPU-bound invocation.', id: 'Batas konkurensi tidak mempercepat satu eksekusi yang dibatasi CPU.' },
      { en: 'Warm environments do not increase scratch capacity.', id: 'Lingkungan siap pakai tidak menambah kapasitas disk.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['CPU-intensive', 'berat di CPU', 'Naikkan memori'],
      ['scratch space', 'ruang disk sementara', 'Atur /tmp']
    ],
    tip: {
      en: 'Tune compute and temporary storage separately.',
      id: 'Atur compute dan storage sementara secara terpisah.'
    }
  },
  {
    id: 'saa-d3-09',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html',
    q: {
      en: 'An asynchronous document-processing tier runs on Amazon EC2 instances in an Auto Scaling group that polls an Amazon SQS queue. Currently, the ASG scales on average CPU utilization, which stays low while I/O waits occur—causing thousands of messages to back up in the queue before scaling triggers. Which target tracking metric should the architect use instead?',
      id: 'Sebuah tier pemroses dokumen asinkron berjalan di instance Amazon EC2 dalam Auto Scaling group yang mem-poll antrean Amazon SQS. Saat ini ASG melakukan scaling berdasarkan rata-rata CPU, yang tetap rendah saat menunggu I/O—menyebabkan ribuan pesan menumpuk di antrean sebelum scaling terpicu. Metrik target tracking mana yang sebaiknya dipakai?'
    },
    options: [
      { en: 'Visible messages per in-service instance', id: 'Pesan terlihat per instance aktif' },
      { en: 'Average disk reads per worker', id: 'Rata-rata pembacaan disk per worker' },
      { en: 'Total messages received per minute', id: 'Total pesan diterima per menit' },
      { en: 'Average inbound bytes per instance', id: 'Rata-rata byte masuk per instance' }
    ],
    answer: 0,
    why: {
      en: 'Divide the waiting message count by in-service workers. For a fixed backlog the metric falls as processing capacity increases.',
      id: 'Bagi jumlah pesan menunggu dengan worker aktif. Untuk antrean tetap, metrik turun saat kapasitas proses naik.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Disk reads measure activity, not demand.', id: 'Pembacaan disk mengukur aktivitas, bukan kebutuhan.' },
      { en: 'Received messages track deliveries rather than work left.', id: 'Pesan diterima mengukur pengiriman, bukan sisa tugas.' },
      { en: 'Network bytes miss waiting jobs.', id: 'Byte jaringan tidak mengukur tugas menunggu.' }
    ],
    keywords: [
      ['back up', 'menumpuk', 'Hitung antrean'],
      ['target tracking', 'target tracking', 'Bagi dengan worker aktif']
    ],
    tip: {
      en: 'Normalize queue depth by worker count.',
      id: 'Bagi panjang antrean dengan jumlah worker.'
    }
  },
  {
    id: 'saa-d3-10',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html',
    q: {
      en: 'A pharmaceutical research lab runs nightly molecular docking simulations packaged as Docker containers. Each run queues 5,000 dependent and independent jobs lasting 30–90 minutes each, and requires dynamic provisioning of compute-optimized and Spot instances that scale to zero when idle. Which AWS service is purpose-built for this workload?',
      id: 'Sebuah lab riset farmasi menjalankan simulasi molekuler malam hari yang dikemas sebagai container Docker. Setiap proses mengantrekan 5.000 job dependen maupun independen berdurasi 30–90 menit masing-masing, serta butuh provisioning dinamis instance compute-optimized dan Spot yang turun ke nol saat menganggur. Layanan AWS mana yang dirancang khusus untuk workload ini?'
    },
    options: [
      { en: 'AWS Lambda', id: 'AWS Lambda' },
      { en: 'AWS Batch', id: 'AWS Batch' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' },
      { en: 'Amazon ECS', id: 'Amazon ECS' }
    ],
    answer: 1,
    why: {
      en: 'Batch schedules dependent jobs from queues and scales managed compute environments to demand. Set minimum vCPUs to zero where appropriate.',
      id: 'Batch menjadwalkan job dengan dependensi dari antrean dan menyesuaikan kapasitas compute terkelola. Atur minimum vCPU ke nol bila sesuai.'
    },
    wrong: [
      { en: 'Standard Lambda invocations run for at most 30 minutes and do not manage job dependencies.', id: 'Pemanggilan Lambda standar berjalan maksimal 30 menit dan tidak mengelola dependensi job.' },
      { en: '', id: '' },
      { en: 'Elastic Beanstalk is designed for web applications rather than complex dependent batch job queues scaling to zero.', id: 'Elastic Beanstalk dirancang untuk aplikasi web, bukan antrean 5.000 job batch dengan dependensi.' },
      { en: 'ECS schedules tasks but would need additional orchestration for job dependencies.', id: 'ECS menjadwalkan task tapi perlu orkestrasi tambahan untuk dependensi job.' }
    ],
    keywords: [
      ['dependent', 'dependen', 'Urutan job'],
      ['Spot', 'Spot', 'Compute environment']
    ],
    tip: {
      en: 'Queued simulations with dependencies favor Batch.',
      id: 'Antrean simulasi dengan dependensi cocok untuk Batch.'
    }
  },
  {
    id: 'saa-d3-11',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html',
    q: {
      en: 'A simulation runs across 32 EC2 instances. Its MPI workers exchange data every few milliseconds and spend most of their time waiting for peers. The team prioritizes low network latency over rack isolation. Which placement should the team use?',
      id: 'Simulasi berjalan di 32 instance EC2. Worker MPI bertukar data tiap beberapa milidetik dan sering menunggu worker lain. Tim mengutamakan latensi jaringan rendah ketimbang isolasi rak. Penempatan mana yang sesuai?'
    },
    options: [
      { en: 'Partition placement across two AZs', id: 'Penempatan partition di dua AZ' },
      { en: 'Default placement across three AZs', id: 'Penempatan default di tiga AZ' },
      { en: 'Partition placement within one AZ', id: 'Penempatan partition di satu AZ' },
      { en: 'Cluster placement within one AZ', id: 'Penempatan cluster di satu AZ' }
    ],
    answer: 3,
    why: {
      en: 'Cluster placement packs instances close together within one AZ for tightly coupled network traffic.',
      id: 'Penempatan cluster mendekatkan instance dalam satu AZ untuk komunikasi intensif.'
    },
    wrong: [
      { en: 'Cross-zone traffic adds distance.', id: 'Trafik lintas zona menambah jarak.' },
      { en: 'Default placement gives no proximity guarantee.', id: 'Penempatan default tidak menjamin kedekatan.' },
      { en: 'Partition placement separates hardware groups.', id: 'Partition memisahkan kelompok hardware.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['MPI', 'MPI', 'Komunikasi intensif'],
      ['low network latency', 'latensi jaringan rendah', 'Cluster']
    ],
    tip: {
      en: 'Frequent peer exchanges favor proximity.',
      id: 'Pertukaran data yang sering butuh jarak dekat.'
    }
  },
  {
    id: 'saa-d3-12',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html',
    q: {
      en: 'A critical financial clearing application runs on 6 EC2 instances across two Availability Zones (3 per AZ). To minimize the risk of correlated hardware rack failures taking down multiple instances simultaneously, each instance in an AZ must run on completely separate underlying hardware racks. Which EC2 Placement Group strategy fits?',
      id: 'Sebuah aplikasi kliring keuangan kritis berjalan di 6 instance EC2 di dua Availability Zone (3 per AZ). Untuk meminimalkan risiko kegagalan rak hardware bersamaan yang menjatuhkan banyak instance sekaligus, setiap instance dalam satu AZ harus berjalan di rak hardware terpisah. Strategi EC2 Placement Group mana yang cocok?'
    },
    options: [
      { en: 'Cluster Placement Group', id: 'Cluster Placement Group' },
      { en: 'Auto Scaling Warm Pool', id: 'Auto Scaling Warm Pool' },
      { en: 'Spread Placement Group', id: 'Spread Placement Group' },
      { en: 'Dedicated Tenancy only', id: 'Dedicated Tenancy saja' }
    ],
    answer: 2,
    why: {
      en: 'Spread Placement Groups place each individual EC2 instance on distinct underlying rack hardware with independent power and networking, supporting up to 7 running instances per AZ per group—ideal for small sets of critical instances.',
      id: 'Spread Placement Group menempatkan setiap instance EC2 pada rak hardware fisik terpisah dengan daya dan jaringan independen, mendukung hingga 7 instance aktif per AZ per grup—ideal untuk sejumlah kecil instance kritis.'
    },
    wrong: [
      { en: 'Cluster Placement Groups pack instances close together in one AZ, increasing correlated failure risk.', id: 'Cluster Placement Group menumpuk instance berdekatan di satu AZ sehingga risiko kegagalan serempak lebih tinggi.' },
      { en: 'Warm Pools pre-initialize stopped instances for faster scale-out; they do not control physical rack isolation.', id: 'Warm Pool hanya mempercepat booting saat scale-out, bukan mengatur pemisahan rak fisik.' },
      { en: '', id: '' },
      { en: 'Dedicated tenancy isolates hardware from other AWS customers, not necessarily separating your own instances across distinct racks.', id: 'Dedicated tenancy mengisolasi dari pelanggan lain, bukan menjamin pemisahan rak antar instance milikmu sendiri.' }
    ],
    keywords: [
      ['6 EC2 instances across two Availability Zones (3 per AZ)', '6 instance EC2 di dua Availability Zone (3 per AZ)', 'Memenuhi batas Spread Placement Group'],
      ['completely separate underlying hardware racks', 'rak hardware terpisah', 'Pilih Spread Placement Group']
    ],
    tip: {
      en: 'Placement Groups: Cluster = HPC low latency (1 AZ); Spread = distinct racks (max 7/AZ); Partition = large HDFS/Kafka clusters.',
      id: 'Placement Groups: Cluster = HPC latensi rendah (1 AZ); Spread = rak terpisah (maks 7/AZ); Partition = cluster besar HDFS/Kafka.'
    }
  },
  {
    id: 'saa-d3-13',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html',
    q: {
      en: 'A global news site serves 10 million requests per minute through Amazon CloudFront. The team needs to normalize URL query strings and set a custom request header before each cache lookup with sub-millisecond execution time and the LOWEST cost at the edge. Which edge compute feature should they choose?',
      id: 'Sebuah situs berita global melayani 10 juta request per menit lewat Amazon CloudFront. Tim perlu menormalisasi URL query string dan mengatur header permintaan khusus sebelum setiap pencarian cache dengan waktu eksekusi sub-milidetik dan biaya PALING rendah di edge. Fitur komputasi edge mana yang harus dipilih?'
    },
    options: [
      { en: 'CloudFront Functions on viewer request', id: 'CloudFront Functions saat viewer request' },
      { en: 'CloudFront Functions on viewer response', id: 'CloudFront Functions saat viewer response' },
      { en: 'Lambda@Edge on origin response', id: 'Lambda@Edge saat origin response' },
      { en: 'Lambda@Edge on origin request', id: 'Lambda@Edge saat origin request' }
    ],
    answer: 0,
    why: {
      en: 'Viewer request functions can normalize the cache key before lookup with lightweight JavaScript, including on cache hits.',
      id: 'Fungsi viewer request bisa menormalkan cache key sebelum pencarian dengan JavaScript ringan, termasuk saat cache hit.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Viewer responses run after lookup.', id: 'Viewer response berjalan setelah pencarian.' },
      { en: 'An origin response is too late to change the request.', id: 'Respons origin terlambat untuk mengubah permintaan.' },
      { en: 'Origin requests run after a cache miss.', id: 'Origin request berjalan setelah cache miss.' }
    ],
    keywords: [
      ['before', 'sebelum', 'Viewer request'],
      ['query strings', 'query string', 'Normalisasi cache key']
    ],
    tip: {
      en: 'Pick the event before cache lookup.',
      id: 'Pilih event sebelum pencarian cache.'
    }
  },
  {
    id: 'saa-d3-14',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/wavelength/latest/developerguide/what-is-wavelength.html',
    q: {
      en: 'An augmented reality (AR) gaming startup requires single-digit millisecond latency between mobile players connected over 5G carrier networks and real-time game rendering compute nodes, without traffic traversing multiple internet hops to a distant AWS Region. Which AWS edge infrastructure service should the architect deploy to?',
      id: 'Sebuah startup game augmented reality (AR) membutuhkan latensi milidetik tunggal antara pemain mobile yang terhubung lewat jaringan operator 5G dan node compute rendering game real-time, tanpa trafik melewati banyak hop internet menuju AWS Region yang jauh. Layanan infrastruktur edge AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'AWS Local Zones', id: 'AWS Local Zones' },
      { en: 'AWS Wavelength', id: 'AWS Wavelength' },
      { en: 'AWS Outposts installed in the company headquarters', id: 'AWS Outposts yang dipasang di kantor pusat perusahaan' }
    ],
    answer: 2,
    why: {
      en: 'Wavelength places compute at the edge of participating carrier networks. Verify carrier availability and measured latency for the target users.',
      id: 'Wavelength menempatkan compute di tepi jaringan operator peserta. Cek ketersediaan operator dan ukur latensi pengguna sasaran.'
    },
    wrong: [
      { en: 'Edge delivery does not host the required game instances inside the carrier network.', id: 'Distribusi edge tidak menempatkan instance game di jaringan operator.' },
      { en: 'A nearby metro site need not sit inside the carrier network.', id: 'Lokasi metro terdekat belum tentu di dalam jaringan operator.' },
      { en: '', id: '' },
      { en: 'AWS Outposts brings AWS hardware into a private customer data center, not across public 5G telecom edge networks.', id: 'AWS Outposts menaruh hardware AWS di data center perusahaan sendiri, bukan di jaringan 5G operator seluler.' }
    ],
    keywords: [
      ['5G carrier networks', 'jaringan operator 5G', 'Edge operator'],
      ['rendering', 'rendering', 'Perlu compute']
    ],
    tip: {
      en: 'Carrier-hosted compute points to Wavelength.',
      id: 'Compute di jaringan operator mengarah ke Wavelength.'
    }
  },
  {
    id: 'saa-d3-15',
    domain: 3,
    task: '3.3',
    source: 'https://aws.amazon.com/elasticache/',
    q: {
      en: 'A competitive mobile game displays a live global top-100 player leaderboard that updates thousands of times per second. The database layer must maintain automatically sorted rankings in memory with sub-millisecond response times, Multi-AZ automatic failover, and snapshot persistence. Which AWS service and engine should the architect select?',
      id: 'Sebuah game mobile kompetitif menampilkan papan peringkat (leaderboard) top-100 global real-time yang diperbarui ribuan kali per detik. Lapisan database harus menjaga peringkat terurut otomatis di memori dengan respons sub-milidetik, failover otomatis Multi-AZ, dan persistensi snapshot. Layanan dan engine AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached.', id: 'Amazon ElastiCache for Memcached.' },
      { en: 'Amazon ElastiCache for Valkey', id: 'Amazon ElastiCache for Valkey' },
      { en: 'Amazon DynamoDB Accelerator', id: 'Amazon DynamoDB Accelerator' },
      { en: 'Amazon DocumentDB', id: 'Amazon DocumentDB' }
    ],
    answer: 1,
    why: {
      en: 'Valkey sorted sets maintain scores and ranks. Use replicas across zones with automatic failover and configure snapshots.',
      id: 'Sorted set Valkey menjaga skor dan peringkat. Gunakan replika lintas zona dengan failover otomatis dan atur snapshot.'
    },
    wrong: [
      { en: 'Memcached does not support complex data structures like Sorted Sets, Multi-AZ failover, or persistence snapshots.', id: 'Memcached tidak mendukung struktur data Sorted Sets, failover Multi-AZ, maupun persistensi snapshot.' },
      { en: '', id: '' },
      { en: 'DAX caches DynamoDB reads without providing sorted set commands.', id: 'DAX menyimpan cache bacaan DynamoDB tanpa perintah sorted set.' },
      { en: 'Document indexes do not provide an in-memory sorted set engine.', id: 'Indeks dokumen tidak menyediakan mesin sorted set di memori.' }
    ],
    keywords: [
      ['rankings', 'peringkat', 'Sorted set'],
      ['in memory', 'di memori', 'Valkey']
    ],
    tip: {
      en: 'A changing leaderboard needs efficient rank updates.',
      id: 'Papan skor dinamis perlu pembaruan peringkat yang efisien.'
    }
  },
  {
    id: 'saa-d3-16',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html',
    q: {
      en: 'A team wants a node-based ElastiCache cluster for disposable HTML fragments in front of RDS. The client already distributes keys across nodes. The engine must handle commands on multiple threads per node and can lose cached entries during failure. Which engine fits?',
      id: 'Tim butuh cluster ElastiCache berbasis node untuk fragmen HTML sementara di depan RDS. Klien sudah membagi key ke beberapa node. Mesin harus menangani perintah di banyak thread per node dan boleh kehilangan cache saat gangguan. Mesin mana yang sesuai?'
    },
    options: [
      { en: 'ElastiCache for Valkey', id: 'ElastiCache for Valkey' },
      { en: 'ElastiCache for Redis OSS', id: 'ElastiCache for Redis OSS' },
      { en: 'DynamoDB Accelerator', id: 'DynamoDB Accelerator' },
      { en: 'ElastiCache for Memcached', id: 'ElastiCache for Memcached' }
    ],
    answer: 3,
    why: {
      en: 'Memcached handles commands across threads and fits client-side partitioning when the database can rebuild any entry.',
      id: 'Memcached memproses perintah di banyak thread dan cocok untuk partisi di klien bila database bisa membuat ulang tiap entri.'
    },
    wrong: [
      { en: 'Valkey uses a different command execution model despite parallel I/O.', id: 'Walau I/O paralel, model eksekusi perintah Valkey berbeda.' },
      { en: 'Redis OSS does not use this multithreaded command model.', id: 'Redis OSS tidak memakai model perintah multithread ini.' },
      { en: 'DAX targets DynamoDB reads.', id: 'DAX untuk bacaan DynamoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['multiple threads', 'banyak thread', 'Memcached'],
      ['disposable', 'sementara', 'Cache bisa dibuat ulang']
    ],
    tip: {
      en: 'Check how the engine executes commands.',
      id: 'Periksa cara mesin menjalankan perintah.'
    }
  },
  {
    id: 'saa-d3-17',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html',
    q: {
      en: 'An e-commerce product catalog stored in Amazon DynamoDB serves 95% reads and 5% writes. During holiday flash sales, eventually consistent product detail lookups must drop from single-digit milliseconds to microseconds without rewriting existing DynamoDB API application code or managing cache invalidation logic manually. Which AWS service should be added?',
      id: 'Sebuah katalog produk e-commerce yang disimpan di Amazon DynamoDB melayani 95% baca dan 5% tulis. Saat flash sale liburan, pencarian detail produk dengan eventual consistency harus turun dari milidetik ke mikrodetik tanpa menulis ulang kode API DynamoDB aplikasi maupun mengelola logika invalidasi cache manual. Layanan AWS mana yang harus ditambahkan?'
    },
    options: [
      { en: 'DynamoDB Accelerator (DAX)', id: 'DynamoDB Accelerator (DAX)' },
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon DynamoDB Streams with AWS Lambda', id: 'Amazon DynamoDB Streams dengan AWS Lambda' },
      { en: 'Amazon RDS Proxy', id: 'Amazon RDS Proxy' }
    ],
    answer: 0,
    why: {
      en: 'DAX caches eventually consistent reads through a DynamoDB-compatible client. Cache hits can return in microseconds.',
      id: 'DAX menyimpan bacaan eventual melalui klien yang kompatibel dengan DynamoDB. Cache hit bisa kembali dalam mikrodetik.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'ElastiCache for Memcached is not DynamoDB API-compatible and requires rewriting application caching logic.', id: 'ElastiCache for Memcached tidak kompatibel dengan API DynamoDB dan menuntut penulisan ulang kode cache.' },
      { en: 'DynamoDB Streams captures item-level write changes for triggers rather than providing microsecond read caching.', id: 'DynamoDB Streams menangkap perubahan tulis untuk pemicu event, bukan cache baca mikrodetik.' },
      { en: 'RDS Proxy is for relational Amazon RDS and Aurora databases, not DynamoDB.', id: 'RDS Proxy khusus untuk database relasional RDS dan Aurora, bukan DynamoDB.' }
    ],
    keywords: [
      ['eventually consistent', 'eventual consistency', 'Cocok untuk cache'],
      ['microseconds', 'mikrodetik', 'DAX']
    ],
    tip: {
      en: 'Check consistency before relying on a DAX cache hit.',
      id: 'Cek konsistensi sebelum mengandalkan cache hit DAX.'
    }
  },
  {
    id: 'saa-d3-18',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html',
    q: {
      en: 'A ticketing and event startup runs a PostgreSQL database whose traffic is nearly zero overnight, spikes 30x within seconds whenever an influencer shares a link, and drops back down 10 minutes later. Manually resizing RDS instances causes brief downtime and slow reactions. Which relational database option scales capacity smoothly in seconds to match sudden demand?',
      id: 'Sebuah startup tiket acara menjalankan database PostgreSQL yang trafiknya hampir nol di malam hari, melonjak 30x dalam hitungan detik setiap kali influencer membagikan tautan, lalu turun kembali 10 menit kemudian. Mengubah ukuran instance RDS secara manual menimbulkan downtime singkat dan lambat bereaksi. Opsi database relasional mana yang menaik-turunkan kapasitas secara halus dalam hitungan detik?'
    },
    options: [
      { en: 'Amazon Redshift Provisioned cluster', id: 'Cluster Amazon Redshift Provisioned' },
      { en: 'Amazon RDS for PostgreSQL with manual vertical scaling', id: 'Amazon RDS for PostgreSQL dengan vertical scaling manual' },
      { en: 'Self-managed PostgreSQL on a fixed EC2 Reserved Instance', id: 'PostgreSQL mandiri di satu EC2 Reserved Instance tetap' },
      { en: 'Amazon Aurora PostgreSQL Serverless v2', id: 'Amazon Aurora PostgreSQL Serverless v2' }
    ],
    answer: 3,
    why: {
      en: 'Aurora Serverless v2 adjusts compute within a configured capacity range. Set a sufficient minimum for expected spikes and test scaling under load.',
      id: 'Aurora Serverless v2 menyesuaikan compute dalam rentang kapasitas yang diatur. Siapkan minimum yang cukup untuk lonjakan dan uji scaling saat sibuk.'
    },
    wrong: [
      { en: 'Redshift is an OLAP analytics warehouse, not a transactional PostgreSQL OLTP database.', id: 'Redshift adalah data warehouse OLAP, bukan database transaksi PostgreSQL OLTP.' },
      { en: 'Manual vertical scaling on standard RDS causes brief failover/downtime and cannot react within seconds.', id: 'Vertical scaling manual di RDS standar memicu downtime singkat dan terlalu lambat merespons lonjakan detik.' },
      { en: 'Fixed capacity does not adjust to traffic.', id: 'Kapasitas tetap tidak mengikuti trafik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['spikes 30x', 'melonjak 30x', 'Compute elastis'],
      ['PostgreSQL', 'PostgreSQL', 'Aurora kompatibel']
    ],
    tip: {
      en: 'Check the capacity range for bursty SQL traffic.',
      id: 'Cek rentang kapasitas untuk lonjakan SQL.'
    }
  },
  {
    id: 'saa-d3-19',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html',
    q: {
      en: 'A logistics enterprise wants to migrate a 4 TB on-premises Oracle database (including tables, views, and PL/SQL stored procedures) to Amazon Aurora PostgreSQL with minimal production downtime during the cutover. Which AWS migration tool combination is required for this heterogeneous migration?',
      id: 'Sebuah perusahaan logistik ingin memigrasikan database Oracle on-premises berukuran 4 TB (termasuk tabel, view, dan stored procedure PL/SQL) ke Amazon Aurora PostgreSQL dengan downtime produksi minimal saat cutover. Kombinasi alat migrasi AWS mana yang dibutuhkan untuk migrasi heterogen ini?'
    },
    options: [
      { en: 'DMS full load followed by validation', id: 'Full load DMS lalu validasi' },
      { en: 'DMS Schema Conversion and full load with CDC', id: 'DMS Schema Conversion dan full load dengan CDC' },
      { en: 'DMS Schema Conversion and a single full load', id: 'DMS Schema Conversion dan satu full load' },
      { en: 'DMS change data capture on an empty target', id: 'Change data capture DMS pada target kosong' }
    ],
    answer: 1,
    why: {
      en: 'Convert the schema and review procedures that need manual changes. Load existing rows and use change data capture until cutover.',
      id: 'Konversi skema dan tinjau prosedur yang perlu diubah manual. Muat baris lama lalu pakai change data capture sampai peralihan.'
    },
    wrong: [
      { en: 'Validation does not translate procedures or track later writes.', id: 'Validasi tidak menerjemahkan prosedur atau melacak penulisan berikutnya.' },
      { en: '', id: '' },
      { en: 'Changes during the load would be missed.', id: 'Perubahan selama pemuatan terlewat.' },
      { en: 'CDC alone skips historical rows.', id: 'CDC saja melewatkan baris lama.' }
    ],
    keywords: [
      ['PL/SQL', 'PL/SQL', 'Periksa konversi'],
      ['minimal production downtime', 'downtime produksi minimal', 'CDC']
    ],
    tip: {
      en: 'Separate schema conversion from live change replication.',
      id: 'Pisahkan konversi skema dan replikasi perubahan langsung.'
    }
  },
  {
    id: 'saa-d3-20',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/neptune/latest/userguide/intro.html',
    q: {
      en: 'A fraud analytics team needs to detect hidden rings of linked accounts, shared device fingerprints, shared credit cards, and multi-hop payment relationships in real time using Gremlin or openCypher traversal queries. Traditional SQL joins across billions of edges have become too slow. Which purpose-built AWS database should they adopt?',
      id: 'Sebuah tim analitik fraud perlu mendeteksi jaringan tersembunyi dari akun yang saling terkait, sidik jari perangkat bersama, kartu kredit bersama, dan relasi pembayaran multi-hop secara real-time memakai query traversal Gremlin atau openCypher. SQL join tradisional pada miliaran relasi sudah terlalu lambat. Database AWS purpose-built mana yang harus diadopsi?'
    },
    options: [
      { en: 'Amazon RDS for MySQL', id: 'Amazon RDS for MySQL' },
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' },
      { en: 'Amazon Keyspaces', id: 'Amazon Keyspaces' }
    ],
    answer: 2,
    why: {
      en: 'Neptune stores nodes and relationships natively and supports Gremlin and openCypher for traversing payment paths.',
      id: 'Neptune menyimpan simpul dan relasi secara native serta mendukung Gremlin dan openCypher untuk menelusuri jalur pembayaran.'
    },
    wrong: [
      { en: 'MySQL does not expose the requested graph query interfaces.', id: 'MySQL tidak menyediakan antarmuka query graf yang diminta.' },
      { en: 'DynamoDB is a key-value/document store and does not natively execute Gremlin/openCypher graph traversals.', id: 'DynamoDB adalah key-value/document store dan tidak mendukung traversal graf Gremlin/openCypher.' },
      { en: '', id: '' },
      { en: 'Amazon Keyspaces is a managed Apache Cassandra wide-column database, not a graph database.', id: 'Amazon Keyspaces adalah wide-column database kompatibel Cassandra, bukan graph database.' }
    ],
    keywords: [
      ['multi-hop', 'multi-hop', 'Telusuri relasi'],
      ['Gremlin', 'Gremlin', 'Neptune']
    ],
    tip: {
      en: 'Choose by traversal language and access pattern.',
      id: 'Pilih berdasarkan bahasa traversal dan pola akses.'
    }
  },
  {
    id: 'saa-d3-21',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html',
    q: {
      en: 'A retail engineering team is migrating an existing product catalog service built on MongoDB to AWS. They want to keep using their existing MongoDB drivers and JSON document queries while offloading patching, backups, and high-availability scaling to a fully managed AWS database. Which service should they select?',
      id: 'Sebuah tim engineering ritel memigrasikan layanan katalog produk yang dibangun di atas MongoDB ke AWS. Mereka ingin tetap memakai driver MongoDB dan query dokumen JSON yang ada sambil menyerahkan patching, backup, dan scaling High Availability ke database terkelola AWS. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon Keyspaces', id: 'Amazon Keyspaces' },
      { en: 'Amazon DocumentDB', id: 'Amazon DocumentDB' },
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' }
    ],
    answer: 1,
    why: {
      en: 'DocumentDB supports MongoDB-compatible drivers and document queries. Check the actual operators and driver version before migration.',
      id: 'DocumentDB mendukung driver dan query dokumen yang kompatibel dengan MongoDB. Periksa operator dan versi driver sebelum migrasi.'
    },
    wrong: [
      { en: 'Amazon Keyspaces is compatible with Apache Cassandra (CQL), not MongoDB.', id: 'Amazon Keyspaces kompatibel dengan Apache Cassandra (CQL), bukan MongoDB.' },
      { en: '', id: '' },
      { en: 'ElastiCache for Memcached is a volatile key-value cache, not a durable MongoDB-compatible database.', id: 'ElastiCache for Memcached adalah cache volatil, bukan database persisten kompatibel MongoDB.' },
      { en: 'Redshift is a relational SQL OLAP data warehouse, not a MongoDB-compatible document database.', id: 'Redshift adalah data warehouse SQL OLAP, bukan database dokumen kompatibel MongoDB.' }
    ],
    keywords: [
      ['MongoDB drivers', 'driver MongoDB', 'Cek kompatibilitas'],
      ['JSON', 'JSON', 'Dokumen']
    ],
    tip: {
      en: 'Driver compatibility narrows the database choice.',
      id: 'Kompatibilitas driver mempersempit pilihan database.'
    }
  },
  {
    id: 'saa-d3-22',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html',
    q: {
      en: 'A SaaS company runs three containerized HTTP microservices on Amazon ECS: /orders, /billing, and /inventory. They want a single HTTPS entry point that routes requests to the appropriate ECS target group based on URL path and hostname, terminates TLS with ACM, and integrates directly with AWS WAF. Which load balancer should they deploy?',
      id: 'Sebuah perusahaan SaaS menjalankan tiga microservice HTTP berbasis container di Amazon ECS: /orders, /billing, dan /inventory. Mereka ingin satu pintu masuk HTTPS yang merutekan request ke target group ECS yang tepat berdasarkan URL path dan hostname, melakukan terminasi TLS dengan ACM, serta terintegrasi langsung dengan AWS WAF. Load balancer mana yang harus di-deploy?'
    },
    options: [
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' },
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Gateway Load Balancer (GWLB)', id: 'Gateway Load Balancer (GWLB)' },
      { en: 'Application Load Balancer (ALB)', id: 'Application Load Balancer (ALB)' }
    ],
    answer: 3,
    why: {
      en: 'Application Load Balancer operates at Layer 7 (HTTP/HTTPS), natively supporting path-based (/orders, /billing) and host-based routing to ECS target groups, ACM TLS termination, and direct AWS WAF integration.',
      id: 'Application Load Balancer bekerja di Layer 7 (HTTP/HTTPS), mendukung path-based (/orders, /billing) dan host-based routing ke target group ECS, terminasi TLS ACM, serta integrasi langsung AWS WAF.'
    },
    wrong: [
      { en: 'Transit Gateway is a regional VPC/network router, not a Layer 7 HTTP load balancer.', id: 'Transit Gateway adalah router jaringan antar-VPC, bukan load balancer HTTP Layer 7.' },
      { en: 'NLB operates at Layer 4 (TCP/UDP) and cannot inspect URL paths/hostnames or attach AWS WAF directly.', id: 'NLB bekerja di Layer 4 (TCP/UDP) sehingga tidak bisa melihat URL path/hostname maupun dipasang AWS WAF langsung.' },
      { en: 'GWLB routes Layer 3/4 IP traffic to third-party security appliances, not HTTP path-based microservice routing.', id: 'GWLB merutekan trafik Layer 3/4 ke appliance firewall pihak ketiga, bukan routing HTTP path microservice.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['based on URL path and hostname', 'berdasarkan URL path dan hostname', 'Pilih Application Load Balancer (ALB)'],
      ['integrates directly with AWS WAF', 'terintegrasi langsung dengan AWS WAF', 'Application Load Balancer (ALB)']
    ],
    tip: {
      en: 'HTTP/HTTPS Layer 7 + path/host routing + AWS WAF + Lambda/ECS targets → Application Load Balancer (ALB).',
      id: 'HTTP/HTTPS Layer 7 + path/host routing + AWS WAF + target Lambda/ECS → Application Load Balancer (ALB).'
    }
  },
  {
    id: 'saa-d3-23',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html',
    q: {
      en: 'A financial market-data feed distributes real-time FIX protocol messages over raw TCP and UDP to institutional subscribers. The front-end load balancer must handle millions of requests per second with ultra-low latency, preserve original client source IP addresses, and expose static Elastic IP addresses per Availability Zone for subscriber firewalls. Which load balancer should be chosen?',
      id: 'Sebuah feed data pasar keuangan mendistribusikan pesan protokol FIX real-time lewat TCP dan UDP mentah ke pelanggan institusi. Load balancer depan harus menangani jutaan request per detik dengan latensi ultra-rendah, mempertahankan alamat IP asli klien, dan menyediakan Elastic IP statis per Availability Zone untuk firewall pelanggan. Load balancer mana yang harus dipilih?'
    },
    options: [
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Application Load Balancer (ALB)', id: 'Application Load Balancer (ALB)' },
      { en: 'Gateway Load Balancer (GWLB)', id: 'Gateway Load Balancer (GWLB)' },
      { en: 'Amazon API Gateway REST API', id: 'Amazon API Gateway REST API' }
    ],
    answer: 0,
    why: {
      en: 'An internet-facing NLB supports TCP and UDP listeners and one Elastic IP per enabled AZ. Choose targets and client IP preservation settings that retain source addresses.',
      id: 'NLB publik mendukung listener TCP dan UDP serta satu Elastic IP per AZ aktif. Pilih target dan pengaturan preservasi IP yang mempertahankan alamat asal.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'ALB only supports Layer 7 HTTP/HTTPS/gRPC (no raw TCP/UDP) and does not provide static Elastic IPs natively.', id: 'ALB hanya mendukung Layer 7 HTTP/HTTPS/gRPC (bukan TCP/UDP mentah) dan tidak punya Elastic IP statis bawaan.' },
      { en: 'GWLB is specifically for transparent routing to inline network security appliances using GENEVE encapsulation.', id: 'GWLB khusus untuk inspeksi appliance keamanan jaringan inline lewat GENEVE.' },
      { en: 'API Gateway is for HTTP/REST/WebSocket APIs, not raw TCP/UDP FIX feeds with static IPs.', id: 'API Gateway untuk API HTTP/REST/WebSocket, bukan protokol TCP/UDP mentah ber-IP statis.' }
    ],
    keywords: [
      ['UDP', 'UDP', 'Layer 4'],
      ['Elastic IP', 'Elastic IP', 'Alamat tetap per AZ']
    ],
    tip: {
      en: 'Check both the protocol and target settings.',
      id: 'Periksa protokol dan pengaturan target.'
    }
  },
  {
    id: 'saa-d3-24',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html',
    q: {
      en: 'A security team deploys an Auto Scaling fleet of third-party virtual firewall and intrusion detection appliances in a dedicated inspection VPC. All traffic entering and leaving 10 application VPCs must transparently flow through these appliances for Layer 3/4 inspection while automatically scaling and replacing unhealthy appliances. Which load balancer is built for this?',
      id: 'Sebuah tim keamanan men-deploy armada Auto Scaling appliance firewall virtual dan IDS pihak ketiga di inspection VPC khusus. Seluruh trafik masuk dan keluar dari 10 VPC aplikasi harus mengalir transparan melewati appliance tersebut untuk inspeksi Layer 3/4 sambil otomatis scaling dan mengganti appliance rusak. Load balancer mana yang dibuat untuk ini?'
    },
    options: [
      { en: 'Application Load Balancer (ALB)', id: 'Application Load Balancer (ALB)' },
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Gateway Load Balancer (GWLB)', id: 'Gateway Load Balancer (GWLB)' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 2,
    why: {
      en: 'GWLB distributes encapsulated traffic to healthy virtual appliances. The Auto Scaling group handles replacement.',
      id: 'GWLB membagi trafik terenkapsulasi ke appliance virtual sehat. Auto Scaling group menangani penggantian.'
    },
    wrong: [
      { en: 'ALB only handles Layer 7 HTTP/HTTPS web traffic, not transparent Layer 3/4 security appliance inspection.', id: 'ALB hanya menangani trafik web HTTP/HTTPS Layer 7, bukan inspeksi appliance keamanan Layer 3/4.' },
      { en: 'NLB load-balances TCP/UDP application servers rather than acting as a bump-in-the-wire GENEVE appliance gateway.', id: 'NLB untuk server aplikasi TCP/UDP, bukan gateway transparan GENEVE untuk appliance keamanan.' },
      { en: '', id: '' },
      { en: 'A transit hub routes between networks but does not balance individual inspection appliances.', id: 'Hub transit menghubungkan jaringan tanpa membagi beban antar-appliance inspeksi.' }
    ],
    keywords: [
      ['transparently', 'transparan', 'GWLB'],
      ['virtual firewall', 'firewall virtual', 'Armada appliance']
    ],
    tip: {
      en: 'Look for transparent appliance insertion.',
      id: 'Cari penyisipan appliance secara transparan.'
    }
  },
  {
    id: 'saa-d3-25',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html',
    q: {
      en: 'A large enterprise currently has 45 VPCs in us-east-1 plus two on-premises data centers connected via Site-to-Site VPN and Direct Connect. Managing a full mesh of VPC Peering connections has become unmanageable because VPC Peering is non-transitive. Which AWS networking service provides a scalable central hub-and-spoke topology?',
      id: 'Sebuah perusahaan besar saat ini memiliki 45 VPC di us-east-1 plus dua data center on-premises yang terhubung lewat Site-to-Site VPN dan Direct Connect. Mengelola full mesh koneksi VPC Peering sudah tidak terkendali karena VPC Peering bersifat non-transitif. Layanan jaringan AWS mana yang menyediakan topologi hub-and-spoke terpusat yang skalabel?'
    },
    options: [
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' },
      { en: 'NAT Gateways deployed in every VPC', id: 'NAT Gateways yang di-deploy di setiap VPC' },
      { en: 'Direct Connect gateway', id: 'Direct Connect gateway' },
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' }
    ],
    answer: 0,
    why: {
      en: 'Transit Gateway routes between VPC and VPN attachments. A Direct Connect gateway can connect the private circuits to the hub.',
      id: 'Transit Gateway merutekan trafik antar-attachment VPC dan VPN. Direct Connect gateway bisa menghubungkan sirkuit privat ke hub.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'NAT Gateways provide outbound internet access for private subnets, not inter-VPC hub routing.', id: 'NAT Gateway untuk akses internet keluar private subnet, bukan routing hub antar-VPC.' },
      { en: 'This connects dedicated circuits to gateways, without providing general transitive routing among VPCs.', id: 'Ini menghubungkan sirkuit khusus ke gateway tanpa routing transit umum antar-VPC.' },
      { en: 'AWS PrivateLink exposes specific individual services uni-directionally; it is not a full transitive VPC-to-VPC and on-prem hub router.', id: 'PrivateLink mengekspos layanan individual searah, bukan router hub transitif untuk banyak VPC dan on-premises.' }
    ],
    keywords: [
      ['non-transitive', 'non-transitif', 'Peering tidak meneruskan trafik'],
      ['hub-and-spoke', 'hub-and-spoke', 'Transit Gateway']
    ],
    tip: {
      en: 'A central routing hub replaces a peering mesh.',
      id: 'Hub routing pusat menggantikan mesh peering.'
    }
  },
  {
    id: 'saa-d3-26',
    domain: 3,
    task: '3.4',
    source: 'https://aws.amazon.com/global-accelerator/faqs/',
    q: {
      en: 'A real-time multiplayer shooter game uses a custom UDP protocol to communicate with game server fleets in us-east-1, eu-west-1, and ap-southeast-1. Players in South America and Africa experience high jitter and packet loss traversing the public internet. Which AWS networking service routes UDP traffic onto the AWS global backbone at the nearest edge location with minimal jitter?',
      id: 'Sebuah game shooter multiplayer real-time memakai protokol UDP kustom untuk berkomunikasi dengan armada server game di us-east-1, eu-west-1, dan ap-southeast-1. Pemain di Amerika Selatan dan Afrika mengalami jitter tinggi dan packet loss di internet publik. Layanan jaringan AWS mana yang merutekan trafik UDP ke backbone global AWS sejak lokasi edge terdekat dengan jitter minimal?'
    },
    options: [
      { en: 'Regional Network Load Balancers', id: 'Network Load Balancer Regional' },
      { en: 'Amazon CloudFront with an S3 origin.', id: 'Amazon CloudFront dengan origin S3.' },
      { en: 'Amazon Route 53 Geolocation routing alone.', id: 'Amazon Route 53 Geolocation routing saja.' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' }
    ],
    answer: 3,
    why: {
      en: 'Global Accelerator brings UDP traffic onto the AWS network at an edge location, reducing exposure to variable internet paths.',
      id: 'Global Accelerator membawa trafik UDP ke jaringan AWS di lokasi edge sehingga mengurangi perjalanan lewat jalur internet yang berubah-ubah.'
    },
    wrong: [
      { en: 'An NLB accepts UDP in a Region but does not bring users onto the backbone at the edge.', id: 'NLB menerima UDP di Region tanpa membawa pengguna ke backbone di edge.' },
      { en: 'CloudFront accelerates HTTP/HTTPS web content and does not proxy arbitrary custom UDP gaming protocols.', id: 'CloudFront hanya mempercepat konten HTTP/HTTPS dan tidak mem-proxy protokol UDP gaming kustom.' },
      { en: 'Route 53 returns a Regional IP, after which player packets still travel across congested public internet paths.', id: 'Route 53 hanya mengembalikan IP Region, sehingga paket pemain tetap melewati rute internet publik yang padat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['custom UDP', 'UDP kustom', 'Transport game'],
      ['jitter', 'jitter', 'Pendekkan jalur internet']
    ],
    tip: {
      en: 'Look for an edge entry point for arbitrary UDP.',
      id: 'Cari jalur masuk edge untuk UDP kustom.'
    }
  },
  {
    id: 'saa-d3-27',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways.html',
    q: {
      en: 'A media conglomerate has an on-premises studio in London that transfers terabytes of live production data daily to VPCs in three different AWS Regions (eu-west-2, us-east-1, and ap-southeast-1). They require consistent, dedicated 10 Gbps private network performance without purchasing separate physical fiber circuits for each Region. What should the architect deploy?',
      id: 'Sebuah konglomerat media punya studio on-premises di London yang mentransfer terabyte data produksi harian ke VPC di tiga AWS Region berbeda (eu-west-2, us-east-1, dan ap-southeast-1). Mereka butuh performa jaringan privat dedicated 10 Gbps yang konsisten tanpa membeli sirkuit fiber fisik terpisah untuk setiap Region. Apa yang harus di-deploy?'
    },
    options: [
      { en: 'Site-to-Site VPNs to virtual private gateways in each Region', id: 'Site-to-Site VPN ke virtual private gateway tiap Region' },
      { en: 'Direct Connect with a public VIF for AWS public endpoints', id: 'Direct Connect dengan VIF publik untuk endpoint publik AWS' },
      { en: 'Direct Connect with a private VIF to a Direct Connect gateway', id: 'Direct Connect dengan VIF privat ke Direct Connect gateway' },
      { en: 'A dedicated Direct Connect circuit in each destination Region', id: 'Sirkuit Direct Connect khusus di tiap Region tujuan' }
    ],
    answer: 2,
    why: {
      en: 'Associate the gateway with virtual private gateways in several Regions to reach their VPCs over the same dedicated link.',
      id: 'Hubungkan gateway dengan virtual private gateway di beberapa Region untuk mencapai VPC lewat jalur khusus yang sama.'
    },
    wrong: [
      { en: 'Internet VPNs lack a dedicated circuit.', id: 'VPN internet tidak punya sirkuit khusus.' },
      { en: 'A public VIF reaches public service addresses.', id: 'VIF publik mencapai alamat layanan publik.' },
      { en: '', id: '' },
      { en: 'Separate circuits violate the sharing requirement.', id: 'Sirkuit terpisah melanggar syarat berbagi jalur.' }
    ],
    keywords: [
      ['three different AWS Regions', 'tiga AWS Region berbeda', 'Gateway lintas Region'],
      ['dedicated', 'dedicated', 'Direct Connect']
    ],
    tip: {
      en: 'One private circuit can reach several Regions through a gateway.',
      id: 'Satu sirkuit privat bisa mencapai beberapa Region lewat gateway.'
    }
  },
  {
    id: 'saa-d3-28',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html',
    q: {
      en: 'A ride-hailing company uses Kinesis Data Streams for GPS events. Producers write sequentially per driver. Consumers must replay the last 48 hours after a failure, and each driver\'s events must follow the same shard routing while sharing load across many drivers. Which settings fit?',
      id: 'Perusahaan transportasi memakai Kinesis Data Streams untuk event GPS. Produsen menulis berurutan per pengemudi. Konsumen perlu memutar ulang 48 jam terakhir setelah gangguan. Event tiap pengemudi harus mengikuti rute shard yang sama sambil membagi beban banyak pengemudi. Pengaturan mana yang sesuai?'
    },
    options: [
      { en: 'Partition by event ID and retain for 48 hours.', id: 'Partisi berdasarkan ID event dengan retensi 48 jam.' },
      { en: 'Partition by driver ID and retain for 48 hours.', id: 'Partisi berdasarkan ID pengemudi dengan retensi 48 jam.' },
      { en: 'Partition by driver ID and retain for 24 hours.', id: 'Partisi berdasarkan ID pengemudi dengan retensi 24 jam.' },
      { en: 'Use one constant key and retain for 72 hours.', id: 'Gunakan satu key konstan dengan retensi 72 jam.' }
    ],
    answer: 1,
    why: {
      en: 'A stable partition key routes a driver\'s records together under the current shard map. Extend retention beyond the default day for replay.',
      id: 'Partition key tetap mengarahkan record pengemudi bersama sesuai peta shard saat ini. Perpanjang retensi melebihi default sehari untuk replay.'
    },
    wrong: [
      { en: 'Event IDs split a driver across shards.', id: 'ID event memisahkan satu pengemudi ke beberapa shard.' },
      { en: '', id: '' },
      { en: 'A day covers only half the window.', id: 'Sehari hanya mencakup separuh waktu.' },
      { en: 'One constant key concentrates all writes.', id: 'Satu key konstan memusatkan semua penulisan.' }
    ],
    keywords: [
      ['per driver', 'per pengemudi', 'Partition key'],
      ['48 hours', '48 jam', 'Perpanjang retensi']
    ],
    tip: {
      en: 'Check routing and replay independently.',
      id: 'Cek routing dan replay secara terpisah.'
    }
  },
  {
    id: 'saa-d3-29',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html',
    q: {
      en: 'An ad-tech company receives continuous JSON clickstream events and wants to deliver them into an Amazon S3 data lake in buffered batches, automatically converting the incoming JSON records into compressed Apache Parquet format with zero shard management or custom consumer servers. Which AWS service achieves this with the LEAST operational overhead?',
      id: 'Sebuah perusahaan ad-tech menerima event clickstream JSON berkelanjutan dan ingin mengirimnya ke data lake Amazon S3 secara batch dengan buffer, sekaligus otomatis mengonversi JSON masuk menjadi format Apache Parquet terkompresi tanpa mengelola shard atau server konsumer kustom. Layanan AWS mana yang mencapainya dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Amazon Data Firehose with record format conversion', id: 'Amazon Data Firehose dengan konversi format record' },
      { en: 'Amazon MSK with a Kafka consumer on ECS', id: 'Amazon MSK dengan konsumen Kafka di ECS' },
      { en: 'Amazon SQS with conversion workers on EC2', id: 'Amazon SQS dengan worker konversi di EC2' },
      { en: 'Kinesis Data Streams with a custom conversion consumer', id: 'Kinesis Data Streams dengan konsumen konversi kustom' }
    ],
    answer: 0,
    why: {
      en: 'Firehose buffers records, uses a Glue schema to convert JSON to Parquet, and delivers files to S3.',
      id: 'Firehose menampung record, memakai skema Glue untuk mengubah JSON ke Parquet, lalu mengirim file ke S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'The team would operate conversion code on ECS.', id: 'Tim perlu menjalankan kode konversi di ECS.' },
      { en: 'EC2 workers require patching and scaling.', id: 'Worker EC2 butuh patch dan scaling.' },
      { en: 'A custom consumer needs maintenance.', id: 'Konsumen kustom butuh perawatan.' }
    ],
    keywords: [
      ['JSON', 'JSON', 'Format asal'],
      ['Parquet', 'Parquet', 'Konversi bawaan']
    ],
    tip: {
      en: 'Buffered delivery with built-in conversion favors Firehose.',
      id: 'Pengiriman dengan buffer dan konversi bawaan cocok untuk Firehose.'
    }
  },
  {
    id: 'saa-d3-30',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-parquet-home.html',
    q: {
      en: 'Data analysts run ad-hoc SQL queries using Amazon Athena over 20 TB of raw, uncompressed daily CSV files stored in Amazon S3. Queries currently take several minutes and scan the entire dataset even when filtering on a single month and three columns. Which transformation architecture will make Athena queries dramatically faster and cheaper with the LEAST operational overhead?',
      id: 'Analis data menjalankan query SQL ad-hoc memakai Amazon Athena pada 20 TB file CSV harian mentah tak terkompresi di Amazon S3. Query saat ini memakan beberapa menit dan memindai seluruh dataset walau hanya memfilter satu bulan dan tiga kolom. Arsitektur transformasi mana yang membuat query Athena jauh lebih cepat dan murah dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Use Glue to combine files into unpartitioned JSON.', id: 'Gunakan Glue untuk menggabungkan file menjadi JSON tanpa partisi.' },
      { en: 'Use Glue to write compressed CSV partitioned by client ID.', id: 'Gunakan Glue untuk menulis CSV terkompresi berpartisi ID klien.' },
      { en: 'Use Glue to write compressed Parquet partitioned by month.', id: 'Gunakan Glue untuk menulis Parquet terkompresi berpartisi bulan.' },
      { en: 'Use Glue to write uncompressed CSV partitioned by month.', id: 'Gunakan Glue untuk menulis CSV tanpa kompresi berpartisi bulan.' }
    ],
    answer: 2,
    why: {
      en: 'Glue writes columnar Parquet. Filter on the month partition and select only needed columns to reduce bytes scanned.',
      id: 'Glue menulis Parquet kolumnar. Filter partisi bulan dan pilih kolom yang dibutuhkan untuk mengurangi byte terpindai.'
    },
    wrong: [
      { en: 'JSON still requires scanning unrelated records.', id: 'JSON masih perlu memindai record lain.' },
      { en: 'The filter cannot prune client partitions.', id: 'Filter tidak bisa melewati partisi klien.' },
      { en: '', id: '' },
      { en: 'Monthly pruning helps but CSV still reads whole rows.', id: 'Partisi bulan membantu tapi CSV tetap membaca baris utuh.' }
    ],
    keywords: [
      ['single month', 'satu bulan', 'Partisi waktu'],
      ['three columns', 'tiga kolom', 'Format kolumnar']
    ],
    tip: {
      en: 'Match partitions to filters and format to projection.',
      id: 'Sesuaikan partisi dengan filter dan format dengan kolom yang dibaca.'
    }
  },
  {
    id: 'saa-d3-31',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html',
    q: {
      en: 'An enterprise builds a central Amazon S3 data lake queried via Amazon Athena, Amazon Redshift Spectrum, and Amazon EMR across multiple departments. Compliance requires centralized, fine-grained table, column, and row-level access control (for example, hiding salary columns from marketing analysts) without duplicating S3 buckets per team. Which AWS service provides this?',
      id: 'Sebuah perusahaan membangun data lake Amazon S3 terpusat yang di-query lewat Amazon Athena, Amazon Redshift Spectrum, dan Amazon EMR lintas departemen. Kepatuhan mewajibkan kontrol akses terpusat yang halus hingga level tabel, kolom, dan baris (misalnya menyembunyikan kolom gaji dari analis marketing) tanpa menduplikasi bucket S3 per tim. Layanan AWS mana yang menyediakan ini?'
    },
    options: [
      { en: 'S3 Access Points alone', id: 'S3 Access Points saja' },
      { en: 'AWS Lake Formation', id: 'AWS Lake Formation' },
      { en: 'AWS IAM Permissions Boundaries', id: 'AWS IAM Permissions Boundaries' },
      { en: 'Amazon S3 Bucket Policies', id: 'Amazon S3 Bucket Policies' }
    ],
    answer: 1,
    why: {
      en: 'AWS Lake Formation provides centralized data lake governance on top of S3 and the Glue Data Catalog, enforcing fine-grained table-, column-, row-, and cell-level permissions consistently across Athena, Redshift Spectrum, EMR, and Glue.',
      id: 'AWS Lake Formation menyediakan tata kelola data lake terpusat di atas S3 dan Glue Data Catalog, menegakkan izin halus hingga level tabel, kolom, baris, dan sel secara konsisten di Athena, Redshift Spectrum, EMR, dan Glue.'
    },
    wrong: [
      { en: 'S3 Access Points control access at the bucket/prefix level, not SQL column- and row-level permissions inside Parquet files.', id: 'S3 Access Points hanya mengatur akses di level bucket/prefix, bukan izin kolom dan baris di dalam tabel.' },
      { en: '', id: '' },
      { en: 'IAM Permissions Boundaries cap IAM actions, not table/column/row data lake filtering.', id: 'IAM Permissions Boundaries membatasi aksi IAM, bukan menyaring kolom/baris di data lake.' },
      { en: 'S3 bucket policies work at the object/prefix level and cannot hide individual columns or rows inside an object.', id: 'S3 bucket policy hanya bekerja di level objek/prefix dan tidak bisa menyembunyikan kolom atau baris tertentu.' }
    ],
    keywords: [
      ['central Amazon S3 data lake', 'data lake Amazon S3 terpusat', 'Pilih AWS Lake Formation'],
      ['fine-grained table, column, and row-level access control', 'kontrol akses terpusat yang halus hingga level tabel, kolom, dan baris', 'AWS Lake Formation']
    ],
    tip: {
      en: 'Centralized table / column / row-level security for an S3 data lake → AWS Lake Formation.',
      id: 'Keamanan terpusat level tabel / kolom / baris untuk data lake S3 → AWS Lake Formation.'
    }
  },
  {
    id: 'saa-d3-32',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/quick/latest/userguide/spice.html',
    q: {
      en: 'Executives need managed BI dashboards for curated sales data in Redshift. Daily refreshes are sufficient. Interactive filters should run against an imported in-memory dataset instead of repeating queries on the warehouse. Which solution meets these requirements?',
      id: 'Pimpinan butuh dasbor BI terkelola untuk data penjualan terkurasi di Redshift. Pembaruan harian cukup. Filter interaktif harus memakai dataset impor di memori agar query ke warehouse tidak berulang. Solusi mana yang sesuai?'
    },
    options: [
      { en: 'Amazon Quick with SPICE imports', id: 'Amazon Quick dengan impor SPICE' },
      { en: 'Redshift materialized views alone', id: 'Materialized view Redshift saja' },
      { en: 'Amazon Quick with direct queries', id: 'Amazon Quick dengan query langsung' },
      { en: 'Self-managed BI servers on EC2', id: 'Server BI kelolaan sendiri di EC2' }
    ],
    answer: 0,
    why: {
      en: 'SPICE keeps imported data in memory for interactive analysis. Schedule imports to match the daily freshness requirement.',
      id: 'SPICE menyimpan data impor di memori untuk analisis interaktif. Jadwalkan impor sesuai kebutuhan harian.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A view alone supplies no dashboard.', id: 'View saja tidak menyediakan dasbor.' },
      { en: 'Direct queries still reach Redshift.', id: 'Query langsung tetap menuju Redshift.' },
      { en: 'The team would manage servers.', id: 'Tim perlu mengelola server.' }
    ],
    keywords: [
      ['imported', 'impor', 'SPICE'],
      ['Daily', 'harian', 'Jadwal pembaruan']
    ],
    tip: {
      en: 'Check whether filters hit the warehouse or an import.',
      id: 'Cek apakah filter membaca warehouse atau data impor.'
    }
  },
  {
    id: 'saa-d3-33',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/datasync/latest/userguide/configure-metadata.html',
    q: {
      en: 'A genomics research center needs to migrate 80 TB of existing files from an on-premises NFS server to Amazon EFS over an existing 10 Gbps AWS Direct Connect link, and then keep new daily datasets synchronized automatically with built-in integrity verification and bandwidth throttling. Which AWS transfer service is BEST suited?',
      id: 'Sebuah pusat riset genomik perlu memigrasikan 80 TB file dari server NFS on-premises ke Amazon EFS melalui koneksi AWS Direct Connect 10 Gbps yang sudah ada, lalu menjaga sinkronisasi otomatis dataset harian baru lengkap dengan verifikasi integritas bawaan dan pembatasan bandwidth. Layanan transfer AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon S3 File Gateway', id: 'Amazon S3 File Gateway' },
      { en: 'AWS Storage Gateway Volume Gateway', id: 'AWS Storage Gateway Volume Gateway' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' },
      { en: 'AWS DataSync', id: 'AWS DataSync' }
    ],
    answer: 3,
    why: {
      en: 'Run a DataSync agent near the NFS server. After the initial transfer, schedule changed-file transfers to EFS with verification and a bandwidth limit.',
      id: 'Jalankan agen DataSync dekat server NFS. Setelah transfer awal, jadwalkan transfer file yang berubah ke EFS dengan verifikasi dan batas bandwidth.'
    },
    wrong: [
      { en: 'This presents S3 objects as files.', id: 'Ini menyajikan objek S3 sebagai file.' },
      { en: 'Volume Gateway exposes block storage.', id: 'Volume Gateway menyediakan storage blok.' },
      { en: 'Transfer Family handles partner protocol endpoints rather than scheduled NFS synchronization.', id: 'Transfer Family menyediakan endpoint protokol mitra, bukan sinkronisasi NFS terjadwal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['NFS', 'NFS', 'Agen DataSync'],
      ['daily', 'harian', 'Sinkronisasi perubahan']
    ],
    tip: {
      en: 'A recurring online file copy points to DataSync.',
      id: 'Penyalinan file daring berulang mengarah ke DataSync.'
    }
  },

  // ===================== DOMAIN 4: Design Cost-Optimized Architectures (28 questions) =====================
  {
    id: 'saa-d4-01',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html',
    q: {
      en: 'A media platform stores 150 TB of user-uploaded 8 MB documents in Amazon S3. Some documents become viral overnight and are accessed millions of times, while others go untouched for months and then suddenly become active again. The company wants the MOST cost-effective S3 storage class with zero retrieval fees and no operational effort to predict access patterns. Which storage class should they choose?',
      id: 'Sebuah platform media menyimpan 150 TB dokumen 8 MB unggahan pengguna di Amazon S3. Sebagian dokumen mendadak viral dan diakses jutaan kali, sementara lainnya tidak disentuh berbulan-bulan lalu tiba-tiba aktif lagi. Perusahaan menginginkan kelas penyimpanan S3 yang PALING hemat biaya tanpa biaya retrieval dan tanpa repot memprediksi pola akses. Kelas penyimpanan mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon S3 Standard-IA', id: 'Amazon S3 Standard-IA' },
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Glacier Flexible Retrieval', id: 'Amazon S3 Glacier Flexible Retrieval' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' }
    ],
    answer: 1,
    why: {
      en: 'S3 Intelligent-Tiering automatically monitors object access patterns and moves objects seamlessly between Frequent, Infrequent, and Archive Instant Access tiers for a small monthly monitoring fee, with ZERO retrieval charges—ideal for unknown or changing access patterns.',
      id: 'S3 Intelligent-Tiering memantau pola akses secara otomatis dan memindahkan objek antar tier Frequent, Infrequent, hingga Archive Instant Access dengan biaya monitoring bulanan kecil dan NOL biaya retrieval—paling ideal untuk pola akses tak terduga.'
    },
    wrong: [
      { en: 'S3 Standard-IA charges per-GB retrieval fees and has a 30-day minimum storage duration, which becomes expensive when documents suddenly go viral.', id: 'S3 Standard-IA mengenakan biaya retrieval per GB dan durasi minimum 30 hari, sehingga mahal saat dokumen mendadak sering diakses.' },
      { en: '', id: '' },
      { en: 'Flexible Retrieval requires a restore. Free bulk retrieval still takes time.', id: 'Flexible Retrieval perlu pemulihan. Pengambilan bulk gratis tetap butuh waktu.' },
      { en: 'Keeping all 150 TB in S3 Standard wastes money on cold objects that sit untouched for months.', id: 'Menyimpan seluruh 150 TB di S3 Standard memboroskan biaya untuk objek yang menganggur berbulan-bulan.' }
    ],
    keywords: [
      ['8 MB', '8 MB', 'Cukup besar untuk tiering'],
      ['untouched for months', 'tidak disentuh berbulan-bulan', 'Pola berubah']
    ],
    tip: {
      en: 'Unknown or changing S3 access patterns + zero retrieval fees → Amazon S3 Intelligent-Tiering.',
      id: 'Pola akses S3 tak diketahui/berubah-ubah + tanpa biaya retrieval → Amazon S3 Intelligent-Tiering.'
    }
  },
  {
    id: 'saa-d4-02',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html',
    q: {
      en: 'A photo-sharing application stores original high-resolution master photos in Amazon S3 Standard and generates 2 MB secondary preview thumbnails that must load in milliseconds and are rarely accessed after 30 days. If a thumbnail is ever lost due to an Availability Zone outage, it can be easily regenerated from the original master photo. Which S3 storage class is the MOST cost-effective for these thumbnails?',
      id: 'Sebuah aplikasi berbagi foto menyimpan foto master resolusi tinggi asli di Amazon S3 Standard dan membuat thumbnail pratinjau sekunder 2 MB yang harus dimuat dalam milidetik dan jarang diakses setelah 30 hari. Jika thumbnail hilang akibat gangguan satu Availability Zone, thumbnail dapat dengan mudah dibuat ulang dari foto master aslinya. Kelas penyimpanan S3 mana yang PALING hemat biaya untuk thumbnail ini?'
    },
    options: [
      { en: 'Amazon S3 One Zone-IA', id: 'Amazon S3 One Zone-IA' },
      { en: 'Amazon S3 Standard-IA', id: 'Amazon S3 Standard-IA' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' },
      { en: 'Amazon S3 Glacier Deep Archive', id: 'Amazon S3 Glacier Deep Archive' }
    ],
    answer: 0,
    why: {
      en: 'One Zone-IA trades multi-zone resilience for lower storage cost while retaining millisecond access. Keep the masters in resilient storage.',
      id: 'One Zone-IA menghemat biaya dengan menyimpan di satu zona dan tetap menyediakan akses milidetik. Simpan master di storage lintas zona.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Standard-IA adds multi-zone protection for a replaceable copy.', id: 'Standard-IA menambah proteksi lintas zona untuk salinan yang bisa dibuat lagi.' },
      { en: 'Standard suits frequent reads.', id: 'Standard cocok untuk bacaan rutin.' },
      { en: 'Deep Archive needs a restore.', id: 'Deep Archive perlu restore.' }
    ],
    keywords: [
      ['regenerated', 'dibuat ulang', 'Bisa dibuat kembali'],
      ['milliseconds', 'milidetik', 'Tanpa restore']
    ],
    tip: {
      en: 'Infrequently accessed + easily recreatable secondary data (thumbnails) → Amazon S3 One Zone-IA.',
      id: 'Jarang diakses + data sekunder mudah dibuat ulang (thumbnail) → Amazon S3 One Zone-IA.'
    }
  },
  {
    id: 'saa-d4-03',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html',
    q: {
      en: 'A hospital archives medical imaging scans in Amazon S3 for 5 years. Scans older than 90 days are accessed only once per quarter on average, but whenever a doctor requests an archived scan, it MUST load immediately in milliseconds. Which S3 storage class meets both the latency and cost-optimization goals?',
      id: 'Sebuah rumah sakit mengarsipkan hasil pemindaian medis di Amazon S3 selama 5 tahun. Pemindaian yang berumur lebih dari 90 hari rata-rata hanya diakses sekali per kuartal, tetapi setiap kali dokter meminta arsip pemindaian tersebut, file WAJIB langsung terbuka dalam milidetik. Kelas penyimpanan S3 mana yang memenuhi syarat latensi sekaligus hemat biaya?'
    },
    options: [
      { en: 'Amazon S3 Glacier Deep Archive', id: 'Amazon S3 Glacier Deep Archive' },
      { en: 'Amazon S3 Glacier Flexible Retrieval', id: 'Amazon S3 Glacier Flexible Retrieval' },
      { en: 'Amazon S3 Glacier Instant Retrieval', id: 'Amazon S3 Glacier Instant Retrieval' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' }
    ],
    answer: 2,
    why: {
      en: 'Amazon S3 Glacier Instant Retrieval delivers the lowest-cost archive storage for long-lived data accessed roughly once a quarter (90-day minimum) while still serving objects instantaneously in milliseconds.',
      id: 'Amazon S3 Glacier Instant Retrieval memberi biaya arsip sangat rendah untuk data jangka panjang yang diakses sekitar sekali per kuartal (minimum 90 hari) sambil tetap menyajikan objek instan dalam milidetik.'
    },
    wrong: [
      { en: 'Glacier Deep Archive requires 12–48 hours to restore objects, failing the millisecond requirement.', id: 'Glacier Deep Archive butuh 12–48 jam untuk restore, gagal memenuhi syarat milidetik.' },
      { en: 'Glacier Flexible Retrieval takes minutes to hours to restore objects asynchronously, failing millisecond retrieval.', id: 'Glacier Flexible Retrieval butuh menit hingga jam untuk restore, bukan milidetik.' },
      { en: '', id: '' },
      { en: 'S3 Standard is significantly more expensive than Glacier Instant Retrieval for data accessed once per quarter.', id: 'S3 Standard jauh lebih mahal dibanding Glacier Instant Retrieval untuk data yang hanya dibuka sekali per kuartal.' }
    ],
    keywords: [
      ['accessed only once per quarter', 'hanya diakses sekali per kuartal', 'Glacier Instant Retrieval'],
      ['MUST load immediately in milliseconds', 'WAJIB langsung terbuka dalam milidetik', 'Amazon S3 Glacier Instant Retrieval']
    ],
    tip: {
      en: 'Archive accessed once per quarter + MUST retrieve in milliseconds → Amazon S3 Glacier Instant Retrieval.',
      id: 'Arsip diakses 1x/kuartal + WAJIB retrieval milidetik → Amazon S3 Glacier Instant Retrieval.'
    }
  },
  {
    id: 'saa-d4-04',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html',
    q: {
      en: 'An audit team keeps large S3 logs online for 30 days, then archives them in S3 Glacier Deep Archive. Failed multipart uploads leave billable parts. Which lifecycle actions archive completed logs and clean up abandoned parts automatically without deleting completed logs?',
      id: 'Tim audit menyimpan log S3 besar secara online selama 30 hari lalu mengarsipkannya di S3 Glacier Deep Archive. Unggahan multipart gagal menyisakan bagian yang ditagih. Aksi lifecycle mana yang mengarsipkan log lengkap dan otomatis membersihkan bagian terbengkalai tanpa menghapus log lengkap?'
    },
    options: [
      { en: 'Transition and current version expiration', id: 'Transisi dan kedaluwarsa versi saat ini' },
      { en: 'Noncurrent version transition and expiration', id: 'Transisi dan kedaluwarsa versi lama' },
      { en: 'Expiration and incomplete multipart upload abort', id: 'Kedaluwarsa dan pembatalan unggahan multipart yang belum selesai' },
      { en: 'Transition and incomplete multipart upload abort', id: 'Transisi dan pembatalan unggahan multipart yang belum selesai' }
    ],
    answer: 3,
    why: {
      en: 'Transition moves finished objects after 30 days. AbortIncompleteMultipartUpload cleans up old parts independently of object expiration.',
      id: 'Transisi memindahkan objek lengkap setelah 30 hari. AbortIncompleteMultipartUpload membersihkan bagian lama secara terpisah dari kedaluwarsa objek.'
    },
    wrong: [
      { en: 'Expiration targets completed objects.', id: 'Kedaluwarsa menargetkan objek lengkap.' },
      { en: 'Incomplete uploads are not noncurrent versions.', id: 'Unggahan belum lengkap bukan versi lama.' },
      { en: 'Expiration removes completed logs instead of archiving them.', id: 'Kedaluwarsa menghapus log lengkap alih-alih mengarsipkannya.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['archives', 'mengarsipkan', 'Transition'],
      ['abandoned parts', 'bagian terbengkalai', 'Abort']
    ],
    tip: {
      en: 'Distinguish incomplete uploads from expired objects.',
      id: 'Bedakan unggahan belum selesai dan objek kedaluwarsa.'
    }
  },
  {
    id: 'saa-d4-05',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/RequesterPaysBuckets.html',
    q: {
      en: 'A climate institute shares a 200 TB open satellite imagery dataset stored in Amazon S3 with external researchers worldwide who have their own AWS accounts. Data transfer outbound costs from researchers downloading terabytes of imagery have exceeded the institute budget. How can the institute keep hosting the dataset while shifting download request and data transfer costs to the researchers?',
      id: 'Sebuah lembaga iklim membagikan dataset citra satelit terbuka 200 TB di Amazon S3 kepada peneliti eksternal di seluruh dunia yang punya akun AWS sendiri. Biaya data transfer keluar dari peneliti yang mengunduh terabyte citra melebihi anggaran lembaga. Bagaimana cara tetap menghosting dataset sambil mengalihkan biaya request unduhan dan data transfer ke para peneliti?'
    },
    options: [
      { en: 'Grant cross-account read access.', id: 'Beri akses baca lintas akun.' },
      { en: 'Issue presigned download URLs.', id: 'Terbitkan URL unduh bertanda tangan.' },
      { en: 'Enable S3 Transfer Acceleration.', id: 'Aktifkan S3 Transfer Acceleration.' },
      { en: 'Enable Requester Pays on the bucket.', id: 'Aktifkan Requester Pays di bucket.' }
    ],
    answer: 3,
    why: {
      en: 'Authenticated downloaders acknowledge request and transfer charges. The institute still pays for storage.',
      id: 'Pengunduh terautentikasi menyetujui biaya permintaan dan transfer. Lembaga tetap membayar storage.'
    },
    wrong: [
      { en: 'Permissions alone leave billing unchanged.', id: 'Izin saja tidak mengubah tagihan.' },
      { en: 'A signature grants temporary access.', id: 'Tanda tangan memberi akses sementara.' },
      { en: 'Acceleration changes the transfer path.', id: 'Akselerasi mengubah jalur transfer.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['own AWS accounts', 'akun AWS sendiri', 'Peminta terautentikasi'],
      ['shifting', 'mengalihkan', 'Requester Pays']
    ],
    tip: {
      en: 'Separate permission to read from who pays for the read.',
      id: 'Bedakan izin baca dan siapa yang membayar.'
    }
  },
  {
    id: 'saa-d4-06',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html',
    q: {
      en: 'A company has 60 TB of project files on Regional EFS Standard. Most files sit idle for months. A few are edited frequently again after an initial read. Which policy moves cold files to IA after 30 days and returns them to Standard as soon as they are accessed?',
      id: 'Perusahaan punya 60 TB file proyek di EFS Regional Standard. Sebagian besar jarang dipakai berbulan-bulan. Beberapa sering diedit lagi setelah dibaca pertama kali. Policy mana yang memindahkan file dingin ke IA setelah 30 hari dan mengembalikannya ke Standard saat diakses?'
    },
    options: [
      { en: 'IA after 30 days and Standard on first access', id: 'IA setelah 30 hari dan Standard saat akses pertama' },
      { en: 'IA after 30 days with no transition back', id: 'IA setelah 30 hari tanpa transisi kembali' },
      { en: 'IA after 60 days and Standard on first access', id: 'IA setelah 60 hari dan Standard saat akses pertama' },
      { en: 'IA after 14 days with no transition back', id: 'IA setelah 14 hari tanpa transisi kembali' }
    ],
    answer: 0,
    why: {
      en: 'EFS lifecycle policies independently control the inactivity threshold and the return to Standard on first access.',
      id: 'Policy lifecycle EFS mengatur terpisah batas waktu tidak aktif dan kembalinya file ke Standard saat akses pertama.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'The file stays in IA after access.', id: 'File tetap di IA setelah diakses.' },
      { en: 'The transition happens a month late.', id: 'Transisi terlambat sebulan.' },
      { en: 'Files move too soon and stay in IA.', id: 'File terlalu cepat pindah dan tetap di IA.' }
    ],
    keywords: [
      ['30 days', '30 hari', 'Batas tidak aktif'],
      ['as soon as', 'saat diakses', 'First access']
    ],
    tip: {
      en: 'Check both lifecycle directions.',
      id: 'Cek kedua arah lifecycle.'
    }
  },
  {
    id: 'saa-d4-07',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html',
    q: {
      en: 'A FinOps team needs an automated S3 export of hourly billing line items for SQL analysis in Athena. It also needs email alerts when forecasted monthly costs exceed a departmental threshold. Which combination meets both requirements?',
      id: 'Tim FinOps perlu ekspor otomatis rincian tagihan per jam ke S3 untuk analisis SQL di Athena. Tim juga butuh email saat prediksi biaya bulanan melebihi batas departemen. Kombinasi mana yang sesuai?'
    },
    options: [
      { en: 'AWS Cost Explorer and AWS Budgets', id: 'AWS Cost Explorer and AWS Budgets' },
      { en: 'AWS Cost and Usage Report and AWS Budgets', id: 'AWS Cost and Usage Report and AWS Budgets' },
      { en: 'AWS Cost and Usage Report and Cost Anomaly Detection', id: 'AWS Cost and Usage Report and Cost Anomaly Detection' },
      { en: 'AWS Cost Explorer and Cost Anomaly Detection', id: 'AWS Cost Explorer and Cost Anomaly Detection' }
    ],
    answer: 1,
    why: {
      en: 'CUR delivers detailed line items to S3. Configure a forecast threshold in Budgets for departmental email alerts.',
      id: 'CUR mengirim rincian tagihan ke S3. Atur ambang prediksi di Budgets untuk email departemen.'
    },
    wrong: [
      { en: 'Cost Explorer is for interactive analysis.', id: 'Cost Explorer untuk analisis interaktif.' },
      { en: '', id: '' },
      { en: 'An anomaly differs from a forecast crossing a set limit.', id: 'Anomali berbeda dari prediksi melewati ambang tetap.' },
      { en: 'This lacks both the line-item export and budget threshold.', id: 'Kombinasi ini tidak menyediakan ekspor per item dan ambang anggaran.' }
    ],
    keywords: [
      ['line items', 'rincian tagihan', 'CUR'],
      ['forecasted', 'prediksi', 'Budgets']
    ],
    tip: {
      en: 'Match the export and the alert separately.',
      id: 'Cocokkan ekspor dan peringatan secara terpisah.'
    }
  },
  {
    id: 'saa-d4-08',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html',
    q: {
      en: 'An animation studio renders thousands of independent 3D video frames overnight on Amazon EC2. Each rendering job checkpoints its progress every 60 seconds to Amazon S3 and can safely resume on another server after an interruption. Which EC2 purchasing option delivers the LOWEST compute cost?',
      id: 'Sebuah studio animasi merender ribuan frame video 3D independen di malam hari pada Amazon EC2. Setiap job rendering menyimpan checkpoint ke Amazon S3 tiap 60 detik dan aman dilanjutkan di server lain setelah interupsi. Opsi pembelian EC2 mana yang memberikan biaya compute PALING rendah?'
    },
    options: [
      { en: 'On-Demand Instances', id: 'On-Demand Instances' },
      { en: 'EC2 Dedicated Hosts', id: 'EC2 Dedicated Hosts' },
      { en: 'EC2 Spot Instances', id: 'EC2 Spot Instances' },
      { en: '3-Year All Upfront Standard Reserved Instances', id: 'Standard Reserved Instances 3 Tahun All Upfront' }
    ],
    answer: 2,
    why: {
      en: 'Spot uses spare EC2 capacity at variable discounts. Checkpoints let the studio retry interrupted frames.',
      id: 'Spot memakai kapasitas EC2 tersisa dengan diskon bervariasi. Checkpoint memungkinkan studio melanjutkan frame yang terputus.'
    },
    wrong: [
      { en: 'On-Demand pays full undiscounted rates.', id: 'On-Demand membayar tarif penuh tanpa diskon.' },
      { en: 'Dedicated Hosts are expensive physical servers meant for BYOL licensing or compliance isolation.', id: 'Dedicated Hosts adalah server fisik mahal untuk lisensi BYOL atau isolasi kepatuhan.' },
      { en: '', id: '' },
      { en: 'A term commitment risks paying for unused daytime capacity.', id: 'Komitmen berjangka berisiko membayar kapasitas siang yang tidak dipakai.' }
    ],
    keywords: [
      ['checkpoints', 'checkpoint', 'Simpan progres'],
      ['resume', 'dilanjutkan', 'Tahan interupsi']
    ],
    tip: {
      en: 'Retryable work can use spare capacity.',
      id: 'Tugas yang bisa diulang cocok dengan kapasitas sisa.'
    }
  },
  {
    id: 'saa-d4-09',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html',
    q: {
      en: 'A SaaS company currently runs a steady 24/7 baseline of 60 m6i.xlarge EC2 instances in us-east-1, but plans to modernize those services onto AWS Fargate and AWS Lambda across multiple AWS Regions over the next 18 months. Which purchasing option provides significant savings while automatically following their shift from EC2 to Fargate and Lambda?',
      id: 'Sebuah perusahaan SaaS saat ini menjalankan baseline stabil 24/7 sebanyak 60 instance EC2 m6i.xlarge di us-east-1, tetapi berencana memodernisasi layanan tersebut ke AWS Fargate dan AWS Lambda di beberapa AWS Region selama 18 bulan ke depan. Opsi pembelian mana yang memberi penghematan besar sambil otomatis mengikuti peralihan dari EC2 ke Fargate dan Lambda?'
    },
    options: [
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' },
      { en: 'EC2 Instance Savings Plans', id: 'EC2 Instance Savings Plans' },
      { en: 'Standard Reserved Instances for m6i.xlarge in us-east-1', id: 'Standard Reserved Instances untuk m6i.xlarge di us-east-1' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' }
    ],
    answer: 0,
    why: {
      en: 'Compute Savings Plans cover eligible EC2, Fargate and Lambda usage across Regions against an hourly spending commitment.',
      id: 'Compute Savings Plans mencakup pemakaian EC2, Fargate dan Lambda yang memenuhi syarat lintas Region dengan komitmen biaya per jam.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EC2 Instance Savings Plans lock you into one EC2 instance family in one Region and do NOT apply to Fargate or Lambda.', id: 'EC2 Instance Savings Plans mengikat ke satu famili EC2 di satu Region dan TIDAK berlaku untuk Fargate atau Lambda.' },
      { en: 'Standard RIs lock you into m6i in us-east-1 and cannot apply to Fargate or Lambda.', id: 'Standard RI mengikat ke famili m6i di us-east-1 dan tidak berlaku untuk Fargate atau Lambda.' },
      { en: 'On-Demand Capacity Reservations guarantee AZ capacity at full On-Demand rates and provide zero discount.', id: 'On-Demand Capacity Reservations hanya menjamin kapasitas AZ dengan tarif On-Demand penuh tanpa diskon.' }
    ],
    keywords: [
      ['Fargate', 'Fargate', 'Lintas compute'],
      ['multiple AWS Regions', 'beberapa AWS Region', 'Butuh fleksibilitas']
    ],
    tip: {
      en: 'Choose a commitment that follows the migration.',
      id: 'Pilih komitmen yang mengikuti migrasi.'
    }
  },
  {
    id: 'saa-d4-10',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html',
    q: {
      en: 'An ERP fleet will stay within one EC2 instance family and Region for three years, but sizes and operating systems may change. The team wants to commit to hourly spending in that family and Region for a higher potential discount than a Compute Savings Plan. Which option fits?',
      id: 'Armada ERP tetap memakai satu famili instance EC2 dan satu Region selama tiga tahun, tapi ukuran dan sistem operasi bisa berubah. Tim ingin berkomitmen pada pengeluaran per jam di famili dan Region itu untuk potensi diskon lebih besar dari Compute Savings Plan. Opsi mana yang sesuai?'
    },
    options: [
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' },
      { en: 'Regional Standard Reserved Instances', id: 'Regional Standard Reserved Instances' },
      { en: 'EC2 Instance Savings Plans', id: 'EC2 Instance Savings Plans' },
      { en: 'Convertible Reserved Instances', id: 'Convertible Reserved Instances' }
    ],
    answer: 2,
    why: {
      en: 'EC2 Instance Savings Plans fix the family and Region while allowing size, operating system and tenancy changes.',
      id: 'EC2 Instance Savings Plans mengikat famili dan Region tapi ukuran, sistem operasi dan tenancy boleh berubah.'
    },
    wrong: [
      { en: 'Compute plans also span families and Regions.', id: 'Compute mencakup banyak famili dan Region.' },
      { en: 'Standard reservations are a separate purchasing model.', id: 'Reservasi Standard memakai model pembelian lain.' },
      { en: '', id: '' },
      { en: 'Convertible reservations use exchanges rather than a Savings Plan.', id: 'Reservasi Convertible memakai pertukaran, bukan Savings Plan.' }
    ],
    keywords: [
      ['one EC2 instance family', 'satu famili instance EC2', 'EC2 Instance Savings Plans'],
      ['operating systems', 'sistem operasi', 'Tetap fleksibel']
    ],
    tip: {
      en: 'Identify what stays fixed throughout the commitment.',
      id: 'Cek apa yang tetap selama komitmen.'
    }
  },
  {
    id: 'saa-d4-11',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html',
    q: {
      en: 'A corporation must run legacy enterprise database software on Amazon EC2 using its existing Bring Your Own License (BYOL) contract, which is strictly licensed per physical CPU socket and core and requires visibility into underlying host sockets/cores plus tracking license limits automatically. Which EC2 tenancy and governance service should be used?',
      id: 'Sebuah korporasi harus menjalankan software database enterprise legacy di Amazon EC2 memakai kontrak Bring Your Own License (BYOL) yang lisensinya dihitung ketat per socket dan core CPU fisik, serta butuh visibilitas ke socket/core host fisik dan pelacakan batas lisensi otomatis. Tenancy EC2 dan layanan tata kelola mana yang harus dipakai?'
    },
    options: [
      { en: 'Dedicated Instances with AWS License Manager', id: 'Dedicated Instances with AWS License Manager' },
      { en: 'Dedicated Hosts with AWS License Manager', id: 'Dedicated Hosts with AWS License Manager' },
      { en: 'Dedicated Hosts with AWS Compute Optimizer', id: 'Dedicated Hosts with AWS Compute Optimizer' },
      { en: 'Shared tenancy with AWS License Manager', id: 'Shared tenancy with AWS License Manager' }
    ],
    answer: 1,
    why: {
      en: 'Dedicated Hosts expose sockets and cores. Associate license rules in License Manager to track usage against the contract.',
      id: 'Dedicated Hosts menampilkan socket dan core. Hubungkan aturan lisensi di License Manager untuk melacak pemakaian sesuai kontrak.'
    },
    wrong: [
      { en: 'Dedicated Instances lack host-level visibility.', id: 'Dedicated Instances tidak menampilkan detail host.' },
      { en: '', id: '' },
      { en: 'Compute Optimizer recommends capacity sizes.', id: 'Compute Optimizer merekomendasikan ukuran kapasitas.' },
      { en: 'Shared tenancy does not allocate a physical host to the customer.', id: 'Tenancy bersama tidak mengalokasikan host fisik khusus pelanggan.' }
    ],
    keywords: [
      ['physical CPU socket', 'socket dan core CPU fisik', 'Dedicated Hosts'],
      ['license limits', 'batas lisensi', 'License Manager']
    ],
    tip: {
      en: 'Check physical visibility before license tracking.',
      id: 'Cek visibilitas fisik sebelum pelacakan lisensi.'
    }
  },
  {
    id: 'saa-d4-12',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html',
    q: {
      en: 'A retail company expects a critical 10-day Black Friday event in a specific Availability Zone (us-east-1a) and wants to guarantee that 30 c7g.4xlarge EC2 instances will definitely be available in that AZ when the event starts, without committing to a 1-year or 3-year contract. Which EC2 capacity option should they reserve?',
      id: 'Sebuah perusahaan ritel menghadapi acara Black Friday kritis selama 10 hari di Availability Zone tertentu (us-east-1a) dan ingin menjamin 30 instance EC2 c7g.4xlarge pasti tersedia di AZ tersebut saat acara dimulai, tanpa terikat kontrak 1 tahun atau 3 tahun. Opsi kapasitas EC2 mana yang harus dipesan?'
    },
    options: [
      { en: 'Regional Standard Reserved Instances', id: 'Regional Standard Reserved Instances' },
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' },
      { en: 'EC2 Spot Fleet', id: 'EC2 Spot Fleet' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' }
    ],
    answer: 3,
    why: {
      en: 'An active immediate-use reservation holds matching capacity in one AZ. Reserve before the event, budget for unused capacity and cancel afterward.',
      id: 'Reservasi aktif untuk pemakaian langsung menahan kapasitas yang cocok di satu AZ. Pesan sebelum acara, anggarkan kapasitas tak terpakai dan batalkan sesudahnya.'
    },
    wrong: [
      { en: 'Regional Reserved Instances do NOT provide a capacity reservation in a specific AZ and require a 1- or 3-year term.', id: 'Regional Reserved Instances TIDAK menjamin reservasi kapasitas di AZ tertentu dan butuh kontrak 1/3 tahun.' },
      { en: 'Savings Plans provide billing discounts only; they never reserve AZ capacity and require a 1- or 3-year term.', id: 'Savings Plans hanya memberi diskon tagihan, tidak pernah memesan kapasitas AZ, dan mewajibkan kontrak 1/3 tahun.' },
      { en: 'Spot instances offer zero capacity guarantee and can be reclaimed during peak events.', id: 'Spot instances tidak menjamin ketersediaan kapasitas dan justru rawan ditarik saat puncak permintaan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['10-day', '10 hari', 'Jangka pendek'],
      ['specific Availability Zone', 'Availability Zone tertentu', 'Reservasi kapasitas']
    ],
    tip: {
      en: 'A discount alone does not reserve launch capacity.',
      id: 'Diskon saja tidak memesan kapasitas peluncuran.'
    }
  },
  {
    id: 'saa-d4-13',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html',
    q: {
      en: 'A quantitative finance application runs on memory-optimized EC2 instances only during weekday market hours (8 hours/day). Starting the application from scratch takes 25 minutes to load massive financial models into RAM, which is unacceptable each morning. The company wants to stop paying EC2 compute charges overnight and on weekends while resuming with RAM state preserved. Which EC2 feature meets this requirement?',
      id: 'Sebuah aplikasi keuangan kuantitatif berjalan di instance EC2 memory-optimized hanya selama jam bursa hari kerja (8 jam/hari). Menyalakan aplikasi dari nol butuh 25 menit untuk memuat model keuangan besar ke RAM, yang tidak bisa diterima tiap pagi. Perusahaan ingin berhenti membayar biaya compute EC2 di malam hari dan akhir pekan sambil menyala kembali dengan state RAM tetap utuh. Fitur EC2 mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Standard EC2 Stop/Start scheduled with EventBridge.', id: 'Stop/Start EC2 standar terjadwal dengan EventBridge.' },
      { en: 'EC2 hibernation', id: 'Hibernasi EC2' },
      { en: 'Create an EBS-backed AMI each evening.', id: 'Buat AMI berbasis EBS tiap sore.' },
      { en: 'Auto Scaling Predictive Scaling.', id: 'Auto Scaling Predictive Scaling.' }
    ],
    answer: 1,
    why: {
      en: 'On eligible instances, hibernation saves RAM to the encrypted EBS root volume. Storage remains billable while stopped and resume time varies.',
      id: 'Pada instance yang mendukung, hibernasi menyimpan RAM ke volume root EBS terenkripsi. Storage tetap ditagih saat berhenti dan waktu melanjutkan bisa bervariasi.'
    },
    wrong: [
      { en: 'A standard EC2 Stop wipes RAM, forcing the full 25-minute model reload every morning.', id: 'Stop EC2 standar menghapus seluruh isi RAM sehingga memaksa muat ulang 25 menit setiap pagi.' },
      { en: '', id: '' },
      { en: 'An AMI preserves disk contents without live memory.', id: 'AMI menyimpan isi disk tanpa memori aktif.' },
      { en: 'Predictive Scaling launches fresh instances from scratch, which still incur the 25-minute bootstrap delay unless pre-warmed.', id: 'Predictive Scaling meluncurkan instance baru dari awal yang tetap mengalami waktu muat model.' }
    ],
    keywords: [
      ['RAM state', 'state RAM', 'Hibernasi'],
      ['overnight', 'malam hari', 'Hentikan compute']
    ],
    tip: {
      en: 'A normal stop discards memory.',
      id: 'Stop biasa membuang isi memori.'
    }
  },
  {
    id: 'saa-d4-14',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html',
    q: {
      en: 'Fifteen internal ECS services each have a lightly used ALB. Each service has a different hostname but all use HTTPS on the same port. How can the team reduce hourly load balancer charges while retaining separate health checks for each service?',
      id: 'Lima belas layanan ECS internal masing-masing punya ALB dengan trafik ringan. Hostname berbeda tapi semuanya memakai HTTPS di port sama. Bagaimana tim bisa mengurangi biaya load balancer per jam sambil menjaga pemeriksaan kesehatan terpisah per layanan?'
    },
    options: [
      { en: 'Share one ALB with host rules and separate target groups.', id: 'Pakai satu ALB dengan aturan host dan target group terpisah.' },
      { en: 'Share one ALB and one target group across all services.', id: 'Pakai satu ALB dan satu target group untuk semua layanan.' },
      { en: 'Keep separate ALBs and share a wildcard TLS certificate.', id: 'Pertahankan ALB terpisah dan pakai satu sertifikat TLS wildcard.' },
      { en: 'Share one NLB and use a different listener port per service.', id: 'Pakai satu NLB dan port listener berbeda per layanan.' }
    ],
    answer: 0,
    why: {
      en: 'Host-header rules send requests to the correct service target group. Each group keeps its own health checks while the services share one ALB.',
      id: 'Aturan host-header mengarahkan permintaan ke target group yang tepat. Tiap grup menjaga pemeriksaan sendiri sambil berbagi ALB.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'One target group loses independent checks.', id: 'Satu target group menghilangkan pemeriksaan terpisah.' },
      { en: 'Certificates do not consolidate ALB hours.', id: 'Sertifikat tidak mengurangi jumlah jam ALB.' },
      { en: 'Different ports violate the common HTTPS port requirement.', id: 'Port berbeda melanggar syarat port HTTPS yang sama.' }
    ],
    keywords: [
      ['hostname', 'Hostname', 'Aturan host'],
      ['separate health checks', 'pemeriksaan kesehatan terpisah', 'Target group per layanan']
    ],
    tip: {
      en: 'Share the listener while keeping target groups separate.',
      id: 'Berbagi listener sambil memisahkan target group.'
    }
  },
  {
    id: 'saa-d4-15',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html',
    q: {
      en: 'A team tests a PostgreSQL application for a few hours each day. Between runs all clients disconnect, and the team can tolerate a delay on the next connection. Which option automatically eliminates idle database compute charges while keeping storage available?',
      id: 'Tim menguji aplikasi PostgreSQL beberapa jam sehari. Di antara pengujian semua klien terputus dan tim bisa menerima jeda saat koneksi berikutnya. Opsi mana yang otomatis menghilangkan biaya compute database saat menganggur sambil mempertahankan storage?'
    },
    options: [
      { en: 'Provisioned Aurora with replica auto scaling', id: 'Aurora provisioned dengan auto scaling replika' },
      { en: 'Aurora Serverless v2 with a minimum of one ACU', id: 'Aurora Serverless v2 dengan minimum satu ACU' },
      { en: 'RDS PostgreSQL with storage auto scaling', id: 'RDS PostgreSQL dengan auto scaling storage' },
      { en: 'Aurora Serverless v2 with a minimum of zero ACUs', id: 'Aurora Serverless v2 dengan minimum nol ACU' }
    ],
    answer: 3,
    why: {
      en: 'On supported engine versions, a zero minimum permits automatic pause after inactivity. Connections resume compute and storage remains billable.',
      id: 'Pada versi mesin yang mendukung, minimum nol memungkinkan jeda otomatis setelah tidak aktif. Koneksi menyalakan compute kembali dan storage tetap ditagih.'
    },
    wrong: [
      { en: 'The provisioned writer keeps running.', id: 'Writer provisioned terus berjalan.' },
      { en: 'A positive minimum prevents auto-pause.', id: 'Minimum positif mencegah jeda otomatis.' },
      { en: 'Storage growth settings do not pause compute.', id: 'Pengaturan pertumbuhan storage tidak menjeda compute.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['all clients disconnect', 'semua klien terputus', 'Bisa auto-pause'],
      ['delay', 'jeda', 'Siap menunggu resume']
    ],
    tip: {
      en: 'Check the minimum ACUs and open connections.',
      id: 'Cek minimum ACU dan koneksi terbuka.'
    }
  },
  {
    id: 'saa-d4-16',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/reserved-capacity.html',
    q: {
      en: 'A DynamoDB table in the Standard class now has a predictable 24/7 baseline with small daily peaks. The team wants to buy DynamoDB reserved capacity for the baseline and scale throughput for peaks. Which configuration supports that plan?',
      id: 'Tabel DynamoDB kelas Standard kini punya beban dasar stabil 24/7 dengan puncak harian kecil. Tim ingin membeli reserved capacity DynamoDB untuk beban dasar dan menyesuaikan throughput saat puncak. Konfigurasi mana yang mendukung rencana itu?'
    },
    options: [
      { en: 'On-demand capacity with maximum throughput limits', id: 'Kapasitas on-demand dengan batas throughput maksimum' },
      { en: 'Standard-IA with provisioned capacity and auto scaling', id: 'Standard-IA dengan kapasitas provisioned dan auto scaling' },
      { en: 'Standard with provisioned capacity and auto scaling', id: 'Standard dengan kapasitas provisioned dan auto scaling' },
      { en: 'On-demand capacity with warm throughput configured', id: 'Kapasitas on-demand dengan warm throughput' }
    ],
    answer: 2,
    why: {
      en: 'DynamoDB reserved capacity applies to provisioned throughput in the Standard class. Reserve the steady portion and scale the rest.',
      id: 'Reserved capacity DynamoDB berlaku untuk throughput provisioned kelas Standard. Pesan porsi stabil dan skalakan sisanya.'
    },
    wrong: [
      { en: 'A cap keeps the table on demand.', id: 'Batas ini tetap memakai on-demand.' },
      { en: 'Standard-IA does not qualify for this reservation.', id: 'Standard-IA tidak memenuhi syarat reservasi ini.' },
      { en: '', id: '' },
      { en: 'Warm throughput does not switch the billing mode.', id: 'Warm throughput tidak mengubah mode tagihan.' }
    ],
    keywords: [
      ['reserved capacity', 'reserved capacity', 'Provisioned Standard'],
      ['peaks', 'puncak', 'Auto scaling']
    ],
    tip: {
      en: 'Check both billing mode and table class.',
      id: 'Cek mode tagihan dan kelas tabel.'
    }
  },
  {
    id: 'saa-d4-17',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html',
    q: {
      en: 'A company plans to replace Oracle with Aurora PostgreSQL to remove commercial license costs. Before estimating migration effort, it needs a managed assessment of schema objects and procedures that require manual conversion. Which capability should the team use?',
      id: 'Perusahaan berencana mengganti Oracle dengan Aurora PostgreSQL untuk menghapus biaya lisensi komersial. Sebelum memperkirakan beban migrasi, tim butuh penilaian terkelola atas objek skema dan prosedur yang perlu dikonversi manual. Fitur mana yang sesuai?'
    },
    options: [
      { en: 'AWS DMS change data capture', id: 'AWS DMS change data capture' },
      { en: 'AWS DMS data validation', id: 'Validasi data AWS DMS' },
      { en: 'AWS DMS Schema Conversion', id: 'AWS DMS Schema Conversion' },
      { en: 'AWS Compute Optimizer', id: 'AWS Compute Optimizer' }
    ],
    answer: 2,
    why: {
      en: 'The conversion assessment identifies objects that cannot be converted automatically. Use the action items to estimate engineering effort.',
      id: 'Penilaian konversi menunjukkan objek yang tidak bisa dikonversi otomatis. Pakai daftar tindak lanjut untuk memperkirakan pekerjaan teknis.'
    },
    wrong: [
      { en: 'CDC replicates changed data.', id: 'CDC mereplikasi data yang berubah.' },
      { en: 'Validation compares data across endpoints.', id: 'Validasi membandingkan data antar-endpoint.' },
      { en: '', id: '' },
      { en: 'Resource sizing is separate from converting procedures.', id: 'Penentuan ukuran resource berbeda dari konversi prosedur.' }
    ],
    keywords: [
      ['Oracle', 'Oracle', 'Ganti mesin'],
      ['manual conversion', 'dikonversi manual', 'Periksa laporan']
    ],
    tip: {
      en: 'Estimate conversion effort before moving rows.',
      id: 'Perkirakan beban konversi sebelum memindahkan baris.'
    }
  },
  {
    id: 'saa-d4-18',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html',
    q: {
      en: 'A company runs a steady 24/7 production Amazon RDS for MySQL Multi-AZ database on db.r6g.2xlarge with consistent utilization all year, plus a separate development RDS database used only Monday through Friday during business hours. What is the MOST cost-effective way to lower RDS compute expenses for both?',
      id: 'Sebuah perusahaan menjalankan database produksi Amazon RDS for MySQL Multi-AZ db.r6g.2xlarge 24/7 dengan pemakaian konsisten sepanjang tahun, plus satu database RDS development terpisah yang hanya dipakai Senin sampai Jumat di jam kerja. Cara PALING hemat biaya untuk menurunkan biaya compute RDS pada keduanya adalah?'
    },
    options: [
      { en: 'Reserve both databases for continuous operation.', id: 'Reservasi kedua database untuk operasi terus-menerus.' },
      { en: 'Use On-Demand for both and schedule dev stops after work.', id: 'Pakai On-Demand untuk keduanya dan hentikan dev setelah kerja.' },
      { en: 'Reserve development and leave production at On-Demand rates.', id: 'Reservasi development dan biarkan produksi memakai tarif On-Demand.' },
      { en: 'Reserve production and schedule dev stops outside office hours.', id: 'Reservasi produksi dan jadwalkan dev berhenti di luar jam kerja.' }
    ],
    answer: 3,
    why: {
      en: 'A matching RDS reservation discounts the steady production usage. Stop the eligible dev instance between workdays to avoid idle compute charges.',
      id: 'Reservasi RDS yang sesuai memberi diskon untuk produksi stabil. Hentikan instance dev yang memenuhi syarat di luar jam kerja agar tidak membayar compute menganggur.'
    },
    wrong: [
      { en: 'Dev would waste committed hours.', id: 'Jam komitmen dev terbuang.' },
      { en: 'Continuous production misses the reservation discount.', id: 'Produksi yang terus berjalan kehilangan diskon reservasi.' },
      { en: 'The discount goes to the less utilized database.', id: 'Diskon justru diberikan ke database yang jarang dipakai.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['24/7', '24/7', 'Reservasi'],
      ['business hours', 'jam kerja', 'Jadwalkan dev']
    ],
    tip: {
      en: 'Match commitment to utilization for each database.',
      id: 'Sesuaikan komitmen dengan pemakaian tiap database.'
    }
  },
  {
    id: 'saa-d4-19',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html',
    q: {
      en: 'A FinOps review using AWS Cost Explorer shows that Amazon RDS backup storage charges have doubled over the past year even though the active database size has not changed. Investigation reveals developers created hundreds of manual RDS snapshots before deployments and never cleaned them up—including snapshots from deleted staging databases. Which action directly reduces this retained storage without affecting required recovery points?',
      id: 'Tinjauan FinOps di AWS Cost Explorer menunjukkan biaya penyimpanan backup Amazon RDS berlipat ganda dalam setahun terakhir padahal ukuran database aktif tidak berubah. Investigasi menemukan developer membuat ratusan snapshot manual RDS sebelum deploy dan tidak pernah menghapusnya—termasuk snapshot dari database staging yang sudah dihapus. Langkah mana yang langsung mengurangi storage ini tanpa mengganggu recovery point wajib?'
    },
    options: [
      { en: 'Review retention obligations and delete obsolete manual snapshots.', id: 'Tinjau syarat retensi dan hapus snapshot manual yang kedaluwarsa.' },
      { en: 'Disable final snapshots for future staging deletions.', id: 'Nonaktifkan snapshot akhir untuk penghapusan staging mendatang.' },
      { en: 'Reduce automated backup retention on live databases.', id: 'Kurangi retensi backup otomatis database aktif.' },
      { en: 'Shorten retention on CloudWatch database logs and exports.', id: 'Persingkat retensi log dan ekspor database CloudWatch.' }
    ],
    answer: 0,
    why: {
      en: 'Manual snapshots survive instance deletion. Keep required recovery points and remove unneeded snapshots after review.',
      id: 'Snapshot manual bertahan setelah instance dihapus. Pertahankan recovery point wajib dan hapus snapshot yang tidak perlu setelah ditinjau.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'This leaves existing snapshots in place.', id: 'Snapshot lama tetap ada.' },
      { en: 'Automated retention excludes manual snapshots.', id: 'Retensi otomatis tidak mencakup snapshot manual.' },
      { en: 'Logs use separate storage.', id: 'Log memakai storage terpisah.' }
    ],
    keywords: [
      ['manual', 'manual', 'Perlu ditinjau'],
      ['deleted', 'dihapus', 'Snapshot masih ada']
    ],
    tip: {
      en: 'Check which snapshots outlive their database.',
      id: 'Cek snapshot mana yang bertahan setelah database dihapus.'
    }
  },
  {
    id: 'saa-d4-20',
    domain: 4,
    task: '4.3',
    source: 'https://aws.amazon.com/caching/database-caching/',
    q: {
      en: 'A popular travel portal runs on Amazon RDS for PostgreSQL. Every minute, thousands of users run the exact same homepage query fetching featured destinations and flight deals, forcing the team to scale the RDS Multi-AZ primary to an expensive db.r6i.8xlarge instance. Results may be up to 15 minutes old. What is the MOST cost-effective way to downsize the RDS instance?',
      id: 'Sebuah portal wisata populer berjalan di Amazon RDS for PostgreSQL. Setiap menit ribuan pengguna menjalankan query halaman utama yang persis sama untuk mengambil destinasi unggulan dan promo penerbangan, memaksa tim membesarkan RDS Multi-AZ utama ke instance mahal db.r6i.8xlarge. Hasil boleh tertinggal sampai 15 menit. Cara PALING hemat biaya untuk mengecilkan instance RDS adalah?'
    },
    options: [
      { en: 'Increase the primary\'s provisioned IOPS.', id: 'Naikkan provisioned IOPS primary.' },
      { en: 'Cache the shared results in ElastiCache with a 15-minute TTL.', id: 'Simpan hasil bersama di ElastiCache dengan TTL 15 menit.' },
      { en: 'Pool connections to the primary with RDS Proxy.', id: 'Gabungkan koneksi ke primary lewat RDS Proxy.' },
      { en: 'Run a dedicated reporting replica for homepage traffic.', id: 'Jalankan replika laporan khusus trafik halaman utama.' }
    ],
    answer: 1,
    why: {
      en: 'One cached result serves many identical requests. Measure the remaining database load before downsizing.',
      id: 'Satu hasil cache melayani banyak permintaan sama. Ukur sisa beban database sebelum mengecilkannya.'
    },
    wrong: [
      { en: 'IOPS do not remove repeated queries.', id: 'IOPS tidak menghilangkan query berulang.' },
      { en: '', id: '' },
      { en: 'Connection reuse still executes each query.', id: 'Koneksi dipakai ulang tapi tiap query tetap berjalan.' },
      { en: 'A separate replica repeats the same computation.', id: 'Replika terpisah tetap mengulang perhitungan sama.' }
    ],
    keywords: [
      ['same homepage query', 'query halaman utama yang persis sama', 'Pakai ulang hasil'],
      ['15 minutes', '15 menit', 'Batas TTL']
    ],
    tip: {
      en: 'Check the allowed age of cached results.',
      id: 'Cek umur hasil cache yang diizinkan.'
    }
  },
  {
    id: 'saa-d4-21',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/what-is.html',
    q: {
      en: 'A retail chain keeps 10 years of historical point-of-sale receipts (40 TB) inside its live Amazon RDS database even though only the last 90 days are needed by the transactional application. Analysts only query older historical receipts a few times a month. How can the architect cut database storage and compute costs MOST effectively while keeping historical data SQL-queryable?',
      id: 'Sebuah jaringan ritel menyimpan 10 tahun riwayat struk kasir (40 TB) di dalam database Amazon RDS aktifnya walau hanya 90 hari terakhir yang dibutuhkan aplikasi transaksi. Analis hanya meng-query struk historis lama beberapa kali per bulan. Bagaimana cara memangkas biaya storage dan compute database PALING efektif sambil menjaga data historis tetap bisa di-query SQL?'
    },
    options: [
      { en: 'Move old receipts to S3 in Parquet and query them with Athena.', id: 'Pindahkan struk lama ke S3 dalam Parquet dan pakai Athena.' },
      { en: 'Load old receipts into a continuously running Redshift cluster.', id: 'Muat struk lama ke cluster Redshift yang selalu aktif.' },
      { en: 'Keep old receipts in RDS with a dedicated read replica.', id: 'Pertahankan struk lama di RDS dengan read replica khusus.' },
      { en: 'Copy old receipts to a separate provisioned RDS instance.', id: 'Salin struk lama ke instance RDS provisioned terpisah.' }
    ],
    answer: 0,
    why: {
      en: 'Athena runs SQL on S3 without idle database servers. Validate the archive before pruning RDS and plan a storage resize or migration if needed.',
      id: 'Athena menjalankan SQL di S3 tanpa server database menganggur. Validasi arsip sebelum membersihkan RDS dan rencanakan perubahan ukuran storage atau migrasi bila perlu.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A continuous cluster adds idle compute.', id: 'Cluster terus aktif menambah compute menganggur.' },
      { en: 'Storage remains in RDS and the replica adds cost.', id: 'Storage tetap di RDS dan replika menambah biaya.' },
      { en: 'A second instance runs between occasional queries.', id: 'Instance kedua berjalan di antara query yang jarang.' }
    ],
    keywords: [
      ['few times a month', 'beberapa kali per bulan', 'Sesuai permintaan'],
      ['SQL', 'SQL', 'Athena']
    ],
    tip: {
      en: 'Occasional SQL favors query-on-demand storage.',
      id: 'SQL sesekali cocok dengan query sesuai kebutuhan.'
    }
  },
  {
    id: 'saa-d4-22',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html',
    q: {
      en: 'A fleet reaches S3 through interface endpoints in its own Region. An on-premises team uses those endpoints through a private connection. How can the fleet avoid hourly and per-GB endpoint fees for its own traffic while preserving the on-premises path?',
      id: 'Armada mengakses S3 lewat interface endpoint di Region yang sama. Tim lokal memakai endpoint itu lewat sambungan privat. Bagaimana armada menghindari biaya endpoint per jam dan per GB untuk trafiknya sendiri sambil mempertahankan jalur lokal?'
    },
    options: [
      { en: 'Route both environments through a shared NAT gateway.', id: 'Arahkan kedua lingkungan melalui NAT gateway bersama.' },
      { en: 'Deploy separate S3 interface endpoints for each environment.', id: 'Pasang interface endpoint S3 terpisah untuk tiap lingkungan.' },
      { en: 'Use a single gateway endpoint for both the VPC and the on-premises network.', id: 'Pakai satu gateway endpoint untuk VPC dan jaringan lokal.' },
      { en: 'Use a gateway endpoint in the VPC and keep the interface for on-premises access.', id: 'Pakai gateway endpoint di VPC dan pertahankan interface untuk akses lokal.' }
    ],
    answer: 3,
    why: {
      en: 'Use S3 gateway routes for VPC traffic and private DNS only for the inbound Resolver endpoint on the interface path. The retained interface still incurs charges.',
      id: 'Gunakan rute gateway S3 untuk VPC dan DNS privat khusus inbound Resolver endpoint pada jalur interface. Interface yang dipertahankan tetap berbiaya.'
    },
    wrong: [
      { en: 'NAT adds processing fees and changes the private path.', id: 'NAT menambah biaya proses dan mengubah jalur privat.' },
      { en: 'Both interfaces remain billable.', id: 'Kedua interface tetap ditagih.' },
      { en: 'On-premises clients cannot use gateway endpoints directly.', id: 'Klien lokal tidak bisa memakai gateway endpoint secara langsung.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['on-premises', 'lokal', 'Interface'],
      ['own Region', 'Region yang sama', 'Gateway']
    ],
    tip: {
      en: 'Separate local VPC routes from hybrid access.',
      id: 'Pisahkan rute VPC lokal dan akses hybrid.'
    }
  },
  {
    id: 'saa-d4-23',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html',
    q: {
      en: 'Production sends heavy outbound traffic from private subnets in three AZs and must avoid cross-AZ NAT traffic. A separate three-AZ sandbox has negligible traffic and accepts downtime. Using only zonal public NAT gateways, which layout minimizes hourly charges under these constraints?',
      id: 'Produksi mengirim banyak trafik keluar dari subnet privat di tiga AZ dan harus menghindari trafik NAT lintas AZ. Sandbox terpisah di tiga AZ punya trafik kecil dan boleh mengalami downtime. Jika hanya memakai NAT gateway publik zonal, susunan mana yang meminimalkan biaya per jam sesuai batasan ini?'
    },
    options: [
      { en: 'One shared gateway in each VPC', id: 'Satu gateway bersama di tiap VPC' },
      { en: 'One per production AZ and one shared sandbox gateway', id: 'Satu per AZ produksi dan satu gateway bersama di sandbox' },
      { en: 'One gateway per AZ in both VPCs', id: 'Satu gateway per AZ di kedua VPC' },
      { en: 'One shared production gateway and one per sandbox AZ', id: 'Satu gateway produksi bersama dan satu per AZ sandbox' }
    ],
    answer: 1,
    why: {
      en: 'Route production to local gateways. A single sandbox gateway saves hourly charges where cross-zone traffic is negligible and outages are acceptable.',
      id: 'Arahkan produksi ke gateway setempat. Satu gateway sandbox menghemat biaya per jam saat trafik lintas zona kecil dan gangguan bisa diterima.'
    },
    wrong: [
      { en: 'Production crosses AZs.', id: 'Produksi melintasi AZ.' },
      { en: '', id: '' },
      { en: 'The sandbox pays for unnecessary gateways.', id: 'Sandbox membayar gateway yang tidak perlu.' },
      { en: 'Production still crosses zones while sandbox costs rise.', id: 'Produksi masih lintas zona dan biaya sandbox naik.' }
    ],
    keywords: [
      ['avoid cross-AZ', 'menghindari trafik NAT lintas AZ', 'Gateway lokal'],
      ['negligible traffic', 'trafik kecil', 'Berbagi gateway']
    ],
    tip: {
      en: 'Price each VPC against its own availability requirement.',
      id: 'Hitung biaya tiap VPC sesuai kebutuhan ketersediaannya.'
    }
  },
  {
    id: 'saa-d4-24',
    domain: 4,
    task: '4.4',
    source: 'https://aws.amazon.com/ec2/pricing/on-demand/',
    q: {
      en: 'A scientific computing team runs a nightly Apache Spark data-crunching job across 20 EC2 instances that exchanges 50 TB of intermediate shuffle data between nodes every night. If the job fails due to an AZ issue, it can simply be restarted the next hour. Currently, instances are spread across 3 Availability Zones, generating high Regional Data Transfer charges. How can the architect eliminate these data transfer costs?',
      id: 'Sebuah tim komputasi ilmiah menjalankan job Apache Spark malam hari di 20 instance EC2 yang saling bertukar 50 TB data shuffle antar-node setiap malam. Jika job gagal karena gangguan AZ, job cukup dijalankan ulang satu jam kemudian. Saat ini instance tersebar di 3 Availability Zone hingga memunculkan tagihan Regional Data Transfer yang besar. Bagaimana cara menghilangkan biaya transfer data ini?'
    },
    options: [
      { en: 'Use private IPs across two AZs instead of three.', id: 'Pakai IP privat di dua AZ alih-alih tiga.' },
      { en: 'Place the driver in one AZ and workers in another.', id: 'Tempatkan driver di satu AZ dan worker di AZ lain.' },
      { en: 'Keep all nodes in one AZ and use private IP addresses.', id: 'Tempatkan semua node di satu AZ dan pakai IP privat.' },
      { en: 'Spread workers across AZs and compress shuffle data.', id: 'Sebar worker lintas AZ dan kompres data shuffle.' }
    ],
    answer: 2,
    why: {
      en: 'Direct EC2 traffic using private addresses inside one AZ avoids inter-AZ transfer charges. A zone failure requires restarting the job.',
      id: 'Trafik langsung EC2 lewat alamat privat dalam satu AZ menghindari biaya lintas AZ. Gangguan zona mengharuskan job dimulai ulang.'
    },
    wrong: [
      { en: 'Two zones still exchange traffic.', id: 'Dua zona masih bertukar trafik.' },
      { en: 'Driver traffic still crosses zones.', id: 'Trafik driver tetap lintas zona.' },
      { en: '', id: '' },
      { en: 'Compression reduces bytes without eliminating the crossing.', id: 'Kompresi mengurangi byte tapi trafik tetap lintas zona.' }
    ],
    keywords: [
      ['shuffle', 'shuffle', 'Trafik internal besar'],
      ['restarted', 'dijalankan ulang', 'Boleh satu AZ']
    ],
    tip: {
      en: 'Only accept one AZ when retries are affordable.',
      id: 'Pilih satu AZ bila pengulangan bisa diterima.'
    }
  },
  {
    id: 'saa-d4-25',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html',
    q: {
      en: 'An online learning platform serves 80 TB per month of static course PDFs and video lectures directly from an Amazon S3 bucket to students around the world. Monthly S3 internet data transfer outbound bills and S3 GET request costs are climbing rapidly. Which architecture change reduces repeated transfers from the bucket while ALSO improving global download speed?',
      id: 'Sebuah platform belajar online menyajikan 80 TB per bulan PDF kursus dan video kuliah statis langsung dari bucket Amazon S3 ke siswa di seluruh dunia. Tagihan data transfer keluar internet S3 dan biaya request GET S3 meningkat pesat setiap bulan. Perubahan arsitektur mana yang mengurangi transfer berulang dari bucket SEKALIGUS mempercepat unduhan global?'
    },
    options: [
      { en: 'Serve the PDFs and videos through an EC2 Auto Scaling group behind a Network Load Balancer.', id: 'Sajikan PDF dan video lewat EC2 Auto Scaling group di belakang Network Load Balancer.' },
      { en: 'Enable Amazon S3 Transfer Acceleration on the bucket for all student downloads.', id: 'Aktifkan Amazon S3 Transfer Acceleration pada bucket untuk semua unduhan siswa.' },
      { en: 'Replicate materials to several S3 Regions and serve directly from each bucket.', id: 'Replikasi materi ke beberapa Region S3 dan layani langsung dari tiap bucket.' },
      { en: 'Cache course materials at CloudFront edge locations with S3 as origin.', id: 'Simpan materi di cache edge CloudFront dengan origin S3.' }
    ],
    answer: 3,
    why: {
      en: 'Repeated downloads can hit a nearby CloudFront cache instead of fetching from S3 each time. Set suitable cache lifetimes for static files.',
      id: 'Unduhan berulang bisa dilayani cache CloudFront terdekat tanpa mengambil dari S3 tiap kali. Atur masa cache sesuai file statis.'
    },
    wrong: [
      { en: 'Proxying static files through EC2 + NLB adds compute and load balancer charges without lowering egress fees.', id: 'Menyajikan file statis lewat EC2 + NLB menambah biaya compute dan LB tanpa menurunkan biaya egress.' },
      { en: 'S3 Transfer Acceleration adds an extra per-GB charge on top of standard S3 egress costs and does not cache objects.', id: 'S3 Transfer Acceleration menambah biaya ekstra per GB di atas egress S3 dan tidak melakukan caching.' },
      { en: 'Each download still reaches a bucket.', id: 'Setiap unduhan tetap menuju bucket.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['static', 'statis', 'Bisa di-cache'],
      ['around the world', 'seluruh dunia', 'Lokasi edge']
    ],
    tip: {
      en: 'Reuse identical content near students.',
      id: 'Pakai ulang konten yang sama dekat siswa.'
    }
  },
  {
    id: 'saa-d4-26',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html',
    q: {
      en: 'A small startup has exactly TWO VPCs in us-east-1 (an Application VPC with 10.1.0.0/16 and a Shared Database VPC with 10.2.0.0/16) that exchange 25 TB of private traffic per month and has no plans to add more VPCs or hybrid VPNs. Which private VPC interconnection option is the MOST cost-effective?',
      id: 'Sebuah startup kecil memiliki tepat DUA VPC di us-east-1 (Application VPC 10.1.0.0/16 dan Shared Database VPC 10.2.0.0/16) yang saling bertukar 25 TB trafik privat per bulan dan tidak berencana menambah VPC lain maupun VPN hybrid. Opsi interkoneksi privat antar-VPC mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'A VPC peering connection', id: 'Koneksi VPC peering' },
      { en: 'Transit Gateway attachments', id: 'Attachment Transit Gateway' },
      { en: 'A pair of EC2 VPN appliances', id: 'Sepasang appliance VPN EC2' },
      { en: 'PrivateLink interface endpoints', id: 'Interface endpoint PrivateLink' }
    ],
    answer: 0,
    why: {
      en: 'Two nonoverlapping networks can peer directly with no connection creation fee. Data transfer charges depend on placement.',
      id: 'Dua jaringan tanpa tumpang tindih bisa peering langsung tanpa biaya pembuatan koneksi. Biaya transfer tergantung penempatan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A hub adds attachment and processing charges.', id: 'Hub menambah biaya attachment dan proses.' },
      { en: 'Appliances require compute and upkeep.', id: 'Appliance butuh compute dan perawatan.' },
      { en: 'Interface endpoints incur hourly and data charges.', id: 'Interface endpoint punya biaya per jam dan data.' }
    ],
    keywords: [
      ['TWO VPCs', 'DUA VPC', 'Peering'],
      ['no plans', 'tidak berencana', 'Tidak perlu hub']
    ],
    tip: {
      en: 'Two stable, nonoverlapping VPCs favor peering.',
      id: 'Dua VPC stabil tanpa tumpang tindih cocok memakai peering.'
    }
  },
  {
    id: 'saa-d4-27',
    domain: 4,
    task: '4.4',
    source: 'https://aws.amazon.com/directconnect/',
    q: {
      en: 'An industrial manufacturer transfers 150 TB per month of processed simulation outputs OUT of AWS back to its on-premises engineering data center over a Site-to-Site VPN running on the public internet. Because standard AWS internet egress pricing is high at 150 TB/month, the company wants a lower per-GB outbound transfer cost AND more consistent network performance. Which connectivity change should the architect recommend?',
      id: 'Sebuah perusahaan manufaktur industri mentransfer 150 TB per bulan hasil simulasi KELUAR dari AWS kembali ke data center engineering on-premises melalui Site-to-Site VPN di internet publik. Karena tarif egress internet standar AWS sangat tinggi pada 150 TB/bulan, perusahaan menginginkan biaya transfer keluar per GB yang lebih rendah SEKALIGUS performa jaringan lebih konsisten. Perubahan konektivitas mana yang harus direkomendasikan?'
    },
    options: [
      { en: 'Additional public Site-to-Site VPN tunnels', id: 'Tunnel Site-to-Site VPN publik tambahan' },
      { en: 'A second internet provider with BGP routing', id: 'Penyedia internet kedua dengan routing BGP' },
      { en: 'A dedicated AWS Direct Connect connection', id: 'Koneksi khusus AWS Direct Connect' },
      { en: 'A larger internet circuit with traffic shaping', id: 'Jalur internet lebih besar dengan pengaturan trafik' }
    ],
    answer: 2,
    why: {
      en: 'Compare Direct Connect transfer rates plus port and carrier costs against current egress. A private dedicated path can reduce variability and per-GB cost.',
      id: 'Bandingkan tarif transfer Direct Connect beserta biaya port dan operator dengan biaya sekarang. Jalur privat khusus bisa mengurangi variasi dan biaya per GB.'
    },
    wrong: [
      { en: 'More tunnels retain internet pricing.', id: 'Tunnel tambahan tetap memakai tarif internet.' },
      { en: 'Provider diversity improves resilience but retains internet egress.', id: 'Dua penyedia meningkatkan ketahanan tapi tetap memakai egress internet.' },
      { en: '', id: '' },
      { en: 'A bigger circuit leaves AWS internet rates unchanged.', id: 'Jalur lebih besar tidak mengubah tarif internet AWS.' }
    ],
    keywords: [
      ['150 TB', '150 TB', 'Hitung tarif keluar'],
      ['consistent', 'konsisten', 'Jalur khusus']
    ],
    tip: {
      en: 'Compare total link costs at the expected volume.',
      id: 'Bandingkan biaya total koneksi sesuai volume.'
    }
  },
  {
    id: 'saa-d4-28',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html',
    q: {
      en: 'A partner\'s retry loop caused a large Lambda bill behind an API Gateway REST API. Each partner already authenticates separately and sends a distinct API key. The team wants best-effort per-partner rate limits and monthly request quotas. What should it configure?',
      id: 'Loop retry mitra menyebabkan tagihan Lambda besar di belakang REST API API Gateway. Tiap mitra sudah diautentikasi terpisah dan mengirim API key berbeda. Tim butuh batas laju per mitra dan kuota permintaan bulanan secara best effort. Apa yang perlu diatur?'
    },
    options: [
      { en: 'An API Gateway stage throttle for all methods', id: 'Throttle stage API Gateway untuk semua metode' },
      { en: 'An API Gateway usage plan associated with partner keys', id: 'Usage plan API Gateway yang terhubung ke key mitra' },
      { en: 'An AWS WAF rate-based rule grouped by client IP', id: 'Aturan berbasis laju AWS WAF per IP klien' },
      { en: 'Reserved concurrency on the backend Lambda function', id: 'Reserved concurrency di fungsi Lambda backend' }
    ],
    answer: 1,
    why: {
      en: 'Usage plans meter requests by API key and support throttles and quotas. They cannot guarantee a spending cap or replace authentication.',
      id: 'Usage plan mengukur permintaan per API key dan mendukung throttle serta kuota. Ini tidak menjamin batas biaya atau menggantikan autentikasi.'
    },
    wrong: [
      { en: 'Stage limits affect partners together.', id: 'Batas stage berlaku untuk semua mitra.' },
      { en: '', id: '' },
      { en: 'An IP can represent several partners and has no monthly usage quota here.', id: 'Satu IP bisa dipakai beberapa mitra dan tidak punya kuota bulanan di sini.' },
      { en: 'Concurrency caps parallel executions, not monthly requests.', id: 'Konkurensi membatasi eksekusi paralel, bukan permintaan bulanan.' }
    ],
    keywords: [
      ['distinct API key', 'API key berbeda', 'Hitung per mitra'],
      ['best-effort', 'best effort', 'Bukan batas keras']
    ],
    tip: {
      en: 'Separate metering from access control.',
      id: 'Pisahkan pengukuran pemakaian dari kontrol akses.'
    }
  },
  // Latihan tambahan lintas domain (12 soal)
  {
    id: 'saa-g01',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html',
    q: {
      en: 'Instances in a dual-stack VPC must download updates from public IPv6 repositories. Security requires the route target itself to prevent internet hosts from starting connections to the instances, even if a security group is later relaxed. Where should the ::/0 route point?',
      id: 'Instance di VPC dual-stack harus mengunduh pembaruan dari repositori IPv6 publik. Tim keamanan ingin target rute itu sendiri mencegah host internet memulai koneksi ke instance, sekalipun security group dilonggarkan nanti. Ke mana rute ::/0 harus diarahkan?'
    },
    options: [
      { en: 'A public NAT gateway', id: 'NAT gateway publik' },
      { en: 'A standard internet gateway', id: 'Internet gateway biasa' },
      { en: 'An egress-only internet gateway', id: 'Egress-only internet gateway' },
      { en: 'A NAT instance configured for IPv4', id: 'NAT instance untuk IPv4' }
    ],
    answer: 2,
    why: {
      en: 'The egress-only gateway tracks outbound IPv6 connections and allows replies while preventing unsolicited inbound connections.',
      id: 'Gateway khusus keluar melacak koneksi IPv6 dari dalam dan mengizinkan balasan sambil menolak koneksi baru dari luar.'
    },
    wrong: [
      { en: 'NAT64 targets IPv4 destinations.', id: 'NAT64 menuju tujuan IPv4.' },
      { en: 'A standard gateway allows traffic in both directions subject to filtering.', id: 'Gateway biasa membuka dua arah sesuai aturan filter.' },
      { en: '', id: '' },
      { en: 'This handles IPv4 traffic only.', id: 'Ini hanya menangani IPv4.' }
    ],
    keywords: [
      ['IPv6 repositories', 'repositori IPv6', 'Tujuan IPv6'],
      ['starting connections', 'memulai koneksi', 'Hanya dari dalam']
    ],
    tip: {
      en: 'Read the destination address family before picking NAT.',
      id: 'Cek jenis alamat tujuan sebelum memilih NAT.'
    }
  },
  {
    id: 'saa-g02',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/cors.html',
    q: {
      en: 'A web app at https://editor.example.com uploads files directly to a private S3 bucket using presigned PUT requests. The same request succeeds from a command line, but browsers reject the cross-origin preflight. Which change addresses the failure without broadening bucket permissions?',
      id: 'Aplikasi web di https://editor.example.com mengunggah file langsung ke bucket S3 privat memakai PUT bertanda tangan. Permintaan sama berhasil lewat terminal tapi browser menolak preflight lintas origin. Perubahan mana yang mengatasi masalah tanpa memperluas izin bucket?'
    },
    options: [
      { en: 'Allow the editor origin and PUT in S3 CORS rules.', id: 'Izinkan origin editor dan PUT dalam aturan CORS S3.' },
      { en: 'Extend the expiration of signed upload requests.', id: 'Perpanjang masa berlaku permintaan unggah bertanda tangan.' },
      { en: 'Allow the editor origin and GET in S3 CORS rules.', id: 'Izinkan origin editor dan GET dalam aturan CORS S3.' },
      { en: 'Add the editor hostname to the app\'s DNS records.', id: 'Tambahkan hostname editor ke record DNS aplikasi.' }
    ],
    answer: 0,
    why: {
      en: 'Match the origin, method and requested headers in the bucket CORS configuration. The signature still authorizes the upload.',
      id: 'Cocokkan origin, metode dan header yang diminta di konfigurasi CORS bucket. Tanda tangan tetap mengotorisasi unggahan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Expiry does not explain a preflight rejection.', id: 'Kedaluwarsa tidak menjelaskan penolakan preflight.' },
      { en: 'GET covers reads rather than uploads.', id: 'GET untuk membaca, bukan mengunggah.' },
      { en: 'DNS does not supply browser access headers.', id: 'DNS tidak memberi header akses browser.' }
    ],
    keywords: [
      ['preflight', 'preflight', 'Cek CORS'],
      ['PUT', 'PUT', 'Metode unggah']
    ],
    tip: {
      en: 'A browser-only failure suggests checking CORS first.',
      id: 'Kalau hanya browser yang gagal, cek CORS dulu.'
    }
  },
  {
    id: 'saa-g03',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html',
    q: {
      en: 'A platform team maintains approved CloudFormation templates for databases. Developers should launch only versions offered to their group, with constraints on the instance sizes they can select. Administrators want to share these products across accounts. Which service provides this self-service model?',
      id: 'Tim platform mengelola template CloudFormation database yang sudah disetujui. Developer hanya boleh meluncurkan versi untuk grupnya dengan batasan ukuran instance yang bisa dipilih. Admin ingin membagikan produk ini lintas akun. Layanan mana yang mendukung model mandiri ini?'
    },
    options: [
      { en: 'AWS Control Tower', id: 'AWS Control Tower' },
      { en: 'AWS Resource Access Manager', id: 'AWS Resource Access Manager' },
      { en: 'AWS CloudFormation StackSets', id: 'AWS CloudFormation StackSets' },
      { en: 'AWS Service Catalog', id: 'AWS Service Catalog' }
    ],
    answer: 3,
    why: {
      en: 'Service Catalog portfolios group approved products, expose versions to selected users and apply template constraints.',
      id: 'Portofolio Service Catalog mengelompokkan produk yang disetujui, menawarkan versi ke pengguna tertentu dan menerapkan batasan template.'
    },
    wrong: [
      { en: 'Control Tower governs accounts and landing zones.', id: 'Control Tower mengatur akun dan landing zone.' },
      { en: 'RAM shares supported resources rather than a product launch workflow.', id: 'RAM membagikan resource yang didukung tanpa alur peluncuran produk.' },
      { en: 'StackSets deploys stacks centrally to target accounts.', id: 'StackSets memasang stack secara terpusat ke akun tujuan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['approved', 'disetujui', 'Produk terkurasi'],
      ['constraints', 'batasan', 'Batasi parameter']
    ],
    tip: {
      en: 'A menu of approved templates points to portfolios.',
      id: 'Daftar template yang disetujui mengarah ke portofolio.'
    }
  },
  {
    id: 'saa-g04',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html',
    q: {
      en: 'A retailer must recover on-premises servers in AWS without redesigning its applications. It needs continuous block-level replication into a low-cost staging area and the ability to launch recovery instances for drills while production keeps running. Which service meets these requirements?',
      id: 'Peritel perlu memulihkan server lokal di AWS tanpa mendesain ulang aplikasi. Tim perlu replikasi tingkat blok terus-menerus ke area penampungan murah dan kemampuan meluncurkan instance pemulihan untuk latihan saat produksi tetap berjalan. Layanan mana yang sesuai?'
    },
    options: [
      { en: 'AWS Backup', id: 'AWS Backup' },
      { en: 'AWS Elastic Disaster Recovery', id: 'AWS Elastic Disaster Recovery' },
      { en: 'AWS Database Migration Service', id: 'AWS Database Migration Service' },
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' }
    ],
    answer: 1,
    why: {
      en: 'Elastic Disaster Recovery replicates server disks into a staging subnet and launches recovery servers on demand for drills or actual recovery.',
      id: 'Elastic Disaster Recovery mereplikasi disk server ke subnet penampungan dan meluncurkan server sesuai kebutuhan untuk latihan atau pemulihan.'
    },
    wrong: [
      { en: 'Scheduled backups do not provide continuous server replication.', id: 'Backup terjadwal tidak mereplikasi server terus-menerus.' },
      { en: '', id: '' },
      { en: 'DMS focuses on databases.', id: 'DMS berfokus pada database.' },
      { en: 'Storage Gateway exposes hybrid storage without orchestrating server recovery.', id: 'Storage Gateway menyediakan storage hybrid tanpa mengatur pemulihan server.' }
    ],
    keywords: [
      ['block-level replication', 'replikasi tingkat blok', 'Replikasi disk'],
      ['drills', 'latihan', 'Uji pemulihan']
    ],
    tip: {
      en: 'Look for server recovery from a staging area.',
      id: 'Cari pemulihan server dari area penampungan.'
    }
  },
  {
    id: 'saa-g05',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html',
    q: {
      en: 'A support system already stores English transcripts. To prioritize follow-up during surges, each worker needs a managed API that classifies the overall tone of a message as positive, negative, neutral or mixed. The team cannot maintain its own model. Which service fits?',
      id: 'Sistem dukungan sudah menyimpan transkrip bahasa Inggris. Untuk memprioritaskan tindak lanjut saat ramai, tiap worker butuh API terkelola yang menilai nada pesan secara keseluruhan sebagai positif, negatif, netral atau campuran. Tim tidak bisa merawat model sendiri. Layanan mana yang sesuai?'
    },
    options: [
      { en: 'Amazon Transcribe', id: 'Amazon Transcribe' },
      { en: 'Amazon Translate', id: 'Amazon Translate' },
      { en: 'Amazon Comprehend', id: 'Amazon Comprehend' },
      { en: 'Amazon Lex', id: 'Amazon Lex' }
    ],
    answer: 2,
    why: {
      en: 'Comprehend sentiment detection returns a sentiment label and confidence scores from text.',
      id: 'Deteksi sentimen Comprehend menghasilkan label sentimen dan skor keyakinan dari teks.'
    },
    wrong: [
      { en: 'Transcribe starts from audio.', id: 'Transcribe menerima audio.' },
      { en: 'Translate changes language.', id: 'Translate mengubah bahasa.' },
      { en: '', id: '' },
      { en: 'Lex targets conversational interactions and intents.', id: 'Lex menangani interaksi percakapan dan maksud pengguna.' }
    ],
    keywords: [
      ['transcripts', 'transkrip', 'Input teks'],
      ['mixed', 'campuran', 'Sentimen']
    ],
    tip: {
      en: 'Tone in existing text points to sentiment analysis.',
      id: 'Nada dalam teks yang tersedia mengarah ke analisis sentimen.'
    }
  },
  {
    id: 'saa-g06',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-overview.html',
    q: {
      en: 'A research team runs existing Apache Spark jobs alongside Hive queries. It needs to choose EC2 instance groups and install both frameworks on the same managed cluster without maintaining the Hadoop installation itself. Which compute service should the architect recommend?',
      id: 'Tim riset menjalankan job Apache Spark yang ada bersama query Hive. Tim ingin memilih grup instance EC2 dan memasang kedua framework di cluster terkelola yang sama tanpa merawat instalasi Hadoop sendiri. Layanan compute mana yang sesuai?'
    },
    options: [
      { en: 'AWS Glue', id: 'AWS Glue' },
      { en: 'Amazon EMR on EC2', id: 'Amazon EMR on EC2' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'AWS Batch on EC2', id: 'AWS Batch on EC2' }
    ],
    answer: 1,
    why: {
      en: 'EMR provisions EC2 cluster nodes with selected big data applications such as Spark and Hive.',
      id: 'EMR menyiapkan node cluster EC2 dengan aplikasi data pilihan seperti Spark dan Hive.'
    },
    wrong: [
      { en: 'Glue runs managed ETL without exposing that cluster layout.', id: 'Glue menjalankan ETL terkelola tanpa pengaturan cluster seperti itu.' },
      { en: '', id: '' },
      { en: 'Redshift runs a SQL warehouse.', id: 'Redshift menjalankan warehouse SQL.' },
      { en: 'Batch schedules jobs but does not install a managed Hadoop stack.', id: 'Batch menjadwalkan job tanpa memasang stack Hadoop terkelola.' }
    ],
    keywords: [
      ['Spark', 'Spark', 'Framework terdistribusi'],
      ['Hive', 'Hive', 'Pilih aplikasi cluster']
    ],
    tip: {
      en: 'Check whether the team needs control of cluster nodes.',
      id: 'Cek apakah tim perlu mengatur node cluster.'
    }
  },
  {
    id: 'saa-g07',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/rekognition/latest/dg/labels-detect-labels-image.html',
    q: {
      en: 'A marketplace processes seller photos from an SQS queue. Each worker needs a managed image API that can identify common objects such as bicycles and cars and return bounding boxes. The team wants to avoid hosting a custom vision model. Which service fits?',
      id: 'Marketplace memproses foto penjual dari antrean SQS. Tiap worker perlu API gambar terkelola yang mengenali objek umum seperti sepeda dan mobil serta mengembalikan kotak pembatas. Tim ingin menghindari hosting model visi sendiri. Layanan mana yang sesuai?'
    },
    options: [
      { en: 'Amazon Rekognition', id: 'Amazon Rekognition' },
      { en: 'Amazon Textract', id: 'Amazon Textract' },
      { en: 'Amazon Comprehend', id: 'Amazon Comprehend' },
      { en: 'Amazon Transcribe', id: 'Amazon Transcribe' }
    ],
    answer: 0,
    why: {
      en: 'Rekognition image label detection returns labels and bounding boxes for supported object instances.',
      id: 'Deteksi label gambar Rekognition memberi label dan kotak pembatas untuk objek yang didukung.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Textract locates text and document elements.', id: 'Textract mencari teks dan elemen dokumen.' },
      { en: 'Comprehend analyzes language.', id: 'Comprehend menganalisis bahasa.' },
      { en: 'Transcribe processes speech.', id: 'Transcribe memproses ucapan.' }
    ],
    keywords: [
      ['seller photos', 'foto penjual', 'Analisis gambar'],
      ['bounding boxes', 'kotak pembatas', 'Lokasi objek']
    ],
    tip: {
      en: 'Look for objects in photographs rather than fields on forms.',
      id: 'Cari objek dalam foto, bukan kolom formulir.'
    }
  },
  {
    id: 'saa-g08',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/textract/latest/dg/what-is.html',
    q: {
      en: 'An insurer queues scanned claim forms for asynchronous processing. Workers must extract printed fields, associate each value with its key and preserve table rows and columns. Which managed service provides this structure without custom document parsing code?',
      id: 'Perusahaan asuransi mengantrekan hasil pindai formulir klaim untuk diproses asinkron. Worker harus mengambil kolom tercetak, memasangkan nilai dengan nama kolom serta mempertahankan baris dan kolom tabel. Layanan terkelola mana yang memberi struktur ini tanpa kode pengurai dokumen sendiri?'
    },
    options: [
      { en: 'Amazon Rekognition', id: 'Amazon Rekognition' },
      { en: 'Amazon Comprehend', id: 'Amazon Comprehend' },
      { en: 'Amazon Translate', id: 'Amazon Translate' },
      { en: 'Amazon Textract', id: 'Amazon Textract' }
    ],
    answer: 3,
    why: {
      en: 'Textract document analysis identifies form key-value pairs and table cells in scans.',
      id: 'Analisis dokumen Textract mengenali pasangan nama dan nilai serta sel tabel pada hasil pindai.'
    },
    wrong: [
      { en: 'Image text detection alone lacks form structure.', id: 'Deteksi teks gambar saja tidak memberi struktur formulir.' },
      { en: 'Language analysis works on extracted content.', id: 'Analisis bahasa bekerja pada isi yang sudah diekstrak.' },
      { en: 'Translation changes the language of content.', id: 'Terjemahan mengubah bahasa isi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['scanned', 'hasil pindai', 'Dokumen gambar'],
      ['table rows', 'baris dan kolom tabel', 'Struktur tabel']
    ],
    tip: {
      en: 'Structured fields in scans point to Textract.',
      id: 'Kolom terstruktur pada hasil pindai mengarah ke Textract.'
    }
  },
  {
    id: 'saa-g09',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html',
    q: {
      en: 'A sales team needs a weekly extraction of selected Salesforce records into S3. It wants managed SaaS connectivity and field mapping instead of maintaining an API client or a continuously running consumer. Which service should orchestrate the transfer?',
      id: 'Tim penjualan perlu mengambil record Salesforce pilihan ke S3 tiap minggu. Tim ingin koneksi SaaS terkelola dan pemetaan kolom tanpa merawat klien API atau konsumen yang terus aktif. Layanan mana yang sesuai untuk transfer ini?'
    },
    options: [
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'AWS DataSync', id: 'AWS DataSync' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' }
    ],
    answer: 2,
    why: {
      en: 'AppFlow can schedule a flow from Salesforce to S3 and map the fields required by the destination.',
      id: 'AppFlow bisa menjadwalkan aliran dari Salesforce ke S3 dan memetakan kolom yang diperlukan tujuan.'
    },
    wrong: [
      { en: 'Event routing alone does not extract a scheduled record set.', id: 'Routing event saja tidak mengambil kumpulan record terjadwal.' },
      { en: 'DataSync copies files and objects between storage systems.', id: 'DataSync menyalin file dan objek antarsistem storage.' },
      { en: '', id: '' },
      { en: 'Transfer Family serves file transfer protocols.', id: 'Transfer Family melayani protokol transfer file.' }
    ],
    keywords: [
      ['weekly', 'tiap minggu', 'Jadwal'],
      ['Salesforce records', 'record Salesforce', 'Konektor AppFlow']
    ],
    tip: {
      en: 'Distinguish scheduled record extraction from event routing.',
      id: 'Bedakan pengambilan record terjadwal dan routing event.'
    }
  },
  {
    id: 'saa-g10',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html',
    q: {
      en: 'A company already labels its S3 buckets with a Project tag. Finance wants to group future storage charges by this key in AWS billing reports, but the key has never been enabled for billing. What should the billing administrator do?',
      id: 'Perusahaan sudah memberi tag Project pada bucket S3. Tim keuangan ingin mengelompokkan biaya storage berikutnya berdasarkan key ini dalam laporan tagihan AWS, tapi key belum pernah diaktifkan untuk tagihan. Apa yang perlu dilakukan admin tagihan?'
    },
    options: [
      { en: 'Create an Organizations tag policy for Project.', id: 'Buat tag policy Organizations untuk Project.' },
      { en: 'Copy Project tags to individual S3 objects.', id: 'Salin tag Project ke tiap objek S3.' },
      { en: 'Create a monthly budget for each linked account.', id: 'Buat anggaran bulanan per akun tertaut.' },
      { en: 'Activate Project as a user-defined cost allocation tag.', id: 'Aktifkan Project sebagai cost allocation tag buatan pengguna.' }
    ],
    answer: 3,
    why: {
      en: 'Billing must activate a user-defined tag key before it can group costs in reports. Allow time for propagation.',
      id: 'Key tag buatan pengguna perlu diaktifkan di Billing agar bisa mengelompokkan biaya di laporan. Tunggu sampai perubahan berlaku.'
    },
    wrong: [
      { en: 'Tag policies standardize tagging.', id: 'Tag policy menyeragamkan tag.' },
      { en: 'Object metadata does not activate billing dimensions.', id: 'Metadata objek tidak mengaktifkan dimensi tagihan.' },
      { en: 'Account budgets do not expose the project key.', id: 'Anggaran akun tidak menampilkan key proyek.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Project tag', 'tag Project', 'Tag pengguna'],
      ['billing reports', 'laporan tagihan', 'Aktifkan di Billing']
    ],
    tip: {
      en: 'Applying a tag and activating it for billing are separate steps.',
      id: 'Memasang tag dan mengaktifkannya di Billing adalah dua langkah berbeda.'
    }
  },
  {
    id: 'saa-g11',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-comparison.html',
    q: {
      en: 'A lab needs IPv4 address translation for a small private subnet. The same device must forward one inbound TCP port to a test server. The lab accepts patching and failover responsibility to avoid a separate load balancer. Which option supports both functions?',
      id: 'Lab butuh translasi alamat IPv4 untuk subnet privat kecil. Perangkat yang sama harus meneruskan satu port TCP masuk ke server uji. Lab bersedia mengurus patch dan failover agar tidak perlu load balancer terpisah. Opsi mana yang mendukung keduanya?'
    },
    options: [
      { en: 'A public NAT gateway', id: 'NAT gateway publik' },
      { en: 'A NAT instance on EC2', id: 'NAT instance di EC2' },
      { en: 'A private NAT gateway', id: 'NAT gateway privat' },
      { en: 'An egress-only internet gateway', id: 'Egress-only internet gateway' }
    ],
    answer: 1,
    why: {
      en: 'A NAT instance allows custom port forwarding. The lab must maintain routing, security and availability itself.',
      id: 'NAT instance memungkinkan penerusan port kustom. Lab perlu mengelola routing, keamanan dan ketersediaan sendiri.'
    },
    wrong: [
      { en: 'Managed NAT gateways lack custom port forwarding.', id: 'NAT gateway terkelola tidak menyediakan penerusan port kustom.' },
      { en: '', id: '' },
      { en: 'Private NAT serves private paths without inbound port mapping.', id: 'NAT privat melayani jalur privat tanpa pemetaan port masuk.' },
      { en: 'Egress-only gateways handle outbound IPv6.', id: 'Gateway khusus keluar menangani IPv6 keluar.' }
    ],
    keywords: [
      ['forward', 'meneruskan', 'Port forwarding'],
      ['patching', 'patch', 'Kelola instance']
    ],
    tip: {
      en: 'Check whether translation also needs custom forwarding.',
      id: 'Cek apakah translasi juga perlu penerusan kustom.'
    }
  },
  {
    id: 'saa-g12',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html',
    q: {
      en: 'A factory needs EC2 workloads to run inside its own building near machinery that cannot move. The team wants AWS to maintain the physical infrastructure and wants to use familiar VPC networking and regional management APIs. Which deployment model fits?',
      id: 'Pabrik perlu menjalankan workload EC2 di gedungnya sendiri dekat mesin yang tidak bisa dipindah. Tim ingin AWS merawat infrastruktur fisik dan tetap memakai jaringan VPC serta API pengelolaan Regional yang biasa dipakai. Model deployment mana yang sesuai?'
    },
    options: [
      { en: 'AWS Local Zones', id: 'AWS Local Zones' },
      { en: 'AWS Wavelength', id: 'AWS Wavelength' },
      { en: 'AWS Outposts', id: 'AWS Outposts' },
      { en: 'EC2 Dedicated Hosts in a Region', id: 'EC2 Dedicated Hosts di Region' }
    ],
    answer: 2,
    why: {
      en: 'Outposts extends AWS infrastructure to a customer site and connects it to a parent Region.',
      id: 'Outposts memperluas infrastruktur AWS ke lokasi pelanggan dan menghubungkannya ke Region induk.'
    },
    wrong: [
      { en: 'Local Zones run at AWS metro locations.', id: 'Local Zones berjalan di lokasi metro AWS.' },
      { en: 'Wavelength targets carrier networks.', id: 'Wavelength untuk jaringan operator.' },
      { en: '', id: '' },
      { en: 'Regional tenancy does not put hardware inside the factory.', id: 'Tenancy Regional tidak menempatkan hardware di pabrik.' }
    ],
    keywords: [
      ['inside its own building', 'di gedungnya sendiri', 'Lokasi pelanggan'],
      ['physical infrastructure', 'infrastruktur fisik', 'Dikelola AWS']
    ],
    tip: {
      en: 'Identify who hosts the hardware and who maintains it.',
      id: 'Cek lokasi perangkat dan siapa yang merawatnya.'
    }
  },
  // Pilih dua (12 soal)
  {
    id: 'saa-m01',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-subnets.html',
    select: 2,
    q: {
      en: 'An application spans two AZs. Security wants AWS Network Firewall inspection in each zone without routing traffic through the other zone. The team is planning subnets and routes for the firewall endpoints. Which actions are required? (Select TWO.)',
      id: 'Aplikasi tersebar di dua AZ. Tim keamanan ingin inspeksi AWS Network Firewall di tiap zona tanpa melewatkan trafik ke zona lain. Tim sedang merancang subnet dan rute endpoint firewall. Tindakan mana yang diperlukan? (Pilih DUA.)'
    },
    options: [
      { en: 'Place each endpoint in its application subnet.', id: 'Taruh tiap endpoint di subnet aplikasinya.' },
      { en: 'Reserve a dedicated firewall subnet in each AZ.', id: 'Siapkan subnet khusus firewall di tiap AZ.' },
      { en: 'Send traffic from both zones to one shared endpoint.', id: 'Arahkan trafik kedua zona ke satu endpoint bersama.' },
      { en: 'Route protected traffic through the local endpoint.', id: 'Arahkan trafik yang dilindungi lewat endpoint setempat.' },
      { en: 'Place the application servers in the firewall subnets.', id: 'Taruh server aplikasi di subnet firewall.' }
    ],
    answer: [1, 3],
    why: {
      en: 'Each zone needs a separate endpoint subnet. Routes must actually steer the traffic through that zone\'s endpoint for inspection.',
      id: 'Tiap zona butuh subnet endpoint terpisah. Rute harus mengarahkan trafik melalui endpoint zona itu agar diperiksa.'
    },
    wrong: [
      { en: 'An endpoint cannot filter its own subnet\'s traffic.', id: 'Endpoint tidak bisa menyaring trafik subnetnya sendiri.' },
      { en: '', id: '' },
      { en: 'One zone would depend on the other.', id: 'Satu zona akan bergantung pada zona lain.' },
      { en: '', id: '' },
      { en: 'Reserve those subnets exclusively for the firewall.', id: 'Subnet itu khusus untuk firewall.' }
    ],
    keywords: [
      ['each zone', 'tiap zona', 'Endpoint lokal'],
      ['inspection', 'inspeksi', 'Atur rute']
    ],
    tip: {
      en: 'Trace the traffic path in each AZ.',
      id: 'Telusuri jalur trafik di tiap AZ.'
    }
  },
  {
    id: 'saa-m02',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html',
    select: 2,
    q: {
      en: 'A law firm uses S3 Object Lock. Every document version needs a fixed minimum retention period. During litigation, selected versions must remain protected even after that period ends, until legal staff explicitly release them. Which controls should the firm combine? (Select TWO.)',
      id: 'Firma hukum memakai S3 Object Lock. Setiap versi dokumen butuh masa retensi minimum tetap. Selama sengketa, versi tertentu harus tetap terlindungi setelah masa itu habis sampai tim hukum mencabut perlindungan secara eksplisit. Kontrol mana yang perlu digabungkan? (Pilih DUA.)'
    },
    options: [
      { en: 'Default retention for new versions', id: 'Retensi default untuk versi baru' },
      { en: 'Expiration of noncurrent versions', id: 'Kedaluwarsa versi lama' },
      { en: 'MFA Delete for permanent deletions', id: 'MFA Delete untuk penghapusan permanen' },
      { en: 'Cross-Region Replication of all versions', id: 'Replikasi semua versi lintas Region' },
      { en: 'Legal holds on disputed versions', id: 'Legal hold pada versi yang disengketakan' }
    ],
    answer: [0, 4],
    why: {
      en: 'Retention sets the normal deadline. An independent legal hold has no expiry and remains until an authorized user removes it.',
      id: 'Retensi menetapkan batas waktu biasa. Legal hold berdiri sendiri tanpa tanggal akhir sampai pengguna berizin mencabutnya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Expiration schedules removal.', id: 'Kedaluwarsa menjadwalkan penghapusan.' },
      { en: 'MFA adds authentication without a litigation hold.', id: 'MFA menambah autentikasi tanpa menahan dokumen sengketa.' },
      { en: 'Replication creates copies without defining the required holds.', id: 'Replikasi membuat salinan tanpa menetapkan penahanan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['fixed minimum', 'minimum tetap', 'Retensi'],
      ['explicitly release', 'mencabut perlindungan secara eksplisit', 'Legal hold']
    ],
    tip: {
      en: 'Separate the calendar deadline from the legal release.',
      id: 'Bedakan batas tanggal dari pencabutan oleh tim hukum.'
    }
  },
  {
    id: 'saa-m03',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html',
    select: 2,
    q: {
      en: 'Analysts use Athena through Lake Formation. They should see sales for their country only and must never see the customer email field. The team will grant SELECT through one data filter on a shared table. Which settings should it include? (Select TWO.)',
      id: 'Analis memakai Athena lewat Lake Formation. Mereka hanya boleh melihat penjualan negaranya dan tidak boleh melihat kolom email pelanggan. Tim akan memberi SELECT lewat satu filter data di tabel bersama. Pengaturan mana yang perlu disertakan? (Pilih DUA.)'
    },
    options: [
      { en: 'Include every column in the table.', id: 'Sertakan semua kolom tabel.' },
      { en: 'Exclude the country column from results.', id: 'Keluarkan kolom negara dari hasil.' },
      { en: 'Filter rows by assigned country.', id: 'Gunakan ekspresi baris sesuai negara yang ditugaskan.' },
      { en: 'Exclude the customer email column.', id: 'Keluarkan kolom email pelanggan.' },
      { en: 'Allow all rows in the shared table.', id: 'Izinkan semua baris di tabel bersama.' }
    ],
    answer: [2, 3],
    why: {
      en: 'A row expression restricts records. Column exclusion hides the email field on the records that remain.',
      id: 'Ekspresi baris membatasi record. Pengecualian kolom menyembunyikan email pada record yang tersisa.'
    },
    wrong: [
      { en: 'This exposes email.', id: 'Ini menampilkan email.' },
      { en: 'Hiding the country leaves other countries\' records visible.', id: 'Menyembunyikan negara masih menampilkan record negara lain.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'This removes geographic restrictions.', id: 'Ini menghilangkan batasan wilayah.' }
    ],
    keywords: [
      ['their country only', 'hanya boleh melihat penjualan negaranya', 'Filter baris'],
      ['email field', 'kolom email', 'Filter kolom']
    ],
    tip: {
      en: 'Decide which rows survive and which columns appear.',
      id: 'Tentukan baris yang lolos dan kolom yang tampil.'
    }
  },
  {
    id: 'saa-m04',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html',
    select: 2,
    q: {
      en: 'Developers can launch EC2 instances. A preconfigured instance profile contains an approved role that already trusts EC2. Developers must be able to pass only that role, and only to EC2. Which elements should the administrator combine in the developers\' policy? (Select TWO.)',
      id: 'Developer bisa meluncurkan instance EC2. Instance profile yang tersedia memuat role resmi yang sudah memercayai EC2. Developer hanya boleh meneruskan role itu dan hanya ke EC2. Elemen mana yang harus digabungkan di policy developer? (Pilih DUA.)'
    },
    options: [
      { en: 'Allow sts:AssumeRole on the approved role.', id: 'Izinkan sts:AssumeRole pada role resmi.' },
      { en: 'Allow iam:PassRole on the approved role ARN.', id: 'Izinkan iam:PassRole pada ARN role resmi.' },
      { en: 'Restrict iam:PassedToService to ec2.amazonaws.com.', id: 'Batasi iam:PassedToService ke ec2.amazonaws.com.' },
      { en: 'Allow iam:UpdateAssumeRolePolicy on the instance role.', id: 'Izinkan iam:UpdateAssumeRolePolicy pada role instance.' },
      { en: 'Allow iam:PassRole on every role in the account.', id: 'Izinkan iam:PassRole pada semua role di akun.' }
    ],
    answer: [1, 2],
    why: {
      en: 'Scope PassRole to the allowed ARN and use PassedToService to limit the receiving service.',
      id: 'Batasi PassRole ke ARN yang diizinkan dan pakai PassedToService untuk membatasi layanan penerima.'
    },
    wrong: [
      { en: 'Assuming the role gives developers a session themselves.', id: 'Mengambil role memberi developer sesi sendiri.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'Editing trust would expand developer privileges.', id: 'Mengedit trust memperluas hak developer.' },
      { en: 'A wildcard permits unrelated roles.', id: 'Wildcard mengizinkan role lain.' }
    ],
    keywords: [
      ['only that role', 'hanya boleh meneruskan role itu', 'Batasi ARN'],
      ['only to EC2', 'hanya ke EC2', 'Batasi layanan']
    ],
    tip: {
      en: 'Check both the role and its recipient.',
      id: 'Cek role dan penerimanya.'
    }
  },
  {
    id: 'saa-m05',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html',
    select: 2,
    q: {
      en: 'A contact center archives English voice messages as searchable text. After a human writes a reply, the system must read that reply aloud to the caller. The team wants managed APIs for both conversions without training models. Which services should it use? (Select TWO.)',
      id: 'Pusat kontak mengarsipkan pesan suara bahasa Inggris sebagai teks yang bisa dicari. Setelah petugas menulis balasan, sistem harus membacakan balasan itu kepada penelepon. Tim ingin API terkelola untuk kedua konversi tanpa melatih model. Layanan mana yang sesuai? (Pilih DUA.)'
    },
    options: [
      { en: 'Amazon Transcribe', id: 'Amazon Transcribe' },
      { en: 'Amazon Comprehend', id: 'Amazon Comprehend' },
      { en: 'Amazon Textract', id: 'Amazon Textract' },
      { en: 'Amazon Polly', id: 'Amazon Polly' },
      { en: 'Amazon Translate', id: 'Amazon Translate' }
    ],
    answer: [0, 3],
    why: {
      en: 'Transcribe turns recorded speech into text. Polly synthesizes speech from the written response.',
      id: 'Transcribe mengubah rekaman ucapan ke teks. Polly menyuarakan balasan tertulis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Comprehend analyzes existing text.', id: 'Comprehend menganalisis teks yang sudah ada.' },
      { en: 'Textract reads documents.', id: 'Textract membaca dokumen.' },
      { en: '', id: '' },
      { en: 'Translate changes languages.', id: 'Translate mengubah bahasa.' }
    ],
    keywords: [
      ['voice messages', 'pesan suara', 'Suara ke teks'],
      ['read that reply aloud', 'membacakan balasan', 'Teks ke suara']
    ],
    tip: {
      en: 'Follow the direction of each conversion.',
      id: 'Ikuti arah tiap konversi.'
    }
  },
  {
    id: 'saa-m06',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/amazon-mq-broker-architecture.html',
    select: 2,
    q: {
      en: 'An application uses Amazon MQ for ActiveMQ. It must reconnect after losing the broker\'s AZ without an operator changing the client configuration. Which deployment and connection choices should the team make to support automatic failover? (Select TWO.)',
      id: 'Aplikasi memakai Amazon MQ for ActiveMQ. Aplikasi harus terhubung kembali saat AZ broker gagal tanpa operator mengubah konfigurasi klien. Pilihan deployment dan koneksi mana yang mendukung failover otomatis? (Pilih DUA.)'
    },
    options: [
      { en: 'Run one broker with EBS storage.', id: 'Jalankan satu broker dengan storage EBS.' },
      { en: 'Connect to the first wire endpoint only.', id: 'Hubungkan hanya ke endpoint protokol pertama.' },
      { en: 'Deploy an active/standby broker pair.', id: 'Pasang pasangan broker active/standby.' },
      { en: 'Run one broker backed by Regional EFS.', id: 'Jalankan satu broker dengan EFS Regional.' },
      { en: 'Configure failover transport with both endpoints.', id: 'Atur failover transport dengan kedua endpoint.' }
    ],
    answer: [2, 4],
    why: {
      en: 'The brokers occupy different AZs. The client can reconnect to whichever endpoint becomes active after failover.',
      id: 'Broker berada di AZ berbeda. Klien dapat tersambung ke endpoint yang menjadi aktif setelah failover.'
    },
    wrong: [
      { en: 'One broker leaves a single point of failure.', id: 'Satu broker menjadi titik kegagalan tunggal.' },
      { en: 'The alternate endpoint would be missing.', id: 'Endpoint alternatif tidak tersedia di klien.' },
      { en: '', id: '' },
      { en: 'Durable storage does not create a standby broker.', id: 'Storage tahan gangguan tidak membuat broker standby.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['broker\'s AZ', 'AZ broker', 'Pasangan lintas AZ'],
      ['reconnect', 'terhubung kembali', 'Kedua endpoint']
    ],
    tip: {
      en: 'Check client recovery as well as broker redundancy.',
      id: 'Cek pemulihan klien selain redundansi broker.'
    }
  },
  {
    id: 'saa-m07',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html',
    select: 2,
    q: {
      en: 'An X-Ray trace ends at a service boundary. The next instrumented service starts an unrelated trace, and the time spent calling a third-party HTTP API is hidden inside its total duration. Which changes expose the entire request path and the downstream timing? (Select TWO.)',
      id: 'Trace X-Ray berakhir di batas layanan. Layanan berikutnya yang sudah diinstrumentasi memulai trace terpisah dan waktu panggilan API HTTP pihak ketiga tersembunyi di durasi total. Perubahan mana yang menampilkan jalur permintaan utuh dan waktu panggilan hilir? (Pilih DUA.)'
    },
    options: [
      { en: 'Propagate the tracing header between services.', id: 'Teruskan header tracing antarlayanan.' },
      { en: 'Record a subsegment for the external HTTP call.', id: 'Catat subsegment untuk panggilan HTTP eksternal.' },
      { en: 'Increase sampling for the incoming API requests.', id: 'Tingkatkan sampling untuk permintaan API masuk.' },
      { en: 'Assign a fresh trace ID at each service boundary.', id: 'Berikan ID trace baru di tiap batas layanan.' },
      { en: 'Add a deployment version annotation to each segment.', id: 'Tambahkan anotasi versi deployment di tiap segment.' }
    ],
    answer: [0, 1],
    why: {
      en: 'A shared trace ID links service segments. A subsegment measures the individual outbound call.',
      id: 'ID trace bersama menghubungkan segment layanan. Subsegment mengukur tiap panggilan keluar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'Sampling captures more requests without joining them.', id: 'Sampling merekam lebih banyak permintaan tanpa menyambungkannya.' },
      { en: 'Fresh IDs split the path.', id: 'ID baru memisahkan jalur.' },
      { en: 'Version metadata helps filtering but adds no timings.', id: 'Metadata versi membantu filter tanpa menambah pengukuran waktu.' }
    ],
    keywords: [
      ['unrelated trace', 'trace terpisah', 'Teruskan konteks'],
      ['downstream timing', 'waktu panggilan hilir', 'Subsegment']
    ],
    tip: {
      en: 'Connect traces first, then measure the call inside the service.',
      id: 'Hubungkan trace lalu ukur panggilan di dalam layanan.'
    }
  },
  {
    id: 'saa-m08',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/appsync/latest/devguide/security-authz.html',
    select: 2,
    q: {
      en: 'An AppSync GraphQL API serves two clients. Mobile users present tokens from an existing Amazon Cognito user pool. Backend jobs sign requests using their execution roles. Which native authorization modes directly validate these two credential types without a custom authorizer? (Select TWO.)',
      id: 'API GraphQL AppSync melayani dua klien. Pengguna mobile membawa token user pool Amazon Cognito yang ada. Job backend menandatangani permintaan memakai execution role. Mode otorisasi bawaan mana yang langsung memvalidasi kedua jenis kredensial tanpa authorizer kustom? (Pilih DUA.)'
    },
    options: [
      { en: 'API_KEY', id: 'API_KEY' },
      { en: 'AWS_IAM', id: 'AWS_IAM' },
      { en: 'AWS_LAMBDA', id: 'AWS_LAMBDA' },
      { en: 'Cognito identity pool federation', id: 'Federasi identity pool Cognito' },
      { en: 'AMAZON_COGNITO_USER_POOLS', id: 'AMAZON_COGNITO_USER_POOLS' }
    ],
    answer: [1, 4],
    why: {
      en: 'Use the native user pool mode for mobile tokens and IAM authorization for requests signed by backend roles.',
      id: 'Pakai mode user pool bawaan untuk token mobile dan otorisasi IAM untuk permintaan bertanda tangan role backend.'
    },
    wrong: [
      { en: 'An API key does not validate either identity.', id: 'API key tidak memvalidasi kedua identitas.' },
      { en: '', id: '' },
      { en: 'Lambda requires custom authorization code.', id: 'Lambda memerlukan kode otorisasi kustom.' },
      { en: 'Identity pools exchange tokens for credentials, outside AppSync authorization.', id: 'Identity pool menukar token dengan kredensial di luar otorisasi AppSync.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['user pool', 'user pool', 'Mode Cognito'],
      ['execution roles', 'execution role', 'IAM']
    ],
    tip: {
      en: 'Match the authorization mode to each credential.',
      id: 'Cocokkan mode otorisasi dengan tiap kredensial.'
    }
  },
  {
    id: 'saa-m09',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/batch/latest/userguide/job_dependencies.html',
    select: 2,
    q: {
      en: 'Two AWS Batch preprocessing jobs produce independent files. A merge job must wait until both succeed and must fail automatically if either prerequisite fails. The team will use native job dependencies. Which actions implement this design? (Select TWO.)',
      id: 'Dua job praproses AWS Batch menghasilkan file terpisah. Job penggabungan harus menunggu keduanya sukses dan otomatis gagal bila salah satu prasyarat gagal. Tim memakai dependensi job bawaan. Tindakan mana yang menerapkan desain ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Capture both preprocessing job IDs after submission.', id: 'Catat kedua ID job praproses setelah dikirim.' },
      { en: 'Assign the merge job a lower queue priority.', id: 'Beri job penggabungan prioritas antrean lebih rendah.' },
      { en: 'List both IDs as dependencies of the merge job.', id: 'Masukkan kedua ID sebagai dependensi job penggabungan.' },
      { en: 'Set a timeout equal to the expected preprocessing time.', id: 'Atur timeout sesuai perkiraan waktu praproses.' },
      { en: 'Give all jobs the same job definition revision.', id: 'Beri semua job revisi definisi job yang sama.' }
    ],
    answer: [0, 2],
    why: {
      en: 'Batch evaluates the supplied job IDs before the merge can run. Failure of either dependency fails the dependent job.',
      id: 'Batch memeriksa ID job yang diberikan sebelum penggabungan berjalan. Jika satu dependensi gagal, job penggabungan ikut gagal.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Priority affects scheduling order without checking success.', id: 'Prioritas mengatur urutan tanpa memeriksa keberhasilan.' },
      { en: '', id: '' },
      { en: 'A timeout limits runtime, not prerequisites.', id: 'Timeout membatasi durasi, bukan prasyarat.' },
      { en: 'A shared definition describes execution settings.', id: 'Definisi bersama menjelaskan pengaturan eksekusi.' }
    ],
    keywords: [
      ['both succeed', 'keduanya sukses', 'Dua dependensi'],
      ['merge job', 'Job penggabungan', 'Job yang menunggu']
    ],
    tip: {
      en: 'Dependencies refer to submitted jobs rather than definitions.',
      id: 'Dependensi merujuk ke job yang dikirim, bukan definisi.'
    }
  },
  {
    id: 'saa-m10',
    domain: 3,
    task: '3.5',
    source: 'https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html',
    select: 2,
    q: {
      en: 'A company is moving Kafka producers and consumers to AWS. It needs a managed cluster that scales without broker sizing and a managed way to run Kafka connectors between the cluster and external data stores. Which components meet these requirements? (Select TWO.)',
      id: 'Perusahaan memindahkan produsen dan konsumen Kafka ke AWS. Tim perlu cluster terkelola yang menyesuaikan kapasitas tanpa menentukan ukuran broker serta cara terkelola menjalankan konektor Kafka antara cluster dan penyimpanan eksternal. Komponen mana yang sesuai? (Pilih DUA.)'
    },
    options: [
      { en: 'Amazon MSK Provisioned', id: 'Amazon MSK Provisioned' },
      { en: 'Amazon MSK Replicator', id: 'Amazon MSK Replicator' },
      { en: 'Amazon Kinesis Data Streams', id: 'Amazon Kinesis Data Streams' },
      { en: 'Amazon MSK Serverless', id: 'Amazon MSK Serverless' },
      { en: 'Amazon MSK Connect', id: 'Amazon MSK Connect' }
    ],
    answer: [3, 4],
    why: {
      en: 'MSK Serverless manages cluster capacity. MSK Connect runs Kafka Connect workloads for sources and sinks.',
      id: 'MSK Serverless mengelola kapasitas cluster. MSK Connect menjalankan Kafka Connect untuk sumber dan tujuan data.'
    },
    wrong: [
      { en: 'Provisioned clusters require broker capacity decisions.', id: 'Cluster provisioned perlu keputusan kapasitas broker.' },
      { en: 'Replicator copies between Kafka clusters.', id: 'Replicator menyalin antarcluster Kafka.' },
      { en: 'Kinesis Data Streams has a different streaming API.', id: 'Kinesis Data Streams memakai API streaming berbeda.' },
      { en: '', id: '' },
      { en: '', id: '' }
    ],
    keywords: [
      ['without broker sizing', 'tanpa menentukan ukuran broker', 'Serverless'],
      ['external data stores', 'penyimpanan eksternal', 'Konektor']
    ],
    tip: {
      en: 'Choose cluster capacity management and integration separately.',
      id: 'Pilih pengelolaan kapasitas cluster dan integrasi secara terpisah.'
    }
  },
  {
    id: 'saa-m11',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/cur/latest/userguide/cur-query-athena.html',
    select: 2,
    q: {
      en: 'A finance team has selected the legacy AWS Cost and Usage Report integration for Athena. It wants to query reports in place without a warehouse. Which storage destination and file format should it choose for this integration? (Select TWO.)',
      id: 'Tim keuangan memilih integrasi AWS Cost and Usage Report klasik dengan Athena. Tim ingin melakukan query langsung tanpa warehouse. Tujuan penyimpanan dan format file mana yang harus dipilih untuk integrasi ini? (Pilih DUA.)'
    },
    options: [
      { en: 'An Amazon EFS file system', id: 'File system Amazon EFS' },
      { en: 'An Amazon S3 bucket', id: 'Bucket Amazon S3' },
      { en: 'Gzip-compressed CSV files', id: 'File CSV terkompresi gzip' },
      { en: 'Apache Parquet files', id: 'File Apache Parquet' },
      { en: 'ZIP-compressed CSV files', id: 'File CSV terkompresi ZIP' }
    ],
    answer: [1, 3],
    why: {
      en: 'The built-in CUR integration for Athena writes Parquet data to S3. Athena can query those files directly.',
      id: 'Integrasi CUR bawaan untuk Athena menulis data Parquet ke S3. Athena bisa langsung melakukan query pada file itu.'
    },
    wrong: [
      { en: 'EFS is outside the report delivery path.', id: 'EFS di luar jalur pengiriman laporan.' },
      { en: '', id: '' },
      { en: 'Athena can read CSV generally, but this integration uses Parquet.', id: 'Athena secara umum bisa membaca CSV, tapi integrasi ini memakai Parquet.' },
      { en: '', id: '' },
      { en: 'ZIP delivery is a separate export choice.', id: 'Pengiriman ZIP adalah pilihan ekspor lain.' }
    ],
    keywords: [
      ['in place', 'langsung', 'Baca di S3'],
      ['integration for Athena', 'integrasi AWS Cost and Usage Report klasik dengan Athena', 'Parquet']
    ],
    tip: {
      en: 'Check the specific export integration before choosing a format.',
      id: 'Cek integrasi ekspor sebelum memilih format.'
    }
  },
  {
    id: 'saa-m12',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html',
    select: 2,
    q: {
      en: 'A lab is launching supported EC2 instances with hibernation enabled to reduce idle compute costs. The team has selected a compatible AMI and instance type. Which root volume settings are required to preserve the running state securely? (Select TWO.)',
      id: 'Lab meluncurkan instance EC2 yang mendukung hibernasi dengan fitur itu aktif untuk mengurangi biaya compute menganggur. Tim sudah memilih AMI dan tipe instance yang sesuai. Pengaturan volume root mana yang wajib untuk menyimpan kondisi berjalan dengan aman? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable encryption on the EBS root volume.', id: 'Aktifkan enkripsi volume root EBS.' },
      { en: 'Use only Provisioned IOPS SSD root volumes.', id: 'Gunakan hanya volume root SSD Provisioned IOPS.' },
      { en: 'Allocate a second volume for the memory image.', id: 'Sediakan volume kedua untuk salinan memori.' },
      { en: 'Use an instance store device as the root disk.', id: 'Pakai instance store sebagai disk root.' },
      { en: 'Size the root for RAM contents plus normal disk usage.', id: 'Siapkan kapasitas root untuk isi RAM dan pemakaian disk biasa.' }
    ],
    answer: [0, 4],
    why: {
      en: 'Hibernation persists memory on the encrypted EBS root volume, which needs room for RAM in addition to the operating system and data.',
      id: 'Hibernasi menyimpan memori di volume root EBS terenkripsi. Kapasitasnya harus cukup untuk RAM, sistem operasi dan data.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Supported general purpose SSDs also work.', id: 'SSD serbaguna yang didukung juga bisa dipakai.' },
      { en: 'An extra disk does not provide space on the root volume.', id: 'Disk tambahan tidak memberi ruang di volume root.' },
      { en: 'Instance store is ephemeral.', id: 'Instance store bersifat sementara.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['hibernation', 'hibernasi', 'Simpan RAM'],
      ['securely', 'aman', 'Enkripsi']
    ],
    tip: {
      en: 'Budget root space for memory and disk contents together.',
      id: 'Hitung ruang root untuk isi memori dan disk sekaligus.'
    }
  }
];
