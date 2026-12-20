/* AWS Certified Solutions Architect - Associate (SAA-C03) - Original Bilingual Practice Question Bank */
window.SAA_QUESTIONS = [
  // ===================== DOMAIN 1: Design Secure Architectures (40 questions) =====================
  {
    id: 'saa-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An IAM user belongs to a group with an attached policy allowing s3:* on all buckets. The target Amazon S3 bucket also has a bucket policy that explicitly denies s3:DeleteObject for all principals except the security admin role. What happens when this IAM user tries to delete an object in that bucket?',
      id: 'Seorang IAM user tergabung dalam grup dengan policy yang mengizinkan s3:* ke semua bucket. Bucket Amazon S3 target juga memiliki bucket policy yang secara eksplisit menolak s3:DeleteObject untuk semua principal kecuali role admin keamanan. Apa yang terjadi saat IAM user ini mencoba menghapus objek di bucket tersebut?'
    },
    options: [
      { en: 'The request is denied because an explicit deny in any applicable policy always overrides any allow.', id: 'Permintaan ditolak karena explicit deny di policy mana pun yang berlaku selalu mengalahkan semua allow.' },
      { en: 'The request succeeds because identity-based policies take precedence over resource-based policies within the same account.', id: 'Permintaan berhasil karena identity-based policy lebih diprioritaskan daripada resource-based policy dalam satu akun.' },
      { en: 'The request succeeds because the s3:* wildcard action overrides a specific action deny.', id: 'Permintaan berhasil karena wildcard s3:* menimpa larangan untuk satu aksi spesifik.' },
      { en: 'The request prompts the user for MFA before allowing the object deletion.', id: 'Permintaan akan menanyakan MFA kepada user sebelum mengizinkan penghapusan objek.' }
    ],
    answer: 0,
    why: {
      en: 'In AWS IAM policy evaluation logic, all requests are implicitly denied by default, an explicit allow permits the action, and an explicit deny anywhere (identity policy, resource policy, SCP, or permissions boundary) always wins.',
      id: 'Dalam logika evaluasi policy AWS IAM, semua permintaan ditolak secara implisit secara default, allow mengizinkan aksi, dan explicit deny di mana pun (identity policy, resource policy, SCP, atau permissions boundary) selalu menang.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Identity-based policies never override an explicit deny in a resource-based policy.', id: 'Identity-based policy tidak pernah bisa mengalahkan explicit deny di resource-based policy.' },
      { en: 'Wildcard allows do not take precedence over explicit denies.', id: 'Allow dengan wildcard tidak mengalahkan explicit deny.' },
      { en: 'AWS IAM does not automatically prompt for MFA unless an explicit condition requires it, and even then MFA would not bypass an explicit deny.', id: 'AWS IAM tidak otomatis meminta MFA, dan MFA tetap tidak bisa menembus explicit deny.' }
    ],
    keywords: [
      ['explicitly denies s3:DeleteObject', 'penolakan eksplisit di bucket policy', 'Explicit Deny selalu menang atas Allow mana pun'],
      ['allowing s3:*', 'izin penuh di identity policy', 'Tetap kalah oleh Explicit Deny']
    ],
    tip: {
      en: 'IAM evaluation rule #1: Explicit Deny ALWAYS wins over any Allow.',
      id: 'Aturan evaluasi IAM #1: Explicit Deny SELALU menang atas Allow mana pun.'
    }
  },
  {
    id: 'saa-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A company uses AWS Organizations with 25 member accounts and wants to prevent every account from launching EC2 instances outside eu-central-1. A solutions architect attaches a Service Control Policy (SCP) to the Root OU denying ec2:RunInstances when aws:RequestedRegion is not eu-central-1. Which statement accurately describes the effect of this SCP?',
      id: 'Sebuah perusahaan memakai AWS Organizations dengan 25 member account dan ingin mencegah semua akun menjalankan EC2 di luar eu-central-1. Solutions architect memasang Service Control Policy (SCP) di Root OU yang menolak ec2:RunInstances bila aws:RequestedRegion bukan eu-central-1. Pernyataan mana yang akurat tentang dampak SCP ini?'
    },
    options: [
      { en: 'It blocks EC2 launches outside eu-central-1 in all member accounts and the management account, and automatically grants EC2 launch permissions in eu-central-1.', id: 'Memblokir peluncuran EC2 di luar eu-central-1 di semua member account dan management account, serta otomatis memberi izin launch EC2 di eu-central-1.' },
      { en: 'It blocks EC2 launches outside eu-central-1 in all member accounts, does not affect the management account, and does not grant any permissions by itself.', id: 'Memblokir peluncuran EC2 di luar eu-central-1 di semua member account, tidak memengaruhi management account, dan tidak memberikan izin apa pun dengan sendirinya.' },
      { en: 'It applies only to IAM users in member accounts, while IAM roles and root users in member accounts remain unaffected.', id: 'Hanya berlaku untuk IAM user di member account, sedangkan IAM role dan root user di member account tidak terdampak.' },
      { en: 'It replaces the need for IAM identity policies in member accounts for all EC2 actions.', id: 'Menggantikan kebutuhan IAM identity policy di member account untuk seluruh aksi EC2.' }
    ],
    answer: 1,
    why: {
      en: 'SCPs act purely as maximum permission guardrails for member accounts (including member account root users and roles). They never grant permissions on their own and never apply to the Organizations management account.',
      id: 'SCP murni berfungsi sebagai batas izin maksimum (guardrail) untuk member account (termasuk root user dan role di member account). SCP tidak pernah memberi izin dan tidak berlaku bagi management account.'
    },
    wrong: [
      { en: 'SCPs do not restrict the management account and never grant permissions.', id: 'SCP tidak membatasi management account dan tidak pernah memberi izin.' },
      { en: '', id: '' },
      { en: 'SCPs restrict IAM users, IAM roles, and even the root user inside member accounts.', id: 'SCP membatasi IAM user, IAM role, bahkan root user di dalam member account.' },
      { en: 'Principals still require explicit IAM allow policies because SCPs only define boundaries.', id: 'Principal tetap memerlukan IAM allow policy karena SCP hanya menentukan batas.' }
    ],
    keywords: [
      ['Service Control Policy (SCP)', 'guardrail lintas akun Organizations', 'Tidak memberi izin & tidak kena management account'],
      ['aws:RequestedRegion', 'pembatasan Region', 'Efektif membatasi semua member account']
    ],
    tip: {
      en: 'SCPs NEVER grant permissions and NEVER affect the management account.',
      id: 'SCP TIDAK PERNAH memberi izin dan TIDAK memengaruhi management account.'
    }
  },
  {
    id: 'saa-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A SaaS security vendor needs read-only access to audit Amazon S3 bucket configurations in a company AWS account. The company must grant temporary, least-privilege cross-account access while preventing the confused deputy problem. Which approach should a solutions architect recommend?',
      id: 'Sebuah vendor keamanan SaaS memerlukan akses read-only untuk mengaudit konfigurasi bucket Amazon S3 di akun AWS perusahaan. Perusahaan harus memberikan akses lintas akun sementara dengan prinsip least-privilege sekaligus mencegah masalah confused deputy. Pendekatan mana yang harus direkomendasikan?'
    },
    options: [
      { en: 'Create a dedicated IAM user with ReadOnlyAccess and send its access key ID and secret access key to the vendor over encrypted email.', id: 'Buat IAM user khusus dengan ReadOnlyAccess lalu kirim access key ID dan secret access key ke vendor lewat email terenkripsi.' },
      { en: 'Make the S3 buckets publicly readable and restrict access using a bucket policy with the vendor office IP address.', id: 'Buat bucket S3 bisa dibaca publik lalu batasi akses dengan bucket policy berisi alamat IP kantor vendor.' },
      { en: 'Create an IAM role with least-privilege S3 read permissions, configure its trust policy for the vendor AWS account with an ExternalId condition, and have the vendor call AWS STS AssumeRole.', id: 'Buat IAM role dengan izin baca S3 least-privilege, atur trust policy untuk akun AWS vendor disertai kondisi ExternalId, lalu biarkan vendor memanggil AWS STS AssumeRole.' },
      { en: 'Share the company AWS account root credentials with the vendor and rotate the password after the audit.', id: 'Bagikan kredensial root akun AWS perusahaan ke vendor lalu ganti password setelah audit selesai.' }
    ],
    answer: 2,
    why: {
      en: 'Cross-account access for third parties should always use an IAM role assumed via AWS STS AssumeRole with temporary credentials and an ExternalId condition in the trust policy to prevent the confused deputy attack.',
      id: 'Akses lintas akun untuk pihak ketiga harus selalu memakai IAM role yang di-assume lewat AWS STS AssumeRole dengan kredensial sementara serta kondisi ExternalId pada trust policy untuk mencegah serangan confused deputy.'
    },
    wrong: [
      { en: 'Long-term IAM user access keys violate best practices and are hard to audit and rotate safely across organizations.', id: 'Access key IAM user jangka panjang melanggar best practice dan berisiko bila dibagikan ke pihak luar.' },
      { en: 'Public bucket configurations are insecure and do not work well with dynamic cloud IPs.', id: 'Membuat bucket publik berisiko tinggi dan tidak andal karena IP vendor cloud bisa berubah.' },
      { en: '', id: '' },
      { en: 'Root credentials must never be shared under any circumstances.', id: 'Kredensial root tidak boleh pernah dibagikan dalam kondisi apa pun.' }
    ],
    keywords: [
      ['cross-account access', 'akses lintas akun sementara', 'Gunakan IAM Role + AWS STS AssumeRole'],
      ['confused deputy problem', 'serangan pihak ketiga lintas akun', 'Wajib tambahkan ExternalId di trust policy']
    ],
    tip: {
      en: 'Third-party cross-account access → IAM Role + STS AssumeRole + ExternalId',
      id: 'Akses lintas akun pihak ketiga → IAM Role + STS AssumeRole + ExternalId'
    }
  },
  {
    id: 'saa-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An enterprise has 40 AWS accounts managed in AWS Organizations and uses Okta as its corporate identity provider. The company wants engineers to sign in once with their corporate credentials and access assigned AWS accounts based on job function with the LEAST operational overhead. What should a solutions architect configure?',
      id: 'Sebuah perusahaan memiliki 40 akun AWS yang dikelola di AWS Organizations dan memakai Okta sebagai identity provider korporat. Perusahaan ingin para engineer login sekali dengan kredensial kantor lalu mengakses akun AWS sesuai peran kerjanya dengan beban operasional PALING kecil. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Create identical IAM users in all 40 AWS accounts and sync passwords nightly using a Lambda script.', id: 'Buat IAM user yang sama di seluruh 40 akun AWS lalu sinkronkan password tiap malam dengan skrip Lambda.' },
      { en: 'Configure Amazon Cognito User Pools in each account and link them to Okta via OIDC.', id: 'Konfigurasikan Amazon Cognito User Pools di setiap akun lalu hubungkan ke Okta lewat OIDC.' },
      { en: 'Set up an individual SAML 2.0 identity provider manually inside each of the 40 AWS accounts.', id: 'Siapkan SAML 2.0 identity provider secara manual di masing-masing dari 40 akun AWS.' },
      { en: 'Enable AWS IAM Identity Center, connect Okta as the external identity source, and assign permission sets to groups across accounts.', id: 'Aktifkan AWS IAM Identity Center, hubungkan Okta sebagai sumber identitas eksternal, lalu tetapkan permission sets ke grup lintas akun.' }
    ],
    answer: 3,
    why: {
      en: 'AWS IAM Identity Center is the recommended centralized workforce SSO service for AWS Organizations. Connecting Okta once via SAML/SCIM and mapping groups to permission sets eliminates per-account IAM user or SAML maintenance.',
      id: 'AWS IAM Identity Center adalah layanan SSO terpusat rekomendasi AWS untuk karyawan di AWS Organizations. Menghubungkan Okta sekali saja dan memetakan grup ke permission sets menghapus repotnya mengelola user atau SAML di tiap akun.'
    },
    wrong: [
      { en: 'Creating IAM users across 40 accounts creates credential sprawl and heavy ongoing maintenance.', id: 'Membuat IAM user di 40 akun memicu kebocoran kredensial dan beban pengelolaan besar.' },
      { en: 'Amazon Cognito is designed for external web and mobile application end-users, not workforce AWS console SSO.', id: 'Amazon Cognito dirancang untuk pengguna akhir aplikasi web/mobile, bukan SSO karyawan ke konsol AWS.' },
      { en: 'Managing separate IAM SAML providers in 40 accounts creates unnecessary operational overhead compared to IAM Identity Center.', id: 'Mengelola SAML provider manual di 40 akun jauh lebih merepotkan dibanding IAM Identity Center.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['40 AWS accounts managed in AWS Organizations', 'banyak akun di Organizations', 'Pemicu AWS IAM Identity Center'],
      ['sign in once with their corporate credentials', 'SSO karyawan korporat', 'IAM Identity Center + external IdP + permission sets']
    ],
    tip: {
      en: 'Workforce SSO across multiple AWS accounts → AWS IAM Identity Center (not Cognito)',
      id: 'SSO karyawan lintas banyak akun AWS → AWS IAM Identity Center (bukan Cognito)'
    }
  },
  {
    id: 'saa-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A company hosts its corporate Microsoft Active Directory on premises and has a strict policy prohibiting any user password hashes or directory data from being stored in the AWS Cloud. The company wants employees to authenticate to AWS Management Console and Amazon WorkSpaces using their existing on-premises AD accounts. Which AWS Directory Service option meets this requirement?',
      id: 'Sebuah perusahaan menjalankan Microsoft Active Directory korporat di on-premises dan punya aturan ketat yang melarang hash password atau data direktori disimpan di AWS Cloud. Perusahaan ingin karyawan login ke AWS Management Console dan Amazon WorkSpaces memakai akun AD on-premises yang ada. Opsi AWS Directory Service mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'AD Connector', id: 'AD Connector' },
      { en: 'AWS Managed Microsoft AD', id: 'AWS Managed Microsoft AD' },
      { en: 'Simple AD', id: 'Simple AD' },
      { en: 'Amazon Cognito User Pools', id: 'Amazon Cognito User Pools' }
    ],
    answer: 0,
    why: {
      en: 'AD Connector is a directory gateway/proxy that redirects authentication requests directly to the on-premises Active Directory over VPN or Direct Connect without caching or storing user credentials in AWS.',
      id: 'AD Connector adalah gateway/proxy direktori yang meneruskan permintaan autentikasi langsung ke Active Directory on-premises melalui VPN/Direct Connect tanpa menyimpan kredensial user di AWS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Managed Microsoft AD runs a full Active Directory domain inside AWS, which stores directory objects in AWS unless only used via trust—and adds cost when a simple proxy is required.', id: 'AWS Managed Microsoft AD menjalankan domain AD penuh di AWS dan lebih berat dibanding proxy sederhana bila semua data wajib tetap di on-premises.' },
      { en: 'Simple AD is a standalone Samba-based directory in AWS that does not proxy authentication to an existing on-premises AD.', id: 'Simple AD adalah direktori Samba berdiri sendiri di AWS yang tidak meneruskan autentikasi ke AD on-premises.' },
      { en: 'Amazon Cognito User Pools is for customer-facing web/mobile app authentication, not WorkSpaces/AD directory proxying.', id: 'Amazon Cognito User Pools untuk autentikasi aplikasi pelanggan, bukan proxy Active Directory.' }
    ],
    keywords: [
      ['prohibiting any user password hashes or directory data from being stored in the AWS Cloud', 'tidak boleh simpan data user di AWS', 'Gunakan AD Connector sebagai proxy'],
      ['existing on-premises AD accounts', 'autentikasi ke AD on-premises', 'AD Connector meneruskan auth langsung']
    ],
    tip: {
      en: 'Proxy auth to on-prem AD without storing users in AWS → AD Connector',
      id: 'Proxy auth ke AD on-premises tanpa simpan user di AWS → AD Connector'
    }
  },
  {
    id: 'saa-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A company is migrating .NET applications and Amazon RDS for SQL Server databases to AWS. The applications require Kerberos Windows Authentication, seamless domain-join for EC2 instances, and a two-way forest trust with the existing on-premises Active Directory. Which directory solution should the solutions architect choose?',
      id: 'Sebuah perusahaan memigrasikan aplikasi .NET dan database Amazon RDS for SQL Server ke AWS. Aplikasi membutuhkan Windows Authentication berbasis Kerberos, domain-join mulus untuk instance EC2, dan two-way forest trust dengan Active Directory on-premises yang ada. Solusi direktori mana yang harus dipilih?'
    },
    options: [
      { en: 'AD Connector deployed across two Availability Zones.', id: 'AD Connector yang di-deploy di dua Availability Zone.' },
      { en: 'AWS Managed Microsoft AD with a two-way forest trust to the on-premises Active Directory.', id: 'AWS Managed Microsoft AD dengan two-way forest trust ke Active Directory on-premises.' },
      { en: 'Simple AD connected over AWS Site-to-Site VPN.', id: 'Simple AD yang dihubungkan lewat AWS Site-to-Site VPN.' },
      { en: 'Amazon Cognito Identity Pools federated with SAML.', id: 'Amazon Cognito Identity Pools yang difederasi dengan SAML.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Managed Microsoft AD runs actual Microsoft Active Directory domain controllers in AWS, natively supporting RDS for SQL Server Windows Authentication, EC2 domain join, and forest trusts with on-premises AD.',
      id: 'AWS Managed Microsoft AD menjalankan domain controller Microsoft AD asli di AWS, mendukung langsung Windows Authentication RDS for SQL Server, domain-join EC2, dan forest trust dengan AD on-premises.'
    },
    wrong: [
      { en: 'AD Connector is only a proxy and does not support forest trusts or RDS for SQL Server Windows Authentication.', id: 'AD Connector hanya proxy dan tidak mendukung forest trust maupun Windows Authentication pada RDS SQL Server.' },
      { en: '', id: '' },
      { en: 'Simple AD does not support trust relationships with on-premises AD or RDS SQL Server integration.', id: 'Simple AD tidak mendukung trust relationship dengan AD on-premises atau integrasi RDS SQL Server.' },
      { en: 'Cognito Identity Pools issues temporary AWS IAM credentials for apps, not Active Directory Kerberos tickets.', id: 'Cognito Identity Pools menerbitkan kredensial IAM sementara, bukan tiket Kerberos Active Directory.' }
    ],
    keywords: [
      ['Amazon RDS for SQL Server', 'Windows Auth di RDS SQL Server', 'Wajib AWS Managed Microsoft AD'],
      ['two-way forest trust', 'trust dua arah dengan AD on-prem', 'Hanya didukung AWS Managed Microsoft AD']
    ],
    tip: {
      en: 'RDS SQL Server Windows Auth + AD forest trust → AWS Managed Microsoft AD',
      id: 'RDS SQL Server Windows Auth + forest trust AD → AWS Managed Microsoft AD'
    }
  },
  {
    id: 'saa-d1-07',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A startup just created a new AWS account for production workloads. A solutions architect must immediately apply AWS security best practices to the root user before handing access to the engineering team. Which set of actions should the architect take?',
      id: 'Sebuah startup baru saja membuat akun AWS baru untuk workload produksi. Solutions architect harus segera menerapkan praktik terbaik keamanan AWS pada root user sebelum menyerahkan akses ke tim engineering. Rangkaian aksi mana yang harus diambil?'
    },
    options: [
      { en: 'Create root access keys for CI/CD pipelines, enable MFA on the root user, and share the root email with lead engineers.', id: 'Buat root access keys untuk pipeline CI/CD, aktifkan MFA di root user, lalu bagikan email root ke lead engineer.' },
      { en: 'Delete the root user after creating an IAM Administrator user to prevent root login permanently.', id: 'Hapus root user setelah membuat IAM Administrator user agar login root tidak bisa dilakukan selamanya.' },
      { en: 'Enable MFA on the root user, do not create (or delete any existing) root access keys, and use IAM Identity Center or IAM roles for daily administration.', id: 'Aktifkan MFA pada root user, jangan buat (atau hapus) root access keys, dan gunakan IAM Identity Center atau IAM role untuk administrasi harian.' },
      { en: 'Attach an IAM inline policy to the root user restricting it to read-only access.', id: 'Pasang IAM inline policy ke root user yang membatasinya ke akses read-only.' }
    ],
    answer: 2,
    why: {
      en: 'AWS best practices require enabling MFA on the root user, removing/avoiding root access keys, locking away root credentials, and using IAM Identity Center or IAM roles for everyday administrative work.',
      id: 'Best practice AWS mewajibkan aktivasi MFA di root user, menghapus/tidak membuat root access key, menyimpan kredensial root rapat-rapat, serta memakai IAM Identity Center atau IAM role untuk tugas harian.'
    },
    wrong: [
      { en: 'Root access keys should never be created or used for automation, and root credentials should not be shared.', id: 'Root access key tidak boleh dibuat untuk otomasi dan kredensial root tidak boleh dibagikan.' },
      { en: 'An AWS account root user cannot be deleted without closing the entire AWS account.', id: 'Root user akun AWS tidak bisa dihapus tanpa menutup seluruh akun AWS tersebut.' },
      { en: '', id: '' },
      { en: 'IAM identity policies cannot be attached directly to the root user (only SCPs in member accounts can restrict it).', id: 'IAM policy tidak bisa dipasang langsung ke root user (hanya SCP di member account yang bisa membatasinya).' }
    ],
    keywords: [
      ['security best practices to the root user', 'amankan akun root', 'Aktifkan MFA, hapus access key, hindari pemakaian harian'],
      ['handing access to the engineering team', 'akses harian tim', 'Pakai IAM Identity Center atau IAM role']
    ],
    tip: {
      en: 'Root user rule: Enable MFA, NO access keys, lock it away, use IAM Identity Center/roles daily.',
      id: 'Aturan Root User: aktifkan MFA, TANPA access key, simpan aman, pakai IAM Identity Center/role sehari-hari.'
    }
  },
  {
    id: 'saa-d1-08',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An application in Account A needs to read objects from an Amazon S3 bucket in Account B while retaining its existing IAM permissions to write results to a DynamoDB table in Account A within the same API flow. Which cross-account access mechanism satisfies this with the LEAST complexity?',
      id: 'Sebuah aplikasi di Akun A perlu membaca objek dari bucket Amazon S3 di Akun B sambil tetap mempertahankan izin IAM miliknya untuk menulis hasil ke tabel DynamoDB di Akun A dalam satu alur API yang sama. Mekanisme akses lintas akun mana yang memenuhi ini dengan kompleksitas PALING rendah?'
    },
    options: [
      { en: 'Have the application assume an IAM role in Account B before every S3 read and then re-assume its Account A role for DynamoDB writes.', id: 'Buat aplikasi meng-assume IAM role di Akun B sebelum tiap baca S3 lalu meng-assume ulang role Akun A untuk menulis DynamoDB.' },
      { en: 'Copy the S3 bucket objects nightly from Account B to Account A using a scheduled Lambda function.', id: 'Salin objek S3 tiap malam dari Akun B ke Akun A memakai fungsi Lambda terjadwal.' },
      { en: 'Create an IAM user in Account B and store its static access keys in the Account A application.', id: 'Buat IAM user di Akun B lalu simpan access key statisnya di aplikasi Akun A.' },
      { en: 'Attach a resource-based S3 bucket policy in Account B granting read access to the Account A IAM role, and ensure the Account A IAM role policy also allows s3:GetObject on that bucket.', id: 'Pasang resource-based S3 bucket policy di Akun B yang memberi izin baca ke IAM role Akun A, serta pastikan policy IAM role Akun A juga mengizinkan s3:GetObject ke bucket tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'With an S3 resource-based bucket policy (plus matching allow in the caller IAM role), the principal in Account A keeps its original Account A permissions simultaneously without needing to call STS AssumeRole and juggle two credential sets.',
      id: 'Dengan S3 resource-based bucket policy (ditambah izin allow di IAM role pemanggil), principal di Akun A tetap memegang izin asli Akun A secara bersamaan tanpa perlu bolak-balik memanggil STS AssumeRole.'
    },
    wrong: [
      { en: 'Switching roles via AssumeRole drops the original Account A permissions during the session, forcing extra credential management.', id: 'Berpindah role lewat AssumeRole melepas izin Akun A pada sesi tersebut sehingga aplikasi harus mengelola dua set kredensial.' },
      { en: 'Duplicating data nightly adds storage cost, operational overhead, and stale data.', id: 'Menduplikasi data tiap malam menambah biaya storage, repot dirawat, dan data menjadi tidak real-time.' },
      { en: 'Static IAM user keys violate least-privilege security best practices.', id: 'Access key statis IAM user melanggar praktik keamanan terbaik AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['retaining its existing IAM permissions', 'tetap pegang izin Akun A bersamaan', 'Keunggulan resource-based policy dibanding AssumeRole'],
      ['Amazon S3 bucket in Account B', 'akses S3 lintas akun langsung', 'Bucket policy di Akun B + IAM allow di Akun A']
    ],
    tip: {
      en: 'Need original account permissions + cross-account S3/SQS access simultaneously → Resource-based policy.',
      id: 'Butuh izin akun asal + akses S3/SQS lintas akun bersamaan → Resource-based policy.'
    }
  },
  {
    id: 'saa-d1-09',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A fast-growing financial company expects to onboard 30 new product teams over the next year, each needing its own isolated AWS accounts for dev, staging, and production with pre-configured centralized logging, security guardrails, and standardized account provisioning. Which AWS service provides this multi-account landing zone with the LEAST effort?',
      id: 'Sebuah perusahaan keuangan yang berkembang pesat akan menambah 30 tim produk baru dalam setahun ke depan, masing-masing butuh akun AWS terpisah untuk dev, staging, dan produksi dengan logging terpusat, guardrail keamanan, dan provisioning akun terstandar. Layanan AWS mana yang menyediakan multi-account landing zone ini dengan usaha PALING sedikit?'
    },
    options: [
      { en: 'AWS Control Tower', id: 'AWS Control Tower' },
      { en: 'AWS IAM Access Analyzer', id: 'AWS IAM Access Analyzer' },
      { en: 'AWS CloudFormation single-account templates', id: 'Template AWS CloudFormation satu akun' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' }
    ],
    answer: 0,
    why: {
      en: 'AWS Control Tower automates setting up a secure multi-account landing zone on top of AWS Organizations, providing centralized logging/audit accounts, preventative and detective guardrails (SCPs & Config rules), and Account Factory for standardized account creation.',
      id: 'AWS Control Tower mengotomatisasi pembuatan multi-account landing zone aman di atas AWS Organizations, lengkap dengan akun log/audit terpusat, guardrail preventif/detektif (SCP & Config), serta Account Factory untuk membuat akun baru terstandar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'IAM Access Analyzer detects unintended external resource sharing but does not provision landing zones or accounts.', id: 'IAM Access Analyzer mendeteksi resource yang terbuka ke eksternal, bukan membangun landing zone multi-akun.' },
      { en: 'Single-account CloudFormation templates do not natively orchestrate multi-account guardrails and Account Factory workflows.', id: 'Template CloudFormation satu akun tidak otomatis menyediakan landing zone dan Account Factory.' },
      { en: 'GuardDuty is a threat detection service, not a multi-account provisioning platform.', id: 'GuardDuty adalah layanan deteksi ancaman, bukan platform provisioning multi-akun.' }
    ],
    keywords: [
      ['multi-account landing zone', 'fondasi multi-akun terstandar', 'Fungsi utama AWS Control Tower'],
      ['security guardrails, and standardized account provisioning', 'guardrail + Account Factory', 'Pilih AWS Control Tower']
    ],
    tip: {
      en: 'Quick multi-account landing zone + guardrails + Account Factory → AWS Control Tower',
      id: 'Multi-account landing zone cepat + guardrails + Account Factory → AWS Control Tower'
    }
  },
  {
    id: 'saa-d1-10',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An application running on Amazon EC2 instances currently reads AWS access keys from a local configuration file to put objects into an Amazon S3 bucket. During a security review, auditors flag the static credentials as a high-severity finding. What is the MOST secure way to fix this?',
      id: 'Sebuah aplikasi yang berjalan di instance Amazon EC2 saat ini membaca AWS access keys dari file konfigurasi lokal untuk mengunggah objek ke bucket Amazon S3. Saat audit keamanan, auditor menandai kredensial statis tersebut sebagai temuan berisiko tinggi. Cara PALING aman untuk memperbaikinya adalah?'
    },
    options: [
      { en: 'Move the IAM user access keys into EC2 user data scripts and encrypt the EBS root volume.', id: 'Pindahkan access keys IAM user ke skrip EC2 user data lalu enkripsi root volume EBS.' },
      { en: 'Create an IAM role with least-privilege S3 write permissions, attach it to the EC2 instances via an instance profile, and remove the static keys.', id: 'Buat IAM role dengan izin tulis S3 least-privilege, pasang ke instance EC2 melalui instance profile, lalu hapus key statis tersebut.' },
      { en: 'Keep the access keys in the config file but rotate them every 30 days using a cron job.', id: 'Biarkan access key di file config tetapi rotasi setiap 30 hari memakai cron job.' },
      { en: 'Store the IAM user access keys in an unencrypted S3 bucket readable only by the EC2 private IP.', id: 'Simpan access key IAM user di bucket S3 tak terenkripsi yang hanya bisa dibaca IP privat EC2.' }
    ],
    answer: 1,
    why: {
      en: 'Attaching an IAM role to EC2 via an instance profile provides automatically rotated temporary credentials via the Instance Metadata Service (IMDSv2), eliminating static credentials on disk.',
      id: 'Memasang IAM role ke EC2 lewat instance profile menyediakan kredensial sementara yang otomatis dirotasi melalui Instance Metadata Service (IMDSv2), sehingga tidak ada lagi kredensial statis di disk.'
    },
    wrong: [
      { en: 'EC2 user data is readable via metadata and console APIs and still relies on long-term static keys.', id: 'EC2 user data bisa dibaca lewat metadata/API konsol dan tetap memakai kredensial statis jangka panjang.' },
      { en: '', id: '' },
      { en: 'Rotating static IAM user keys on EC2 is still inferior and riskier than temporary IAM role credentials.', id: 'Merotasi key statis di EC2 tetap jauh kurang aman dibanding kredensial sementara dari IAM role.' },
      { en: 'Storing static IAM keys in S3 creates unnecessary exposure and fails least-privilege credential hygiene.', id: 'Menyimpan IAM key di S3 menambah permukaan risiko dan bukan praktik aman.' }
    ],
    keywords: [
      ['application running on Amazon EC2', 'workload di EC2 akses layanan AWS', 'Wajib pakai IAM Role (instance profile)'],
      ['static credentials', 'access key permanen', 'Ganti dengan kredensial sementara IAM role']
    ],
    tip: {
      en: 'EC2 / Lambda / ECS accessing AWS services → ALWAYS use an IAM Role (never static keys).',
      id: 'EC2 / Lambda / ECS mengakses layanan AWS → SELALU pakai IAM Role (jangan pernah key statis).'
    }
  },
  {
    id: 'saa-d1-11',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A platform team wants to allow developers to create their own IAM roles for new Lambda functions in a shared development account, without allowing developers to escalate their own privileges to AdministratorAccess. Which IAM feature enforces this upper limit on developer-created roles?',
      id: 'Sebuah tim platform ingin mengizinkan developer membuat IAM role sendiri untuk fungsi Lambda baru di akun development bersama, tanpa memungkinkan developer menaikkan hak akses mereka sendiri menjadi AdministratorAccess. Fitur IAM mana yang menegakkan batas atas pada role buatan developer ini?'
    },
    options: [
      { en: 'IAM Password Policy', id: 'IAM Password Policy' },
      { en: 'IAM Access Analyzer', id: 'IAM Access Analyzer' },
      { en: 'IAM Permissions Boundaries', id: 'IAM Permissions Boundaries' },
      { en: 'Amazon S3 Access Points', id: 'Amazon S3 Access Points' }
    ],
    answer: 2,
    why: {
      en: 'An IAM permissions boundary is an advanced managed policy that sets the maximum permissions an IAM entity can have. Requiring developers to attach a specific permissions boundary when calling iam:CreateRole prevents privilege escalation.',
      id: 'IAM permissions boundary adalah managed policy yang menetapkan batas maksimum izin bagi entitas IAM. Mewajibkan developer memasang permissions boundary saat memanggil iam:CreateRole mencegah privilege escalation.'
    },
    wrong: [
      { en: 'IAM password policies only govern password complexity and rotation for IAM users.', id: 'IAM password policy hanya mengatur kerumitan dan masa berlaku password IAM user.' },
      { en: 'IAM Access Analyzer identifies external or unused access after the fact rather than capping newly created role permissions.', id: 'IAM Access Analyzer mendeteksi akses eksternal/tak terpakai, bukan membatasi izin role yang baru dibuat.' },
      { en: '', id: '' },
      { en: 'S3 Access Points manage access to S3 buckets, not IAM role creation limits.', id: 'S3 Access Points mengatur akses ke bucket S3, bukan batas pembuatan IAM role.' }
    ],
    keywords: [
      ['allow developers to create their own IAM roles', 'delegasi pembuatan IAM role', 'Cegah privilege escalation dengan Permissions Boundary'],
      ['escalate their own privileges', 'eskalasi hak akses', 'IAM Permissions Boundaries menetapkan batas maksimum']
    ],
    tip: {
      en: 'Delegate IAM role creation safely without privilege escalation → IAM Permissions Boundaries',
      id: 'Delegasi pembuatan IAM role tanpa eskalasi izin → IAM Permissions Boundaries'
    }
  },
  {
    id: 'saa-d1-12',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A company migrates a PostgreSQL database from self-managed Amazon EC2 instances to Amazon RDS for PostgreSQL. Under the AWS Shared Responsibility Model, which security responsibility shifts from the customer to AWS after this migration?',
      id: 'Sebuah perusahaan memigrasikan database PostgreSQL dari instance Amazon EC2 yang dikelola sendiri ke Amazon RDS for PostgreSQL. Di bawah AWS Shared Responsibility Model, tanggung jawab keamanan mana yang berpindah dari pelanggan ke AWS setelah migrasi ini?'
    },
    options: [
      { en: 'Managing database user accounts, schemas, and table-level permissions.', id: 'Mengelola akun pengguna database, skema, dan izin level tabel.' },
      { en: 'Configuring VPC security group rules controlling which application subnets can reach port 5432.', id: 'Mengonfigurasi aturan VPC security group yang mengontrol subnet aplikasi mana yang bisa mengakses port 5432.' },
      { en: 'Enabling encryption at rest and managing customer data classification.', id: 'Mengaktifkan enkripsi at rest dan mengelola klasifikasi data pelanggan.' },
      { en: 'Patching the underlying operating system and database engine software.', id: 'Melakukan patching pada sistem operasi dasar dan software engine database.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon RDS is a managed database service, so AWS takes over patching and maintaining the underlying guest OS and database engine. The customer remains responsible for data, DB users/schemas, security groups, and encryption configuration.',
      id: 'Amazon RDS adalah layanan database terkelola, sehingga AWS mengambil alih patching sistem operasi dan engine database. Pelanggan tetap bertanggung jawab atas data, user/skema DB, security group, dan pengaturan enkripsi.'
    },
    wrong: [
      { en: 'Database schemas, accounts, and application-level access remain the customer responsibility.', id: 'Skema database, akun DB, dan izin tingkat aplikasi tetap menjadi tanggung jawab pelanggan.' },
      { en: 'Network firewall rules such as VPC Security Groups remain configured by the customer.', id: 'Aturan firewall jaringan seperti VPC Security Group tetap dikonfigurasi oleh pelanggan.' },
      { en: 'Customer data protection and encryption choices always remain the customer responsibility.', id: 'Perlindungan data pelanggan dan pilihan enkripsi selalu menjadi tanggung jawab pelanggan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['EC2 instances to Amazon RDS', 'pindah dari IaaS ke managed DB', 'Patching OS & DB engine berpindah ke AWS'],
      ['AWS Shared Responsibility Model', 'batas tanggung jawab AWS vs pelanggan', 'Data, IAM, SG tetap tanggung jawab pelanggan']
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
    q: {
      en: 'A company has an Amazon S3 bucket containing internal analytics datasets that must be readable by every current and future AWS account belonging to its AWS Organization, without updating the bucket policy whenever a new account joins. Which approach meets this requirement with the LEAST operational overhead?',
      id: 'Sebuah perusahaan memiliki bucket Amazon S3 berisi dataset analitik internal yang harus bisa dibaca oleh setiap akun AWS saat ini dan masa depan yang tergabung dalam AWS Organization-nya, tanpa harus mengedit bucket policy setiap kali akun baru bergabung. Pendekatan mana yang memenuhi ini dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Add a bucket policy statement allowing s3:GetObject for Principal "*" with a Condition checking aws:PrincipalOrgID equals the Organization ID.', id: 'Tambahkan pernyataan bucket policy yang mengizinkan s3:GetObject untuk Principal "*" dengan Condition yang memeriksa aws:PrincipalOrgID sama dengan Organization ID.' },
      { en: 'List every AWS account ID explicitly in the bucket policy and run a weekly audit script to add new accounts.', id: 'Daftarkan setiap ID akun AWS secara eksplisit di bucket policy lalu jalankan skrip audit mingguan untuk menambah akun baru.' },
      { en: 'Attach a Service Control Policy (SCP) to the Root OU granting s3:GetObject on the bucket.', id: 'Pasang Service Control Policy (SCP) ke Root OU yang memberikan izin s3:GetObject pada bucket tersebut.' },
      { en: 'Enable S3 public read access and hide the bucket name from external users.', id: 'Aktifkan akses baca publik S3 dan sembunyikan nama bucket dari pengguna eksternal.' }
    ],
    answer: 0,
    why: {
      en: 'Using the global condition key aws:PrincipalOrgID in an S3 resource-based bucket policy automatically restricts access to principals belonging to any account inside the specified AWS Organization, including future accounts.',
      id: 'Menggunakan condition key global aws:PrincipalOrgID pada S3 bucket policy otomatis membatasi akses hanya untuk principal di akun mana pun dalam AWS Organization tersebut, termasuk akun baru di masa depan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Maintaining a manual or scripted list of account IDs creates ongoing operational overhead and can hit bucket policy size limits.', id: 'Mencatat daftar ID akun satu per satu menambah beban perawatan dan bisa mentok batas ukuran bucket policy.' },
      { en: 'SCPs never grant permissions; they only set maximum permission boundaries.', id: 'SCP tidak pernah memberikan izin; SCP hanya menetapkan batas izin maksimum.' },
      { en: 'Security by obscurity with public S3 access is a severe security anti-pattern.', id: 'Membuka bucket publik lalu menyembunyikan namanya adalah anti-pattern keamanan yang sangat berbahaya.' }
    ],
    keywords: [
      ['every current and future AWS account belonging to its AWS Organization', 'semua akun di Organization tanpa update manual', 'Gunakan condition aws:PrincipalOrgID'],
      ['LEAST operational overhead', 'perawatan paling minim', 'Satu kondisi di S3 bucket policy']
    ],
    tip: {
      en: 'Share S3/SQS/KMS across all accounts in an AWS Organization → Condition aws:PrincipalOrgID',
      id: 'Bagikan S3/SQS/KMS ke semua akun dalam satu AWS Organization → Condition aws:PrincipalOrgID'
    }
  },
  {
    id: 'saa-d1-14',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A security team wants to enforce that no IAM user in a production account can perform destructive EC2 actions unless they have authenticated with Multi-Factor Authentication (MFA). Which IAM policy element should be used?',
      id: 'Sebuah tim keamanan ingin mewajibkan agar tidak ada IAM user di akun produksi yang dapat melakukan aksi EC2 destruktif kecuali mereka sudah login menggunakan Multi-Factor Authentication (MFA). Elemen IAM policy mana yang harus digunakan?'
    },
    options: [
      { en: 'An Allow statement with the aws:SourceIp condition.', id: 'Pernyataan Allow dengan kondisi aws:SourceIp.' },
      { en: 'An Explicit Deny statement on destructive EC2 actions with a BoolIfExists condition where aws:MultiFactorAuthPresent is false.', id: 'Pernyataan Explicit Deny pada aksi EC2 destruktif dengan kondisi BoolIfExists di mana aws:MultiFactorAuthPresent bernilai false.' },
      { en: 'A Resource tag named RequireMFA set to true on every EC2 instance.', id: 'Tag resource bernama RequireMFA bernilai true pada setiap instance EC2.' },
      { en: 'An IAM password policy requiring 16-character passwords.', id: 'IAM password policy yang mewajibkan password 16 karakter.' }
    ],
    answer: 1,
    why: {
      en: 'Combining an explicit Deny with BoolIfExists aws:MultiFactorAuthPresent: false ensures that even if other policies allow EC2 actions, any session without MFA present is strictly blocked.',
      id: 'Menggabungkan explicit Deny dengan BoolIfExists aws:MultiFactorAuthPresent: false memastikan bahwa walau ada policy lain yang mengizinkan EC2, sesi tanpa MFA pasti diblokir.'
    },
    wrong: [
      { en: 'aws:SourceIp checks the caller IP address rather than MFA authentication status.', id: 'aws:SourceIp hanya memeriksa alamat IP pemanggil, bukan status autentikasi MFA.' },
      { en: '', id: '' },
      { en: 'Tags alone do not enforce access control unless referenced in an IAM policy condition.', id: 'Tag semata tidak menegakkan kontrol akses tanpa aturan policy yang memeriksanya.' },
      { en: 'Password length policies do not enforce MFA authentication.', id: 'Kebijakan panjang password tidak mewajibkan autentikasi MFA.' }
    ],
    keywords: [
      ['authenticated with Multi-Factor Authentication (MFA)', 'wajib sudah login MFA', 'Condition aws:MultiFactorAuthPresent'],
      ['no IAM user', 'pastikan tidak bisa dilewati policy lain', 'Gunakan Explicit Deny dengan BoolIfExists']
    ],
    tip: {
      en: 'Enforce MFA for sensitive API calls → Explicit Deny with BoolIfExists aws:MultiFactorAuthPresent: false',
      id: 'Wajibkan MFA untuk panggilan API sensitif → Explicit Deny dengan BoolIfExists aws:MultiFactorAuthPresent: false'
    }
  },
  {
    id: 'saa-d1-15',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A mobile gaming company wants players to sign up and log in using email, Google, or Apple accounts, and then directly upload their profile photos from the mobile app to a private Amazon S3 bucket using temporary, scoped AWS credentials. Which combination of services satisfies this requirement?',
      id: 'Sebuah perusahaan game mobile ingin pemain mendaftar dan login memakai email, Google, atau Apple, lalu mengunggah foto profil langsung dari aplikasi mobile ke bucket Amazon S3 privat memakai kredensial AWS sementara yang terbatas. Kombinasi layanan mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'AWS IAM Identity Center for player sign-in and static IAM user credentials embedded in the mobile app.', id: 'AWS IAM Identity Center untuk login pemain dan kredensial IAM user statis yang ditanam di aplikasi mobile.' },
      { en: 'AWS Directory Service AD Connector for player registration and an S3 public write bucket policy.', id: 'AWS Directory Service AD Connector untuk registrasi pemain dan S3 bucket policy tulis publik.' },
      { en: 'Amazon Cognito User Pools for player authentication and Amazon Cognito Identity Pools to exchange tokens for temporary AWS IAM credentials to access S3.', id: 'Amazon Cognito User Pools untuk autentikasi pemain dan Amazon Cognito Identity Pools untuk menukar token menjadi kredensial IAM AWS sementara demi akses S3.' },
      { en: 'Amazon Cognito User Pools alone, because User Pools directly issue AWS STS credentials for S3 uploads.', id: 'Amazon Cognito User Pools saja, karena User Pools langsung menerbitkan kredensial AWS STS untuk upload S3.' }
    ],
    answer: 2,
    why: {
      en: 'Cognito User Pools handle end-user sign-up, sign-in, and social IdP federation (issuing JWTs), while Cognito Identity Pools exchange those tokens for temporary AWS IAM credentials so the mobile client can securely upload directly to S3.',
      id: 'Cognito User Pools menangani pendaftaran, login, dan federasi IdP sosial (menghasilkan JWT), sedangkan Cognito Identity Pools menukar token tersebut menjadi kredensial IAM AWS sementara agar aplikasi mobile bisa upload langsung ke S3 dengan aman.'
    },
    wrong: [
      { en: 'IAM Identity Center is for internal workforce access, and embedding static IAM keys in a mobile app is a critical security flaw.', id: 'IAM Identity Center untuk karyawan internal, dan menanam key statis di aplikasi mobile sangat berbahaya.' },
      { en: 'AD Connector is for corporate Active Directory, and public S3 write policies expose the bucket to abuse.', id: 'AD Connector untuk AD korporat, dan bucket S3 tulis publik membuka celah penyalahgunaan.' },
      { en: '', id: '' },
      { en: 'Cognito User Pools issue OIDC/JWT tokens for authentication, not temporary AWS IAM credentials for calling AWS APIs like S3.', id: 'Cognito User Pools hanya menerbitkan token JWT autentikasi, bukan kredensial IAM AWS sementara untuk memanggil S3.' }
    ],
    keywords: [
      ['sign up and log in using email, Google, or Apple', 'autentikasi user aplikasi mobile', 'Amazon Cognito User Pools'],
      ['temporary, scoped AWS credentials', 'akses langsung ke S3 dari mobile', 'Amazon Cognito Identity Pools']
    ],
    tip: {
      en: 'Cognito User Pools = authentication (JWT); Cognito Identity Pools = authorization (temporary AWS creds).',
      id: 'Cognito User Pools = autentikasi (JWT); Cognito Identity Pools = otorisasi (kredensial AWS sementara).'
    }
  },
  {
    id: 'saa-d1-16',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A media company serves static images from an Amazon S3 bucket through an Amazon CloudFront distribution. The bucket objects are encrypted with AWS KMS (SSE-KMS), and the security team requires that users cannot bypass CloudFront to access the S3 bucket directly via its S3 URL. Which configuration follows current AWS best practices?',
      id: 'Sebuah perusahaan media menyajikan gambar statis dari bucket Amazon S3 lewat distribusi Amazon CloudFront. Objek bucket dienkripsi dengan AWS KMS (SSE-KMS), dan tim keamanan mewajibkan pengguna tidak bisa melewati CloudFront untuk mengakses URL S3 secara langsung. Konfigurasi mana yang mengikuti praktik terbaik AWS terkini?'
    },
    options: [
      { en: 'Enable S3 static website hosting and add a Referer header check in the bucket policy.', id: 'Aktifkan S3 static website hosting lalu tambahkan pemeriksaan header Referer di bucket policy.' },
      { en: 'Configure an older Origin Access Identity (OAI) and disable SSE-KMS on the bucket.', id: 'Konfigurasikan Origin Access Identity (OAI) lama lalu matikan SSE-KMS pada bucket.' },
      { en: 'Allow public read on the S3 bucket and attach an AWS WAF rule to the S3 bucket directly.', id: 'Izinkan baca publik pada bucket S3 lalu pasang aturan AWS WAF langsung pada bucket S3.' },
      { en: 'Keep S3 Block Public Access enabled, configure CloudFront Origin Access Control (OAC), update the S3 bucket policy to allow only the CloudFront distribution, and grant the CloudFront service principal kms:Decrypt on the KMS key policy.', id: 'Biarkan S3 Block Public Access aktif, konfigurasi CloudFront Origin Access Control (OAC), perbarui S3 bucket policy agar hanya mengizinkan distribusi CloudFront, dan beri izin kms:Decrypt ke service principal CloudFront di KMS key policy.' }
    ],
    answer: 3,
    why: {
      en: 'CloudFront Origin Access Control (OAC) is the modern replacement for legacy OAI. It supports SSE-KMS encrypted buckets, short-term credentials, and SigV4 signing while keeping S3 completely private.',
      id: 'CloudFront Origin Access Control (OAC) adalah pengganti modern OAI. OAC mendukung bucket terenkripsi SSE-KMS, kredensial jangka pendek, dan penandatanganan SigV4 sambil menjaga bucket S3 tetap privat.'
    },
    wrong: [
      { en: 'Referer headers can be easily spoofed and S3 website endpoints require public access.', id: 'Header Referer mudah dipalsukan dan endpoint website S3 mensyaratkan akses publik.' },
      { en: 'Legacy OAI does not support SSE-KMS encryption and is superseded by OAC.', id: 'OAI lama tidak mendukung SSE-KMS dan sudah digantikan oleh OAC.' },
      { en: 'AWS WAF cannot be attached directly to an S3 bucket, and public read violates the security requirement.', id: 'AWS WAF tidak bisa dipasang langsung ke bucket S3, dan baca publik melanggar syarat keamanan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['cannot bypass CloudFront to access the S3 bucket directly', 'akses S3 hanya lewat CloudFront', 'Gunakan CloudFront Origin Access Control (OAC)'],
      ['encrypted with AWS KMS (SSE-KMS)', 'dukungan SSE-KMS', 'OAC mendukung SSE-KMS (OAI lama tidak)']
    ],
    tip: {
      en: 'Private S3 behind CloudFront (+ SSE-KMS support) → Origin Access Control (OAC), replaces OAI.',
      id: 'S3 privat di belakang CloudFront (+ dukung SSE-KMS) → Origin Access Control (OAC), pengganti OAI.'
    }
  },
  {
    id: 'saa-d1-17',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An e-commerce web application runs behind an Application Load Balancer and Amazon CloudFront. Recently, attackers attempted SQL injection queries and scraped product pages at thousands of requests per minute from rotating IP addresses. Which AWS service should the solutions architect integrate to mitigate these Layer 7 threats?',
      id: 'Sebuah aplikasi web e-commerce berjalan di belakang Application Load Balancer dan Amazon CloudFront. Akhir-akhir ini penyerang mencoba query SQL injection dan melakukan scraping halaman produk hingga ribuan request per menit dari alamat IP yang berganti-ganti. Layanan AWS mana yang harus diintegrasikan untuk meredam ancaman Layer 7 ini?'
    },
    options: [
      { en: 'AWS WAF with AWS Managed Rules for SQLi/common threats and a rate-based rule attached to the CloudFront distribution.', id: 'AWS WAF dengan AWS Managed Rules untuk SQLi/ancaman umum dan rate-based rule yang dipasang pada distribusi CloudFront.' },
      { en: 'AWS Shield Standard with VPC Network ACL deny entries.', id: 'AWS Shield Standard dengan entri deny pada VPC Network ACL.' },
      { en: 'Amazon GuardDuty with an S3 bucket policy.', id: 'Amazon GuardDuty dengan S3 bucket policy.' },
      { en: 'VPC Security Group inbound rules blocking HTTP port 80.', id: 'Aturan inbound VPC Security Group yang memblokir port HTTP 80.' }
    ],
    answer: 0,
    why: {
      en: 'AWS WAF inspects HTTP/HTTPS Layer 7 payloads to block SQL injection, XSS, and bad bots, and its rate-based rules automatically throttle abusive IPs exceeding a request threshold at the CloudFront edge.',
      id: 'AWS WAF memeriksa payload HTTP/HTTPS Layer 7 untuk memblokir SQL injection, XSS, dan bot, sementara rate-based rule otomatis membatasi IP agresif yang melewati ambang request langsung di edge CloudFront.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Shield Standard mitigates Layer 3/4 DDoS attacks, not Layer 7 SQL injection, and NACLs cannot inspect HTTP payloads or scale to rotating IPs.', id: 'Shield Standard meredam DDoS Layer 3/4 bukan SQLi Layer 7, dan NACL tidak bisa memeriksa isi HTTP.' },
      { en: 'GuardDuty detects threats asynchronously from logs rather than blocking malicious HTTP requests inline.', id: 'GuardDuty mendeteksi ancaman secara asinkron dari log, bukan memblokir request HTTP secara inline.' },
      { en: 'Security Groups filter only Layer 4 IP/port traffic and cannot inspect SQL injection inside HTTPS requests.', id: 'Security Group hanya menyaring IP/port Layer 4 dan tidak melihat SQL injection di dalam HTTPS.' }
    ],
    keywords: [
      ['SQL injection queries', 'serangan aplikasi web L7', 'Gunakan AWS WAF (Layer 7)'],
      ['thousands of requests per minute', 'scraping / HTTP flood', 'Tambahkan AWS WAF rate-based rule']
    ],
    tip: {
      en: 'SQLi, XSS, HTTP scraping/flood (Layer 7) → AWS WAF (Managed Rules + Rate-based rules)',
      id: 'SQLi, XSS, scraping/flood HTTP (Layer 7) → AWS WAF (Managed Rules + Rate-based rules)'
    }
  },
  {
    id: 'saa-d1-18',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A financial trading platform running across 15 AWS accounts in AWS Organizations faces strict regulatory requirements to have 24/7 access to DDoS response experts, financial protection against auto-scaling spikes caused by DDoS attacks, and centralized management of WAF and DDoS protections across all accounts. Which combination of AWS services meets these requirements?',
      id: 'Sebuah platform trading keuangan di 15 akun AWS dalam AWS Organizations memiliki syarat regulasi ketat untuk akses 24/7 ke pakar respons DDoS, perlindungan biaya dari lonjakan auto-scaling akibat serangan DDoS, serta pengelolaan terpusat aturan WAF dan proteksi DDoS lintas akun. Kombinasi layanan AWS mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'AWS Shield Standard and Amazon Inspector.', id: 'AWS Shield Standard dan Amazon Inspector.' },
      { en: 'AWS Shield Advanced and AWS Firewall Manager.', id: 'AWS Shield Advanced dan AWS Firewall Manager.' },
      { en: 'VPC Network ACLs and AWS Config.', id: 'VPC Network ACLs dan AWS Config.' },
      { en: 'Amazon CloudFront OAC and Amazon Macie.', id: 'Amazon CloudFront OAC dan Amazon Macie.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Shield Advanced adds 24/7 access to the AWS Shield Response Team (SRT), DDoS cost protection for scaling charges, and enhanced Layer 3/4/7 mitigation. AWS Firewall Manager centrally deploys and enforces Shield Advanced and WAF policies across all AWS Organizations accounts.',
      id: 'AWS Shield Advanced memberi akses 24/7 ke AWS Shield Response Team (SRT), proteksi biaya akibat scaling DDoS, dan mitigasi lanjutan. AWS Firewall Manager mengelola dan menerapkan kebijakan Shield Advanced serta WAF secara terpusat ke seluruh akun Organizations.'
    },
    wrong: [
      { en: 'Shield Standard does not include 24/7 SRT access or DDoS cost protection, and Inspector scans software vulnerabilities.', id: 'Shield Standard tidak mencakup akses 24/7 SRT atau proteksi biaya DDoS, dan Inspector memindai kerentanan CVE.' },
      { en: '', id: '' },
      { en: 'NACLs and AWS Config do not provide DDoS response teams or cost protection.', id: 'NACL dan AWS Config tidak menyediakan tim respons DDoS maupun proteksi biaya.' },
      { en: 'CloudFront OAC restricts S3 origin access and Macie discovers PII; neither provides managed DDoS response.', id: 'CloudFront OAC membatasi akses S3 dan Macie mencari PII; keduanya bukan proteksi DDoS.' }
    ],
    keywords: [
      ['24/7 access to DDoS response experts, financial protection', 'SRT 24/7 + proteksi biaya DDoS', 'Pilih AWS Shield Advanced'],
      ['centralized management of WAF and DDoS protections across all accounts', 'kelola WAF/Shield lintas akun Org', 'Pilih AWS Firewall Manager']
    ],
    tip: {
      en: '24/7 DDoS SRT + cost protection → Shield Advanced; Multi-account WAF/Shield governance → Firewall Manager',
      id: 'SRT 24/7 + proteksi biaya DDoS → Shield Advanced; Kelola WAF/Shield lintas akun → Firewall Manager'
    }
  },
  {
    id: 'saa-d1-19',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A healthcare enterprise requires stateful deep packet inspection, intrusion prevention (IPS) using Suricata rules, and outbound FQDN domain filtering for all VPC egress traffic before it reaches the internet. Which AWS managed service should the solutions architect deploy in the VPC?',
      id: 'Sebuah perusahaan kesehatan mewajibkan stateful deep packet inspection, intrusion prevention (IPS) memakai aturan Suricata, dan penyaringan domain FQDN keluar untuk seluruh trafik egress VPC sebelum mencapai internet. Layanan terkelola AWS mana yang harus di-deploy di dalam VPC?'
    },
    options: [
      { en: 'AWS WAF', id: 'AWS WAF' },
      { en: 'VPC Security Groups', id: 'VPC Security Groups' },
      { en: 'AWS Network Firewall', id: 'AWS Network Firewall' },
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' }
    ],
    answer: 2,
    why: {
      en: 'AWS Network Firewall is a managed VPC-level stateful firewall and IDS/IPS service that supports Suricata-compatible rules, deep packet inspection, and outbound domain/FQDN allowlisting or denylisting.',
      id: 'AWS Network Firewall adalah firewall stateful dan IDS/IPS terkelola di tingkat VPC yang mendukung aturan kompatibel Suricata, deep packet inspection, serta penyaringan domain/FQDN keluar.'
    },
    wrong: [
      { en: 'AWS WAF protects inbound HTTP/HTTPS endpoints (CloudFront/ALB/API Gateway), not general VPC outbound packet inspection or Suricata IPS.', id: 'AWS WAF melindungi endpoint HTTP/HTTPS masuk (CloudFront/ALB/API Gateway), bukan inspeksi egress VPC atau Suricata IPS.' },
      { en: 'Security Groups only filter IP/CIDR and port rules; they cannot perform deep packet inspection or FQDN domain filtering.', id: 'Security Group hanya menyaring IP/CIDR dan port, tidak bisa deep packet inspection atau filter FQDN.' },
      { en: '', id: '' },
      { en: 'Shield Standard mitigates volumetric network DDoS attacks rather than providing IPS or outbound domain filtering.', id: 'Shield Standard meredam serangan DDoS jaringan, bukan IPS atau penyaringan domain keluar.' }
    ],
    keywords: [
      ['stateful deep packet inspection, intrusion prevention (IPS) using Suricata rules', 'IDS/IPS & DPI tingkat VPC', 'Pilih AWS Network Firewall'],
      ['outbound FQDN domain filtering', 'filter domain keluar VPC', 'Fitur inti AWS Network Firewall']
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
    q: {
      en: 'A security operations team notices suspicious port-scanning traffic originating from a single external IP address (203.0.113.45/32) hitting an application subnet. The team must explicitly block that IP address at the subnet boundary while ensuring legitimate return traffic continues to flow. Which networking configuration should they apply?',
      id: 'Tim operasi keamanan mendeteksi trafik port-scanning mencurigakan dari satu alamat IP eksternal (203.0.113.45/32) menuju subnet aplikasi. Tim harus memblokir IP tersebut secara eksplisit di batas subnet sambil memastikan trafik balasan yang sah tetap lancar. Konfigurasi jaringan mana yang harus diterapkan?'
    },
    options: [
      { en: 'Add an explicit Deny rule for 203.0.113.45/32 in the EC2 instance Security Group.', id: 'Tambahkan aturan explicit Deny untuk 203.0.113.45/32 di Security Group instance EC2.' },
      { en: 'Modify the VPC Route Table to route 203.0.113.45/32 to an Internet Gateway.', id: 'Ubah VPC Route Table untuk merutekan 203.0.113.45/32 ke Internet Gateway.' },
      { en: 'Disable auto-assign public IP on the subnet to drop all incoming packets from 203.0.113.45/32.', id: 'Matikan auto-assign public IP pada subnet untuk membuang semua paket masuk dari 203.0.113.45/32.' },
      { en: 'Add a low-numbered inbound Deny rule for 203.0.113.45/32 in the subnet Network ACL (NACL), keeping the Allow rules and ephemeral port outbound rules intact.', id: 'Tambahkan aturan inbound Deny bernomor kecil untuk 203.0.113.45/32 pada Network ACL (NACL) subnet, sambil mempertahankan aturan Allow dan aturan outbound ephemeral ports.' }
    ],
    answer: 3,
    why: {
      en: 'Network ACLs operate at the subnet level, are evaluated in rule-number order, and support explicit Deny rules (unlike Security Groups, which are Allow-only). Because NACLs are stateless, ephemeral port return rules must remain allowed.',
      id: 'Network ACL bekerja di level subnet, dievaluasi berurutan sesuai nomor aturan, dan mendukung explicit Deny (berbeda dari Security Group yang hanya Allow). Karena NACL stateless, aturan return traffic di ephemeral ports harus tetap diizinkan.'
    },
    wrong: [
      { en: 'Security Groups only support Allow rules and cannot define an explicit Deny for a specific IP.', id: 'Security Group hanya mendukung aturan Allow dan tidak memiliki aturan explicit Deny.' },
      { en: 'Routing the attacker IP to an Internet Gateway does not block inbound traffic.', id: 'Merutekan IP penyerang ke Internet Gateway tidak memblokir trafik masuk.' },
      { en: 'Disabling auto-assign public IP only affects newly launched instances and does not block traffic to existing public endpoints.', id: 'Mematikan auto-assign public IP hanya memengaruhi instance baru, tidak memblokir trafik ke endpoint yang sudah ada.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['explicitly block that IP address at the subnet boundary', 'blokir IP spesifik di level subnet', 'Network ACL (NACL) mendukung Explicit Deny'],
      ['legitimate return traffic', 'NACL bersifat stateless', 'Pastikan aturan outbound ephemeral ports tetap ada']
    ],
    tip: {
      en: 'Security Groups = stateful, Allow-only; Network ACLs = stateless, Allow & Deny (remember ephemeral ports!).',
      id: 'Security Group = stateful, hanya Allow; Network ACL = stateless, Allow & Deny (ingat ephemeral ports!).'
    }
  },
  {
    id: 'saa-d1-21',
    domain: 1,
    task: '1.2',
    q: {
      en: 'Batch processing EC2 instances in isolated private subnets with no internet gateway or NAT gateway must read raw files from Amazon S3 and write metadata to Amazon DynamoDB without any traffic traversing the public internet. Which solution meets this requirement at ZERO additional hourly endpoint cost?',
      id: 'Instance EC2 pemrosesan batch di private subnet terisolasi tanpa internet gateway maupun NAT gateway harus membaca file mentah dari Amazon S3 dan menulis metadata ke Amazon DynamoDB tanpa trafik melewati internet publik. Solusi mana yang memenuhi ini dengan biaya endpoint per jam NOL?'
    },
    options: [
      { en: 'Create Gateway VPC Endpoints for Amazon S3 and Amazon DynamoDB and associate them with the private subnet route tables.', id: 'Buat Gateway VPC Endpoints untuk Amazon S3 dan Amazon DynamoDB lalu asosiasikan ke route table private subnet.' },
      { en: 'Create Interface VPC Endpoints for S3 and DynamoDB in every Availability Zone.', id: 'Buat Interface VPC Endpoints untuk S3 dan DynamoDB di setiap Availability Zone.' },
      { en: 'Deploy a NAT Gateway in a public subnet and route S3 and DynamoDB traffic through it.', id: 'Deploy NAT Gateway di public subnet lalu rutekan trafik S3 dan DynamoDB melaluinya.' },
      { en: 'Create a VPC Peering connection between the VPC and the AWS S3 public service network.', id: 'Buat koneksi VPC Peering antara VPC dengan jaringan layanan publik AWS S3.' }
    ],
    answer: 0,
    why: {
      en: 'Gateway VPC Endpoints exist specifically for Amazon S3 and Amazon DynamoDB, keep traffic entirely on the AWS private network via route table entries, and have zero hourly or data-processing charges.',
      id: 'Gateway VPC Endpoints tersedia khusus untuk Amazon S3 dan Amazon DynamoDB, menjaga trafik sepenuhnya di jaringan privat AWS lewat route table, serta gratis tanpa biaya per jam maupun pemrosesan data.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Interface VPC Endpoints incur hourly and per-GB data processing charges, whereas Gateway Endpoints for S3 and DynamoDB are free.', id: 'Interface VPC Endpoint dikenakan biaya per jam dan per GB, sedangkan Gateway Endpoint untuk S3 dan DynamoDB gratis.' },
      { en: 'A NAT Gateway routes traffic over the internet gateway to public endpoints and incurs both hourly and per-GB fees.', id: 'NAT Gateway membawa trafik lewat internet gateway dan mengenakan biaya per jam serta per GB.' },
      { en: 'VPC Peering connects two VPCs; you cannot peer a VPC directly with S3.', id: 'VPC Peering hanya menyambungkan dua VPC, tidak bisa peering langsung ke S3.' }
    ],
    keywords: [
      ['Amazon S3 and write metadata to Amazon DynamoDB', 'akses privat S3 & DynamoDB', 'Hanya S3 dan DynamoDB yang punya Gateway Endpoint'],
      ['ZERO additional hourly endpoint cost', 'tanpa biaya tambahan', 'Gateway VPC Endpoint GRATIS (Interface Endpoint berbayar)']
    ],
    tip: {
      en: 'Gateway VPC Endpoints = ONLY S3 & DynamoDB, and they are FREE!',
      id: 'Gateway VPC Endpoints = HANYA S3 & DynamoDB, dan GRATIS!'
    }
  },
  {
    id: 'saa-d1-22',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A B2B software provider hosts a payment API behind a Network Load Balancer in its VPC (10.0.0.0/16). Several enterprise customers also use 10.0.0.0/16 in their own AWS VPCs and require private, unidirectional access to this API without traversing the public internet. Which networking feature should the provider use?',
      id: 'Sebuah penyedia software B2B menghosting API pembayaran di belakang Network Load Balancer di VPC-nya (10.0.0.0/16). Beberapa pelanggan enterprise juga memakai 10.0.0.0/16 di VPC AWS mereka dan membutuhkan akses privat searah ke API ini tanpa lewat internet publik. Fitur jaringan mana yang harus dipakai penyedia?'
    },
    options: [
      { en: 'VPC Peering between the provider VPC and each customer VPC.', id: 'VPC Peering antara VPC penyedia dan setiap VPC pelanggan.' },
      { en: 'AWS PrivateLink (VPC Endpoint Service backed by the NLB, accessed via Interface VPC Endpoints in customer VPCs).', id: 'AWS PrivateLink (VPC Endpoint Service di belakang NLB, diakses melalui Interface VPC Endpoints di VPC pelanggan).' },
      { en: 'AWS Transit Gateway connecting all customer VPCs to the provider VPC.', id: 'AWS Transit Gateway yang menyambungkan semua VPC pelanggan ke VPC penyedia.' },
      { en: 'Gateway VPC Endpoints in each customer VPC.', id: 'Gateway VPC Endpoints di setiap VPC pelanggan.' }
    ],
    answer: 1,
    why: {
      en: 'AWS PrivateLink exposes an NLB-backed service privately across VPCs and accounts via Interface VPC Endpoints. It supports overlapping CIDR blocks (like 10.0.0.0/16) and enforces unidirectional consumer-to-provider access.',
      id: 'AWS PrivateLink mengekspos layanan di belakang NLB secara privat lintas VPC dan akun lewat Interface VPC Endpoint. PrivateLink bekerja mulus meski CIDR bertabrakan (10.0.0.0/16) dan menjamin akses searah dari konsumer ke penyedia.'
    },
    wrong: [
      { en: 'VPC Peering does not support overlapping CIDR blocks and exposes full bidirectional VPC routing.', id: 'VPC Peering tidak bisa dipakai bila CIDR overlap dan membuka routing dua arah antar VPC.' },
      { en: '', id: '' },
      { en: 'Transit Gateway cannot directly route between VPCs with identical overlapping CIDR blocks without complex NAT.', id: 'Transit Gateway tidak dapat langsung merutekan dua VPC dengan CIDR identik yang bertabrakan tanpa NAT rumit.' },
      { en: 'Gateway VPC Endpoints exist only for Amazon S3 and Amazon DynamoDB, not custom partner APIs.', id: 'Gateway VPC Endpoint hanya ada untuk Amazon S3 dan DynamoDB, bukan API kustom mitra.' }
    ],
    keywords: [
      ['also use 10.0.0.0/16', 'CIDR bertabrakan (overlapping CIDR)', 'Peering/TGW gagal; AWS PrivateLink tetap bekerja'],
      ['private, unidirectional access', 'akses privat searah ke layanan di NLB', 'Gunakan AWS PrivateLink (Interface Endpoint)']
    ],
    tip: {
      en: 'Expose private service across accounts/VPCs + overlapping CIDRs → AWS PrivateLink (NLB + Interface Endpoint)',
      id: 'Ekspos layanan privat lintas akun + CIDR overlap → AWS PrivateLink (NLB + Interface Endpoint)'
    }
  },
  {
    id: 'saa-d1-23',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A web application runs on Amazon EC2 instances in private subnets across two Availability Zones. The instances must periodically download OS security patches from external repositories on the internet, must never accept unsolicited inbound internet connections, and must remain able to reach the internet if a single Availability Zone fails. Which architecture meets these requirements?',
      id: 'Sebuah aplikasi web berjalan di instance Amazon EC2 pada private subnet di dua Availability Zone. Instance harus rutin mengunduh patch keamanan OS dari repositori eksternal di internet, tidak boleh menerima koneksi masuk langsung dari internet, dan tetap bisa mengakses internet jika satu Availability Zone gagal. Arsitektur mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Attach an Internet Gateway route (0.0.0.0/0) directly to both private subnet route tables.', id: 'Pasang rute Internet Gateway (0.0.0.0/0) langsung ke route table kedua private subnet.' },
      { en: 'Deploy a single NAT Gateway in Availability Zone A and point both private subnet route tables to it.', id: 'Deploy satu NAT Gateway di Availability Zone A lalu arahkan route table kedua private subnet ke sana.' },
      { en: 'Deploy one NAT Gateway in a public subnet in each Availability Zone and update each private subnet route table to route 0.0.0.0/0 to the NAT Gateway in its own AZ.', id: 'Deploy satu NAT Gateway di public subnet pada masing-masing Availability Zone lalu arahkan route table tiap private subnet (0.0.0.0/0) ke NAT Gateway di AZ-nya sendiri.' },
      { en: 'Deploy an Egress-Only Internet Gateway for the IPv4 private subnets.', id: 'Deploy Egress-Only Internet Gateway untuk private subnet IPv4 tersebut.' }
    ],
    answer: 2,
    why: {
      en: 'Placing a NAT Gateway in a public subnet in each AZ eliminates any single point of failure (and avoids cross-AZ transfer costs) while keeping EC2 instances completely unreachable from inbound internet traffic.',
      id: 'Menaruh NAT Gateway di public subnet pada setiap AZ menghilangkan single point of failure (sekaligus mencegah biaya transfer lintas AZ) sambil menjaga instance EC2 tidak bisa dijangkau langsung dari internet.'
    },
    wrong: [
      { en: 'Routing directly to an Internet Gateway turns the subnets into public subnets and exposes instances if they have public IPs.', id: 'Mengarahkan langsung ke Internet Gateway mengubah subnet menjadi public subnet dan membuka eksposur internet.' },
      { en: 'A single NAT Gateway in one AZ is a single point of failure; if AZ A goes down, AZ B loses outbound internet access.', id: 'Satu NAT Gateway di satu AZ adalah single point of failure; bila AZ A mati, AZ B ikut putus internet.' },
      { en: '', id: '' },
      { en: 'An Egress-Only Internet Gateway works only for IPv6 traffic, not IPv4.', id: 'Egress-Only Internet Gateway hanya berfungsi untuk trafik IPv6, bukan IPv4.' }
    ],
    keywords: [
      ['never accept unsolicited inbound internet connections', 'keluar saja dari private subnet', 'Gunakan NAT Gateway di public subnet'],
      ['if a single Availability Zone fails', 'tahan kegagalan 1 AZ (HA)', 'Pasang satu NAT Gateway per AZ']
    ],
    tip: {
      en: 'HA outbound IPv4 from private subnets → NAT Gateway in a public subnet in EACH AZ.',
      id: 'Outbound IPv4 HA dari private subnet → NAT Gateway di public subnet pada SETIAP AZ.'
    }
  },
  {
    id: 'saa-d1-24',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An application hosted on Amazon ECS connects to an Amazon Aurora PostgreSQL database. Security compliance mandates that database credentials must never be stored in source code or container environment variables, must be encrypted at rest, and must rotate automatically every 30 days without manual intervention. Which solution meets these requirements with the LEAST operational overhead?',
      id: 'Sebuah aplikasi di Amazon ECS terhubung ke database Amazon Aurora PostgreSQL. Kepatuhan keamanan mewajibkan kredensial database tidak boleh disimpan di kode sumber atau environment variable container, harus terenkripsi at rest, dan wajib berotasi otomatis setiap 30 hari tanpa campur tangan manual. Solusi mana yang memenuhi ini dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Store the credentials in an encrypted Amazon S3 object and write a cron job to rotate them monthly.', id: 'Simpan kredensial di objek Amazon S3 terenkripsi lalu buat cron job untuk merotasinya tiap bulan.' },
      { en: 'Store the credentials in AWS Systems Manager Parameter Store (Standard tier) and rely on its built-in Aurora rotation.', id: 'Simpan kredensial di AWS Systems Manager Parameter Store (tier Standard) lalu andalkan rotasi Aurora bawaannya.' },
      { en: 'Store the credentials in AWS KMS directly and retrieve the plaintext string via kms:Decrypt.', id: 'Simpan kredensial langsung di AWS KMS lalu ambil string teks polosnya lewat kms:Decrypt.' },
      { en: 'Store the database credentials in AWS Secrets Manager with automatic 30-day rotation enabled and grant the ECS task role permissions to read the secret.', id: 'Simpan kredensial database di AWS Secrets Manager dengan rotasi otomatis 30 hari aktif lalu beri izin baca secret pada ECS task role.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Secrets Manager natively integrates with Amazon RDS and Aurora to encrypt secrets with KMS and automatically rotate database passwords on a schedule without custom rotation code.',
      id: 'AWS Secrets Manager terintegrasi langsung dengan Amazon RDS dan Aurora untuk mengenkripsi secret dengan KMS serta merotasi password database otomatis sesuai jadwal tanpa menulis kode rotasi sendiri.'
    },
    wrong: [
      { en: 'Storing secrets in S3 with custom cron rotation adds heavy operational overhead and error risk.', id: 'Menyimpan secret di S3 dengan cron rotasi manual menambah beban kerja dan risiko gagal.' },
      { en: 'SSM Parameter Store does not have built-in native RDS/Aurora credential rotation like Secrets Manager.', id: 'SSM Parameter Store tidak memiliki fitur rotasi otomatis bawaan untuk kredensial RDS/Aurora.' },
      { en: 'AWS KMS manages cryptographic keys, not secret storage or database password rotation.', id: 'AWS KMS mengelola kunci kriptografi, bukan menyimpan atau merotasi password database.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['rotate automatically every 30 days', 'rotasi otomatis password DB', 'Ciri khas AWS Secrets Manager'],
      ['LEAST operational overhead', 'tanpa skrip rotasi kustom', 'Secrets Manager punya integrasi rotasi native Aurora/RDS']
    ],
    tip: {
      en: 'Auto-rotate RDS/Aurora/Redshift credentials → AWS Secrets Manager (SSM Parameter Store has no built-in rotation).',
      id: 'Rotasi otomatis kredensial RDS/Aurora/Redshift → AWS Secrets Manager (Parameter Store tidak punya rotasi bawaan).'
    }
  },
  {
    id: 'saa-d1-25',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A bank connects its on-premises data center to AWS using a dedicated 10 Gbps AWS Direct Connect connection. Compliance auditors note that Direct Connect traffic is not encrypted by default and require end-to-end encryption in transit across the link. Which solution meets this requirement?',
      id: 'Sebuah bank menyambungkan data center on-premises ke AWS memakai koneksi khusus AWS Direct Connect 10 Gbps. Auditor kepatuhan mencatat bahwa trafik Direct Connect tidak terenkripsi secara default dan mewajibkan enkripsi in transit di sepanjang jalur tersebut. Solusi mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Establish an IPsec AWS Site-to-Site VPN tunnel over a Direct Connect public virtual interface (or enable MACsec where supported on dedicated connections).', id: 'Bangun terowongan IPsec AWS Site-to-Site VPN di atas public virtual interface Direct Connect (atau aktifkan MACsec pada koneksi dedicated yang mendukung).' },
      { en: 'Enable the built-in AWS Direct Connect automatic AES-256 encryption toggle on the private virtual interface.', id: 'Aktifkan tombol enkripsi AES-256 otomatis bawaan AWS Direct Connect pada private virtual interface.' },
      { en: 'Attach an AWS Certificate Manager (ACM) certificate directly to the Direct Connect gateway.', id: 'Pasang sertifikat AWS Certificate Manager (ACM) langsung pada Direct Connect gateway.' },
      { en: 'Associate a Gateway VPC Endpoint with the Direct Connect virtual interface.', id: 'Asosiasikan Gateway VPC Endpoint dengan virtual interface Direct Connect.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Direct Connect provides private connectivity but is NOT encrypted by default. To encrypt traffic over Direct Connect, either run an IPsec Site-to-Site VPN over a public/transit VIF or enable Layer 2 MACsec encryption on supported dedicated 10G/100G ports.',
      id: 'AWS Direct Connect menyediakan jalur privat tetapi TIDAK terenkripsi secara default. Untuk mengenkripsi trafik di atas Direct Connect, jalankan IPsec Site-to-Site VPN di atas VIF publik/transit atau aktifkan enkripsi Layer 2 MACsec pada port 10G/100G yang mendukung.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Direct Connect private virtual interfaces do not have a built-in automatic AES-256 encryption toggle.', id: 'Private virtual interface Direct Connect tidak punya tombol enkripsi AES-256 otomatis bawaan.' },
      { en: 'ACM issues TLS certificates for ALB, CloudFront, and API Gateway, not Direct Connect gateways.', id: 'ACM menerbitkan sertifikat TLS untuk ALB, CloudFront, dan API Gateway, bukan Direct Connect gateway.' },
      { en: 'Gateway VPC Endpoints only route VPC-to-S3/DynamoDB traffic internally and do not encrypt Direct Connect links.', id: 'Gateway VPC Endpoint hanya untuk rute internal S3/DynamoDB dan tidak mengenkripsi jalur Direct Connect.' }
    ],
    keywords: [
      ['Direct Connect traffic is not encrypted by default', 'DX tidak terenkripsi bawaan', 'Tambahkan IPsec VPN over DX atau MACsec'],
      ['encryption in transit across the link', 'enkripsi jalur hybrid', 'VPN over Direct Connect / MACsec']
    ],
    tip: {
      en: 'Direct Connect is NOT encrypted by default → Use IPsec VPN over Direct Connect, or MACsec where supported.',
      id: 'Direct Connect TIDAK terenkripsi default → Pakai IPsec VPN di atas DX, atau MACsec bila didukung.'
    }
  },
  {
    id: 'saa-d1-26',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An engineering team currently connects to private Amazon EC2 Linux instances via SSH through a public bastion host. Security wants to eliminate the bastion host, close inbound TCP port 22 completely, remove SSH key pairs, and record every interactive shell session in CloudWatch Logs. Which AWS feature should the architect implement?',
      id: 'Sebuah tim engineering saat ini terhubung ke instance Amazon EC2 Linux privat lewat SSH melalui bastion host publik. Tim keamanan ingin menghapus bastion host, menutup port TCP 22 masuk sepenuhnya, menghapus SSH key pair, dan merekam setiap sesi shell interaktif ke CloudWatch Logs. Fitur AWS mana yang harus diterapkan?'
    },
    options: [
      { en: 'EC2 Instance Connect with a public Elastic IP on each private instance.', id: 'EC2 Instance Connect dengan Elastic IP publik pada setiap instance privat.' },
      { en: 'AWS Systems Manager Session Manager using an IAM instance profile and SSM VPC Interface Endpoints (or NAT egress).', id: 'AWS Systems Manager Session Manager memakai IAM instance profile dan SSM VPC Interface Endpoints (atau akses NAT).' },
      { en: 'AWS Direct Connect with a Network ACL allowing port 22 from 0.0.0.0/0.', id: 'AWS Direct Connect dengan Network ACL yang mengizinkan port 22 dari 0.0.0.0/0.' },
      { en: 'An Application Load Balancer forwarding SSH traffic to the private EC2 instances.', id: 'Application Load Balancer yang meneruskan trafik SSH ke instance EC2 privat.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Systems Manager Session Manager provides browser/CLI interactive shell access to private EC2 instances through the SSM Agent without opening port 22, managing SSH keys, or running bastion hosts, and natively logs sessions to S3/CloudWatch Logs.',
      id: 'AWS Systems Manager Session Manager memberikan akses shell interaktif ke EC2 privat lewat SSM Agent tanpa membuka port 22, tanpa SSH key, tanpa bastion host, dan otomatis mencatat log sesi ke S3/CloudWatch Logs.'
    },
    wrong: [
      { en: 'Assigning public Elastic IPs to private instances breaks network isolation.', id: 'Memberi Elastic IP publik ke instance privat merusak isolasi jaringan.' },
      { en: '', id: '' },
      { en: 'Opening port 22 to 0.0.0.0/0 violates the security requirement.', id: 'Membuka port 22 ke 0.0.0.0/0 melanggar syarat keamanan.' },
      { en: 'Application Load Balancer operates at Layer 7 HTTP/HTTPS and does not forward raw SSH traffic.', id: 'Application Load Balancer bekerja di Layer 7 HTTP/HTTPS dan tidak meneruskan trafik SSH.' }
    ],
    keywords: [
      ['eliminate the bastion host, close inbound TCP port 22', 'akses shell tanpa bastion/port 22', 'Pilih AWS Systems Manager Session Manager'],
      ['record every interactive shell session', 'audit log sesi shell', 'Session Manager mencatat ke CloudWatch/S3']
    ],
    tip: {
      en: 'Private EC2 shell access without SSH, port 22, or bastion hosts → SSM Session Manager',
      id: 'Akses shell EC2 privat tanpa SSH, port 22, atau bastion → SSM Session Manager'
    }
  },
  {
    id: 'saa-d1-27',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A security architect needs continuous, agentless threat detection across multiple AWS accounts to alert when an EC2 instance communicates with known cryptocurrency mining domains or when unusual IAM API calls occur, and wants to automatically isolate compromised instances. Which architecture delivers this with the LEAST operational effort?',
      id: 'Seorang arsitek keamanan membutuhkan deteksi ancaman berkelanjutan tanpa agen di banyak akun AWS untuk memberi alert saat instance EC2 berkomunikasi dengan domain crypto mining atau saat muncul panggilan API IAM yang janggal, serta otomatis mengisolasi instance yang terkompromi. Arsitektur mana yang memenuhi ini dengan usaha operasional PALING kecil?'
    },
    options: [
      { en: 'Install third-party intrusion detection agents on every EC2 instance and export logs to S3 for daily Athena queries.', id: 'Pasang agen deteksi intrusi pihak ketiga di tiap EC2 lalu ekspor log ke S3 untuk query Athena harian.' },
      { en: 'Use Amazon Inspector to inspect DNS queries and trigger an Auto Scaling policy.', id: 'Gunakan Amazon Inspector untuk memeriksa query DNS lalu memicu kebijakan Auto Scaling.' },
      { en: 'Enable Amazon GuardDuty centrally across accounts and create an Amazon EventBridge rule matching high-severity findings to invoke an AWS Lambda function that swaps the instance security group to an isolation group.', id: 'Aktifkan Amazon GuardDuty secara terpusat lintas akun lalu buat aturan Amazon EventBridge untuk temuan kritis yang memanggil AWS Lambda guna mengganti security group instance ke grup isolasi.' },
      { en: 'Enable AWS Trusted Advisor and schedule a weekly email review by the security team.', id: 'Aktifkan AWS Trusted Advisor lalu jadwalkan tinjauan email mingguan oleh tim keamanan.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon GuardDuty is agentless and continuously analyzes CloudTrail, VPC Flow Logs, and DNS logs using ML and threat intelligence to spot crypto mining or anomalous API calls. EventBridge + Lambda automates rapid containment.',
      id: 'Amazon GuardDuty berjalan tanpa agen dan menganalisis CloudTrail, VPC Flow Logs, serta log DNS secara berkelanjutan memakai ML untuk mendeteksi crypto mining atau API janggal. EventBridge + Lambda mengotomatisasi isolasi cepat.'
    },
    wrong: [
      { en: 'Installing third-party agents and running daily Athena queries is neither agentless nor near real-time.', id: 'Memasang agen pihak ketiga dan query Athena harian bukan tanpa agen dan terlalu lambat untuk respons insiden.' },
      { en: 'Amazon Inspector scans for software CVE vulnerabilities and network reachability, not DNS crypto-mining threat detection.', id: 'Amazon Inspector memindai kerentanan CVE dan keterjangkauan jaringan, bukan deteksi ancaman DNS crypto-mining.' },
      { en: '', id: '' },
      { en: 'Trusted Advisor provides best-practice checks, not real-time threat detection or automated isolation.', id: 'Trusted Advisor hanya memberi pemeriksaan best practice, bukan deteksi ancaman real-time atau isolasi otomatis.' }
    ],
    keywords: [
      ['agentless threat detection', 'deteksi ancaman tanpa agen', 'Pilih Amazon GuardDuty'],
      ['cryptocurrency mining domains', 'aktivitas berbahaya di DNS/VPC/CloudTrail', 'GuardDuty + EventBridge + Lambda isolasi']
    ],
    tip: {
      en: 'Agentless ML threat detection (crypto mining, compromised IAM/EC2) → GuardDuty + EventBridge remediation',
      id: 'Deteksi ancaman ML tanpa agen (crypto mining, IAM/EC2 bocor) → GuardDuty + remediasi EventBridge'
    }
  },
  {
    id: 'saa-d1-28',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A regulated healthcare application stores patient records in Amazon S3. By default, S3 encrypts all new objects with SSE-S3. However, auditors now require an independent CloudTrail audit log showing every time an encryption key is used to decrypt an object, plus the ability to separate key management permissions from S3 administrators. Which S3 encryption option should be configured?',
      id: 'Sebuah aplikasi kesehatan teregulasi menyimpan rekam medis di Amazon S3. Secara default S3 mengenkripsi semua objek baru dengan SSE-S3. Namun auditor kini mewajibkan log audit CloudTrail yang mencatat setiap kali kunci enkripsi dipakai untuk mendekripsi objek, plus pemisahan izin manajemen kunci dari admin S3. Opsi enkripsi S3 mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Keep SSE-S3 because it automatically records per-object key usage in CloudTrail.', id: 'Pertahankan SSE-S3 karena otomatis mencatat pemakaian kunci tiap objek di CloudTrail.' },
      { en: 'Switch to client-side encryption without AWS KMS.', id: 'Pindah ke client-side encryption tanpa AWS KMS.' },
      { en: 'Enable S3 Versioning without changing encryption settings.', id: 'Aktifkan S3 Versioning tanpa mengubah pengaturan enkripsi.' },
      { en: 'Configure SSE-KMS using an AWS KMS Customer Managed Key (CMK) with a dedicated KMS key policy.', id: 'Konfigurasikan SSE-KMS memakai AWS KMS Customer Managed Key (CMK) dengan KMS key policy tersendiri.' }
    ],
    answer: 3,
    why: {
      en: 'While SSE-S3 is the default encryption for all new S3 objects, SSE-KMS with a Customer Managed Key (CMK) provides CloudTrail audit trails for every key operation and separation of duties via KMS key policies.',
      id: 'Walau SSE-S3 adalah enkripsi default seluruh objek S3 baru, SSE-KMS dengan Customer Managed Key (CMK) memberikan jejak audit CloudTrail untuk setiap pemakaian kunci serta pemisahan wewenang lewat KMS key policy.'
    },
    wrong: [
      { en: 'SSE-S3 keys are fully managed by S3 and do not generate individual KMS CloudTrail key-usage audit trails or customizable key policies.', id: 'Kunci SSE-S3 dikelola penuh oleh S3 sehingga tidak punya audit trail pemakaian kunci KMS maupun key policy terpisah.' },
      { en: 'Client-side encryption adds significant application complexity and does not provide centralized KMS CloudTrail auditing.', id: 'Client-side encryption menambah kerumitan kode aplikasi dan tidak memberi audit KMS CloudTrail terpusat.' },
      { en: 'S3 Versioning protects against accidental overwrites/deletes, not key audit logging or duty separation.', id: 'S3 Versioning melindungi dari hapus/timpa tak sengaja, bukan audit kunci enkripsi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['CloudTrail audit log showing every time an encryption key is used', 'audit pemakaian kunci enkripsi', 'Pilih SSE-KMS dengan CMK'],
      ['separate key management permissions', 'pemisahan tugas lewat key policy', 'KMS Customer Managed Key (CMK)']
    ],
    tip: {
      en: 'S3 default = SSE-S3; need key audit trail (CloudTrail) + key policy separation → SSE-KMS (CMK).',
      id: 'Default S3 = SSE-S3; butuh audit kunci (CloudTrail) + pemisahan izin kunci → SSE-KMS (CMK).'
    }
  },
  {
    id: 'saa-d1-29',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A defense contractor must store classified documents in Amazon S3 and comply with a strict mandate requiring two separate, independent layers of server-side encryption applied to every object at rest using AWS KMS keys, without modifying client applications to encrypt data locally. Which S3 encryption mode satisfies this requirement?',
      id: 'Sebuah kontraktor pertahanan harus menyimpan dokumen rahasia di Amazon S3 dan mematuhi mandat ketat yang mewajibkan dua lapisan enkripsi server-side independen pada setiap objek at rest memakai kunci AWS KMS, tanpa mengubah aplikasi klien untuk mengenkripsi data secara lokal. Mode enkripsi S3 mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Dual-Layer Server-Side Encryption with AWS KMS keys (DSSE-KMS).', id: 'Dual-Layer Server-Side Encryption dengan kunci AWS KMS (DSSE-KMS).' },
      { en: 'Server-Side Encryption with Amazon S3 managed keys (SSE-S3).', id: 'Server-Side Encryption dengan kunci terkelola Amazon S3 (SSE-S3).' },
      { en: 'Server-Side Encryption with Customer-Provided Keys (SSE-C).', id: 'Server-Side Encryption dengan Customer-Provided Keys (SSE-C).' },
      { en: 'Standard SSE-KMS with S3 Bucket Keys enabled.', id: 'SSE-KMS standar dengan S3 Bucket Keys aktif.' }
    ],
    answer: 0,
    why: {
      en: 'DSSE-KMS applies two separate, independent layers of server-side encryption using distinct data keys via AWS KMS, specifically designed for strict regulatory standards (such as CNSA) without client-side encryption overhead.',
      id: 'DSSE-KMS menerapkan dua lapis enkripsi server-side yang terpisah dan independen memakai kunci data berbeda via AWS KMS, dirancang khusus untuk kepatuhan ketat tanpa repot enkripsi di sisi klien.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SSE-S3 applies only a single layer of S3-managed encryption.', id: 'SSE-S3 hanya menerapkan satu lapis enkripsi yang dikelola S3.' },
      { en: 'SSE-C requires the client to manage and transmit the encryption key on every request and applies a single server-side layer.', id: 'SSE-C mewajibkan klien mengelola dan mengirim kunci di tiap request serta hanya satu lapis.' },
      { en: 'Standard SSE-KMS applies a single layer of server-side encryption (Bucket Keys only reduce KMS API call costs).', id: 'SSE-KMS standar hanya menerapkan satu lapis enkripsi (Bucket Keys hanya menghemat biaya panggilan KMS).' }
    ],
    keywords: [
      ['two separate, independent layers of server-side encryption', 'dua lapis enkripsi server-side independen', 'Ciri khas DSSE-KMS'],
      ['using AWS KMS keys', 'memakai AWS KMS', 'Dual-Layer SSE-KMS (DSSE-KMS)']
    ],
    tip: {
      en: 'Two independent layers of S3 server-side encryption with KMS → DSSE-KMS',
      id: 'Dua lapis enkripsi server-side independen di S3 dengan KMS → DSSE-KMS'
    }
  },
  {
    id: 'saa-d1-30',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company must store sensitive datasets in Amazon S3, but internal policy states that AWS must perform the encryption and decryption operations while the customer manages and retains full control of the encryption keys completely outside AWS, passing the key in each HTTPS request. Which S3 encryption option matches this requirement?',
      id: 'Sebuah perusahaan harus menyimpan dataset sensitif di Amazon S3, namun kebijakan internal menetapkan bahwa AWS yang melakukan proses enkripsi/dekripsi sementara pelanggan mengelola penuh kunci enkripsinya di luar AWS dan mengirim kunci tersebut di setiap request HTTPS. Opsi enkripsi S3 mana yang cocok?'
    },
    options: [
      { en: 'SSE-S3', id: 'SSE-S3' },
      { en: 'SSE-C (Server-Side Encryption with Customer-Provided Keys)', id: 'SSE-C (Server-Side Encryption with Customer-Provided Keys)' },
      { en: 'SSE-KMS with AWS managed keys', id: 'SSE-KMS dengan AWS managed keys' },
      { en: 'Client-Side Encryption', id: 'Client-Side Encryption' }
    ],
    answer: 1,
    why: {
      en: 'With SSE-C, the customer manages encryption keys externally and sends the key in HTTP headers over HTTPS with every PUT/GET request; S3 performs the actual server-side encryption/decryption and never persists the customer key.',
      id: 'Dengan SSE-C, pelanggan mengelola kunci enkripsi di luar AWS dan mengirimnya melalui header HTTPS pada setiap PUT/GET; S3 yang melakukan enkripsi/dekripsi di sisi server tanpa menyimpan kunci pelanggan.'
    },
    wrong: [
      { en: 'With SSE-S3, Amazon S3 generates and manages the encryption keys inside AWS.', id: 'Pada SSE-S3, Amazon S3 yang membuat dan mengelola kunci di dalam AWS.' },
      { en: '', id: '' },
      { en: 'With SSE-KMS, AWS KMS stores and manages the key material inside AWS.', id: 'Pada SSE-KMS, kunci disimpan dan dikelola di dalam AWS KMS.' },
      { en: 'With Client-Side Encryption, the customer performs encryption locally before uploading, rather than AWS performing the encryption.', id: 'Pada Client-Side Encryption, klien sendiri yang mengenkripsi data sebelum upload, bukan AWS.' }
    ],
    keywords: [
      ['AWS must perform the encryption', 'enkripsi dilakukan sisi server (SSE)', 'Server-Side Encryption'],
      ['passing the key in each HTTPS request', 'kunci dikelola di luar AWS & dikirim tiap request', 'Pilih SSE-C']
    ],
    tip: {
      en: 'S3 encrypts server-side, customer manages keys externally & sends per HTTPS request → SSE-C',
      id: 'S3 mengenkripsi di server, pelanggan pegang kunci di luar & kirim tiap request HTTPS → SSE-C'
    }
  },
  {
    id: 'saa-d1-31',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A global fintech application encrypts sensitive transaction fields client-side using the AWS Encryption SDK in us-east-1 and replicates the encrypted records to eu-west-1 via DynamoDB Global Tables. Users in Europe must decrypt these records locally in eu-west-1 with low latency and without re-encrypting the data or making cross-Region KMS calls. Which AWS KMS feature solves this?',
      id: 'Sebuah aplikasi fintech global mengenkripsi kolom transaksi sensitif di sisi klien memakai AWS Encryption SDK di us-east-1 lalu mereplikasinya ke eu-west-1 lewat DynamoDB Global Tables. Pengguna di Eropa harus mendekripsi data tersebut secara lokal di eu-west-1 berlatensi rendah tanpa mengenkripsi ulang atau memanggil KMS lintas Region. Fitur AWS KMS mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'AWS KMS single-Region keys paired with VPC Peering across Regions.', id: 'Kunci AWS KMS single-Region dipadukan dengan VPC Peering lintas Region.' },
      { en: 'Exporting a KMS key from us-east-1 to a local S3 bucket in eu-west-1.', id: 'Mengekspor kunci KMS dari us-east-1 ke bucket S3 lokal di eu-west-1.' },
      { en: 'AWS KMS Multi-Region Keys, where the primary key in us-east-1 and replica key in eu-west-1 share identical key material and key ID.', id: 'AWS KMS Multi-Region Keys, di mana kunci primer di us-east-1 dan kunci replika di eu-west-1 berbagi key material serta key ID yang sama.' },
      { en: 'AWS Certificate Manager regional export.', id: 'Ekspor regional AWS Certificate Manager.' }
    ],
    answer: 2,
    why: {
      en: 'AWS KMS Multi-Region Keys are interoperable keys in different AWS Regions with the same key ID and key material, allowing data encrypted in one Region to be decrypted locally in another Region without re-encryption or cross-Region KMS latency.',
      id: 'AWS KMS Multi-Region Keys adalah kunci interoperabel di Region berbeda dengan key ID dan key material yang sama, sehingga data terenkripsi di satu Region bisa langsung didekripsi lokal di Region lain tanpa re-encrypt atau panggilan lintas Region.'
    },
    wrong: [
      { en: 'Single-Region KMS keys cannot be replicated to another Region, forcing cross-Region KMS API calls.', id: 'Kunci KMS single-Region tidak bisa direplikasi ke Region lain sehingga memaksa panggilan API KMS lintas Region.' },
      { en: 'Raw key material cannot be exported out of AWS KMS.', id: 'Material kunci mentah tidak dapat diekspor keluar dari AWS KMS.' },
      { en: '', id: '' },
      { en: 'ACM manages TLS certificates for encryption in transit, not KMS data-key decryption.', id: 'ACM mengelola sertifikat TLS in transit, bukan dekripsi kunci data KMS.' }
    ],
    keywords: [
      ['decrypt these records locally in eu-west-1', 'dekripsi lokal lintas Region', 'Gunakan KMS Multi-Region Keys'],
      ['without re-encrypting the data or making cross-Region KMS calls', 'tanpa re-encrypt / panggilan lintas Region', 'KMS Multi-Region Keys berbagi key material & key ID']
    ],
    tip: {
      en: 'Encrypt in Region A, decrypt locally in Region B without re-encrypting → KMS Multi-Region Keys',
      id: 'Enkripsi di Region A, dekripsi lokal di Region B tanpa re-encrypt → KMS Multi-Region Keys'
    }
  },
  {
    id: 'saa-d1-32',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A payment processor must comply with a banking regulation stating that cryptographic keys must be generated and stored exclusively inside dedicated, single-tenant hardware security modules (HSMs) validated to FIPS 140-2/3 Level 3, where the customer retains full exclusive control over the HSM appliance and AWS has zero access to the keys. Which AWS service meets this mandate?',
      id: 'Sebuah pemroses pembayaran harus mematuhi regulasi perbankan yang mewajibkan kunci kriptografi dibuat dan disimpan secara eksklusif di dalam hardware security module (HSM) dedicated single-tenant berstandar FIPS 140-2/3 Level 3, di mana pelanggan memegang kendali eksklusif atas appliance HSM dan AWS tidak punya akses ke kunci. Layanan AWS mana yang memenuhi mandat ini?'
    },
    options: [
      { en: 'AWS KMS with AWS managed keys', id: 'AWS KMS dengan AWS managed keys' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS Systems Manager Parameter Store (SecureString)', id: 'AWS Systems Manager Parameter Store (SecureString)' },
      { en: 'AWS CloudHSM', id: 'AWS CloudHSM' }
    ],
    answer: 3,
    why: {
      en: 'AWS CloudHSM provides dedicated, single-tenant, customer-managed hardware security modules inside the customer VPC, meeting strict FIPS 140-2/3 Level 3 compliance where only the customer controls the keys.',
      id: 'AWS CloudHSM menyediakan hardware security module dedicated single-tenant yang dikelola langsung oleh pelanggan di dalam VPC, memenuhi kepatuhan ketat FIPS 140-2/3 Level 3 di mana hanya pelanggan yang mengontrol kunci.'
    },
    wrong: [
      { en: 'Standard AWS KMS runs on multi-tenant shared HSM infrastructure managed by AWS.', id: 'AWS KMS standar berjalan pada infrastruktur HSM multi-tenant bersama yang dikelola AWS.' },
      { en: 'Secrets Manager stores application secrets encrypted via KMS; it is not a single-tenant hardware HSM.', id: 'Secrets Manager menyimpan rahasia aplikasi terenkripsi KMS, bukan HSM hardware single-tenant.' },
      { en: 'Parameter Store uses AWS KMS under the hood and does not provide dedicated single-tenant HSM hardware.', id: 'Parameter Store memakai AWS KMS di belakang layar dan tidak menyediakan hardware HSM dedicated.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['dedicated, single-tenant hardware security modules (HSMs)', 'HSM fisik single-tenant', 'Ciri khas AWS CloudHSM'],
      ['customer retains full exclusive control', 'dikelola penuh oleh pelanggan', 'Pilih AWS CloudHSM (bukan KMS standar)']
    ],
    tip: {
      en: 'Dedicated single-tenant, customer-managed HSM (FIPS Level 3) → AWS CloudHSM',
      id: 'HSM fisik dedicated single-tenant yang dikelola pelanggan → AWS CloudHSM'
    }
  },
  {
    id: 'saa-d1-33',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company hosts its web application in ap-southeast-1 behind an Amazon CloudFront distribution and wants to attach a custom HTTPS SSL/TLS certificate managed by AWS Certificate Manager (ACM) with automatic renewal. However, the certificate requested in ap-southeast-1 does not appear in the CloudFront dropdown. Why is this happening and how should the architect fix it?',
      id: 'Sebuah perusahaan menghosting aplikasi web di ap-southeast-1 di belakang distribusi Amazon CloudFront dan ingin memasang sertifikat SSL/TLS kustom dari AWS Certificate Manager (ACM) dengan perpanjangan otomatis. Namun sertifikat yang dibuat di ap-southeast-1 tidak muncul di pilihan CloudFront. Mengapa ini terjadi dan bagaimana memperbaikinya?'
    },
    options: [
      { en: 'ACM certificates used with Amazon CloudFront must be requested or imported in the us-east-1 (N. Virginia) Region; request the certificate in us-east-1 and use DNS validation for automatic renewal.', id: 'Sertifikat ACM yang dipakai oleh Amazon CloudFront wajib dibuat atau diimpor di Region us-east-1 (N. Virginia); buat sertifikat di us-east-1 dan gunakan DNS validation untuk perpanjangan otomatis.' },
      { en: 'CloudFront does not support ACM certificates; purchase a third-party certificate and upload it to Amazon S3.', id: 'CloudFront tidak mendukung sertifikat ACM; beli sertifikat pihak ketiga dan unggah ke Amazon S3.' },
      { en: 'ACM certificates only work with Application Load Balancers, so remove CloudFront and route users directly to the ALB.', id: 'Sertifikat ACM hanya bekerja di Application Load Balancer, jadi hapus CloudFront dan arahkan user langsung ke ALB.' },
      { en: 'Enable CloudFront Origin Access Control (OAC) so CloudFront can read certificates from ap-southeast-1.', id: 'Aktifkan CloudFront Origin Access Control (OAC) agar CloudFront bisa membaca sertifikat dari ap-southeast-1.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon CloudFront is a global service that requires its ACM SSL/TLS certificates to reside in the us-east-1 (N. Virginia) Region. Using DNS validation (a CNAME record in Route 53) enables hands-free automatic certificate renewal.',
      id: 'Amazon CloudFront adalah layanan global yang mewajibkan sertifikat SSL/TLS ACM berada di Region us-east-1 (N. Virginia). Memakai DNS validation (record CNAME di Route 53) membuat perpanjangan sertifikat berjalan otomatis tanpa aksi manual.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFront natively integrates with free public ACM certificates when provisioned in us-east-1.', id: 'CloudFront terintegrasi penuh dengan sertifikat ACM gratis asalkan dibuat di us-east-1.' },
      { en: 'ACM supports CloudFront, ALB, NLB, and API Gateway; removing CloudFront degrades global performance.', id: 'ACM mendukung CloudFront, ALB, NLB, dan API Gateway; menghapus CloudFront justru menurunkan performa global.' },
      { en: 'OAC controls access between CloudFront and S3 origins, not ACM certificate Regions.', id: 'OAC mengatur akses CloudFront ke origin S3, bukan Region sertifikat ACM.' }
    ],
    keywords: [
      ['CloudFront distribution', 'sertifikat TLS untuk CloudFront', 'Wajib di Region us-east-1'],
      ['automatic renewal', 'perpanjangan otomatis tanpa repot', 'Gunakan ACM DNS validation']
    ],
    tip: {
      en: 'ACM certificate for CloudFront → MUST be in us-east-1 (+ DNS validation for auto-renewal).',
      id: 'Sertifikat ACM untuk CloudFront → WAJIB di us-east-1 (+ DNS validation agar auto-renew).'
    }
  },
  {
    id: 'saa-d1-34',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A compliance rule requires that all data transferred to and from an Amazon S3 bucket must be encrypted in transit using TLS/HTTPS, and any unencrypted HTTP request must be rejected automatically. How should a solutions architect enforce this?',
      id: 'Aturan kepatuhan mewajibkan seluruh data yang dikirim ke dan dari sebuah bucket Amazon S3 harus terenkripsi in transit memakai TLS/HTTPS, dan setiap permintaan HTTP tak terenkripsi harus ditolak otomatis. Bagaimana cara menegakkannya?'
    },
    options: [
      { en: 'Enable SSE-KMS default encryption on the S3 bucket.', id: 'Aktifkan enkripsi default SSE-KMS pada bucket S3.' },
      { en: 'Add an S3 bucket policy statement with Effect: Deny on s3:* when the condition aws:SecureTransport is false.', id: 'Tambahkan pernyataan S3 bucket policy dengan Effect: Deny pada s3:* saat kondisi aws:SecureTransport bernilai false.' },
      { en: 'Enable S3 Block Public Access on the account.', id: 'Aktifkan S3 Block Public Access pada akun.' },
      { en: 'Configure an S3 Lifecycle rule to delete objects uploaded over HTTP.', id: 'Konfigurasikan aturan S3 Lifecycle untuk menghapus objek yang diunggah lewat HTTP.' }
    ],
    answer: 1,
    why: {
      en: 'An explicit Deny bucket policy using the condition Bool: { "aws:SecureTransport": "false" } guarantees that Amazon S3 immediately rejects any non-HTTPS request.',
      id: 'Bucket policy dengan explicit Deny memakai kondisi Bool: { "aws:SecureTransport": "false" } menjamin Amazon S3 langsung menolak setiap permintaan tanpa HTTPS.'
    },
    wrong: [
      { en: 'SSE-KMS encrypts data at rest on disk, not data in transit over the network.', id: 'SSE-KMS mengenkripsi data at rest di penyimpanan, bukan data in transit di jaringan.' },
      { en: '', id: '' },
      { en: 'S3 Block Public Access prevents public bucket/ACL exposure but does not block authenticated requests sent over plain HTTP.', id: 'S3 Block Public Access mencegah akses publik, tetapi tidak menolak request terautentikasi yang memakai HTTP polos.' },
      { en: 'S3 Lifecycle rules cannot detect or reject the transport protocol used during upload.', id: 'S3 Lifecycle tidak bisa mendeteksi atau menolak protokol transport saat upload.' }
    ],
    keywords: [
      ['encrypted in transit using TLS/HTTPS', 'paksa HTTPS di S3', 'Condition aws:SecureTransport'],
      ['unencrypted HTTP request must be rejected', 'tolak HTTP polos otomatis', 'Bucket policy Effect: Deny aws:SecureTransport=false']
    ],
    tip: {
      en: 'Enforce HTTPS-only on S3 → Bucket policy Explicit Deny where aws:SecureTransport is false.',
      id: 'Paksa HTTPS saja di S3 → Bucket policy Explicit Deny saat aws:SecureTransport bernilai false.'
    }
  },
  {
    id: 'saa-d1-35',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A brokerage firm must retain trade confirmation records in Amazon S3 for 7 years under strict Write-Once-Read-Many (WORM) regulations. Not even the AWS account root user may delete or overwrite an object before the 7-year retention period expires. Which S3 feature satisfies this mandate?',
      id: 'Sebuah perusahaan sekuritas wajib menyimpan catatan konfirmasi transaksi di Amazon S3 selama 7 tahun di bawah regulasi Write-Once-Read-Many (WORM) yang ketat. Bahkan root user akun AWS tidak boleh menghapus atau menimpa objek sebelum masa retensi 7 tahun berakhir. Fitur S3 mana yang memenuhi mandat ini?'
    },
    options: [
      { en: 'S3 Versioning with a bucket policy denying s3:DeleteObject for IAM users.', id: 'S3 Versioning dengan bucket policy yang menolak s3:DeleteObject untuk IAM user.' },
      { en: 'S3 Object Lock configured in Governance mode with a 7-year retention period.', id: 'S3 Object Lock yang dikonfigurasi dalam Governance mode dengan masa retensi 7 tahun.' },
      { en: 'S3 Object Lock configured in Compliance mode with a 7-year retention period (with S3 Versioning enabled).', id: 'S3 Object Lock yang dikonfigurasi dalam Compliance mode dengan masa retensi 7 tahun (dengan S3 Versioning aktif).' },
      { en: 'S3 Lifecycle rule transitioning objects to S3 Glacier Deep Archive.', id: 'Aturan S3 Lifecycle yang memindahkan objek ke S3 Glacier Deep Archive.' }
    ],
    answer: 2,
    why: {
      en: 'S3 Object Lock in Compliance mode enforces strict WORM protection where no user—including the AWS account root user—can delete the protected object version or shorten the retention period until it expires.',
      id: 'S3 Object Lock dalam Compliance mode menegakkan proteksi WORM ketat di mana tidak ada siapa pun—termasuk root user akun AWS—yang dapat menghapus versi objek atau memperpendek masa retensi sebelum waktunya habis.'
    },
    wrong: [
      { en: 'The root user or an administrator can still modify the bucket policy and delete object versions.', id: 'Root user atau administrator masih bisa mengubah bucket policy lalu menghapus versi objek.' },
      { en: 'Governance mode allows users with special s3:BypassGovernanceRetention permissions to override retention or delete objects.', id: 'Governance mode masih memungkinkan user dengan izin khusus s3:BypassGovernanceRetention menghapus atau mengubah retensi.' },
      { en: '', id: '' },
      { en: 'Moving objects to Glacier Deep Archive lowers storage cost but does not prevent deletion.', id: 'Memindahkan ke Glacier Deep Archive hanya menghemat biaya, tidak mencegah penghapusan.' }
    ],
    keywords: [
      ['Write-Once-Read-Many (WORM)', 'data tidak bisa diubah/dihapus', 'Gunakan S3 Object Lock'],
      ['Not even the AWS account root user may delete', 'bahkan root tidak bisa hapus', 'Wajib Compliance mode (bukan Governance mode)']
    ],
    tip: {
      en: 'S3 Object Lock: Governance mode = special IAM can bypass; Compliance mode = NOBODY (not even root) can delete.',
      id: 'S3 Object Lock: Governance mode = admin berizin khusus bisa bypass; Compliance mode = TAK SEORANG PUN (termasuk root) bisa hapus.'
    }
  },
  {
    id: 'saa-d1-36',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A retail company collects customer feedback files from multiple business units into a central Amazon S3 data lake. The privacy team must automatically scan all S3 buckets to discover accidentally uploaded Personally Identifiable Information (PII) such as credit card numbers and national IDs, and route findings to AWS Security Hub. Which AWS service should be enabled?',
      id: 'Sebuah perusahaan ritel mengumpulkan file masukan pelanggan dari banyak unit bisnis ke data lake Amazon S3 terpusat. Tim privasi harus memindai semua bucket S3 secara otomatis untuk menemukan Personally Identifiable Information (PII) yang tak sengaja terunggah seperti nomor kartu kredit dan KTP, lalu mengirim temuannya ke AWS Security Hub. Layanan AWS mana yang harus diaktifkan?'
    },
    options: [
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'Amazon Macie', id: 'Amazon Macie' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching to automatically discover, classify, and report sensitive data and PII stored in Amazon S3 buckets, integrating natively with Security Hub and EventBridge.',
      id: 'Amazon Macie memakai machine learning dan pencocokan pola untuk secara otomatis menemukan, mengklasifikasikan, serta melaporkan data sensitif/PII di bucket Amazon S3, terintegrasi langsung dengan Security Hub dan EventBridge.'
    },
    wrong: [
      { en: 'GuardDuty detects malicious threats and anomalous API/network behavior rather than scanning S3 object contents for PII.', id: 'GuardDuty mendeteksi ancaman dan perilaku janggal, bukan memindai isi objek S3 untuk mencari PII.' },
      { en: 'Inspector scans EC2, ECR images, and Lambda functions for software CVE vulnerabilities.', id: 'Inspector memindai kerentanan CVE software di EC2, ECR, dan Lambda.' },
      { en: 'AWS Config evaluates resource configuration settings (such as bucket encryption or public access), not the PII content inside files.', id: 'AWS Config memeriksa konfigurasi resource, bukan isi PII di dalam file.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['scan all S3 buckets to discover', 'pindai isi bucket S3', 'Ciri khas Amazon Macie'],
      ['Personally Identifiable Information (PII)', 'data sensitif / kartu kredit', 'Pilih Amazon Macie']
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
    q: {
      en: 'An application in Account A has been granted s3:GetObject in both its IAM role policy and Account B S3 bucket policy. However, when trying to download an SSE-KMS encrypted object stored in Account B, the application receives AccessDenied. What is the MOST likely cause and fix?',
      id: 'Sebuah aplikasi di Akun A sudah diberi izin s3:GetObject baik di IAM role policy-nya maupun di S3 bucket policy Akun B. Namun saat mencoba mengunduh objek terenkripsi SSE-KMS yang tersimpan di Akun B, aplikasi menerima AccessDenied. Apa penyebab dan perbaikan PALING mungkin?'
    },
    options: [
      { en: 'Cross-account KMS decryption requires kms:Decrypt permission in BOTH the KMS key policy in Account B AND the IAM role policy in Account A (using a Customer Managed Key, as AWS managed keys cannot be shared cross-account).', id: 'Dekripsi KMS lintas akun memerlukan izin kms:Decrypt di KEDUA tempat: KMS key policy di Akun B DAN IAM role policy di Akun A (memakai Customer Managed Key, karena AWS managed key tidak bisa dibagikan lintas akun).' },
      { en: 'The S3 bucket must have S3 Transfer Acceleration enabled before cross-account KMS decryption works.', id: 'Bucket S3 harus mengaktifkan S3 Transfer Acceleration sebelum dekripsi KMS lintas akun bisa berjalan.' },
      { en: 'Adding s3:* to the Account B bucket policy automatically grants KMS decryption permissions.', id: 'Menambahkan s3:* di bucket policy Akun B otomatis memberikan izin dekripsi KMS.' },
      { en: 'Switch the object to an AWS managed key (aws/s3) so Account A can decrypt it without editing key policies.', id: 'Ganti enkripsi objek ke AWS managed key (aws/s3) agar Akun A bisa mendekripsi tanpa mengedit key policy.' }
    ],
    answer: 0,
    why: {
      en: 'For cross-account access to SSE-KMS objects, you must use a Customer Managed Key (CMK), and BOTH the KMS Key Policy in Account B and the IAM policy in Account A must allow kms:Decrypt. AWS managed keys (aws/s3) cannot have their key policies edited for cross-account access.',
      id: 'Untuk akses lintas akun ke objek SSE-KMS, wajib memakai Customer Managed Key (CMK), serta KEDUA KMS Key Policy di Akun B dan IAM policy di Akun A harus mengizinkan kms:Decrypt. AWS managed key (aws/s3) tidak bisa diedit key policy-nya untuk akses lintas akun.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Transfer Acceleration optimizes upload/download speed and has no relation to KMS permissions.', id: 'Transfer Acceleration hanya mempercepat transfer, tidak berkaitan dengan izin KMS.' },
      { en: 'S3 bucket policies cannot grant KMS permissions; KMS evaluates its own key policy separately.', id: 'S3 bucket policy tidak bisa memberi izin KMS; KMS mengevaluasi key policy-nya secara terpisah.' },
      { en: 'AWS managed keys (aws/s3) cannot be shared with other AWS accounts; cross-account SSE-KMS requires a CMK.', id: 'AWS managed key (aws/s3) tidak bisa dibagikan lintas akun; SSE-KMS lintas akun wajib memakai CMK.' }
    ],
    keywords: [
      ['SSE-KMS encrypted object stored in Account B', 'objek SSE-KMS lintas akun', 'Wajib CMK + izin kms:Decrypt di kedua akun'],
      ['AccessDenied', 'ditolak saat dekripsi', 'Cek KMS Key Policy (Akun B) + IAM Policy (Akun A)']
    ],
    tip: {
      en: 'Cross-account SSE-KMS → Must use CMK + grant kms:Decrypt in BOTH Account B KMS Key Policy AND Account A IAM Policy.',
      id: 'SSE-KMS lintas akun → Wajib CMK + izinkan kms:Decrypt di KMS Key Policy Akun B DAN IAM Policy Akun A.'
    }
  },
  {
    id: 'saa-d1-38',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company wants to protect its Amazon RDS, Amazon EBS, and Amazon EFS backups against ransomware attacks—even if an attacker compromises an administrator role in the production AWS account. Backups must be immutable and isolated outside the production account and Region. Which solution meets these requirements?',
      id: 'Sebuah perusahaan ingin melindungi backup Amazon RDS, Amazon EBS, dan Amazon EFS dari serangan ransomware—bahkan jika penyerang membajak role administrator di akun AWS produksi. Backup harus tidak dapat dihapus (immutable) serta terisolasi di luar akun dan Region produksi. Solusi mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Store EBS and RDS snapshots in the same production account and tag them DoNotDelete=true.', id: 'Simpan snapshot EBS dan RDS di akun produksi yang sama lalu beri tag DoNotDelete=true.' },
      { en: 'Use AWS Backup with a Backup Plan that copies backups to a separate dedicated backup AWS account in another Region, and enable AWS Backup Vault Lock in Compliance mode.', id: 'Gunakan AWS Backup dengan Backup Plan yang menyalin backup ke akun AWS backup khusus terpisah di Region lain, lalu aktifkan AWS Backup Vault Lock dalam Compliance mode.' },
      { en: 'Enable Amazon GuardDuty in the production account to prevent snapshot deletion.', id: 'Aktifkan Amazon GuardDuty di akun produksi untuk memblokir penghapusan snapshot.' },
      { en: 'Replicate the database using RDS Multi-AZ within the production account.', id: 'Replikasikan database memakai RDS Multi-AZ di dalam akun produksi.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Backup supports centralized cross-account and cross-Region backup copies across RDS, EBS, and EFS. Enabling AWS Backup Vault Lock in Compliance mode enforces WORM immutability so compromised admins cannot delete or shorten backup retention.',
      id: 'AWS Backup mendukung penyalinan backup terpusat lintas akun dan lintas Region untuk RDS, EBS, dan EFS. Mengaktifkan AWS Backup Vault Lock mode Compliance menegakkan immutability WORM agar admin yang terkompromi sekalipun tidak bisa menghapus backup.'
    },
    wrong: [
      { en: 'Tags alone do not stop a compromised admin in the same account from deleting snapshots.', id: 'Tag semata tidak mencegah admin terkompromi di akun yang sama menghapus snapshot.' },
      { en: '', id: '' },
      { en: 'GuardDuty detects suspicious behavior asynchronously; it does not make backups immutable or block deletion.', id: 'GuardDuty hanya mendeteksi aktivitas mencurigakan, tidak membuat backup menjadi immutable.' },
      { en: 'RDS Multi-AZ provides high availability, not immutable backup isolation against ransomware or account compromise.', id: 'RDS Multi-AZ untuk High Availability, bukan isolasi backup tahan ransomware lintas akun.' }
    ],
    keywords: [
      ['immutable and isolated outside the production account and Region', 'backup WORM lintas akun & Region', 'AWS Backup + cross-account/cross-Region copy + Vault Lock'],
      ['Amazon RDS, Amazon EBS, and Amazon EFS backups', 'backup terpusat lintas layanan', 'Gunakan AWS Backup']
    ],
    tip: {
      en: 'Ransomware-proof multi-service backups → AWS Backup cross-account/Region copy + Vault Lock (WORM).',
      id: 'Backup multi-layanan tahan ransomware → AWS Backup copy lintas akun/Region + Vault Lock (WORM).'
    }
  },
  {
    id: 'saa-d1-39',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company has an existing unencrypted Amazon RDS for MySQL production database. A new compliance policy requires the database and all its snapshots to be encrypted at rest using an AWS KMS Customer Managed Key. How can a solutions architect encrypt this existing database?',
      id: 'Sebuah perusahaan memiliki database produksi Amazon RDS for MySQL yang belum terenkripsi. Kebijakan kepatuhan baru mewajibkan database tersebut beserta seluruh snapshot-nya dienkripsi at rest memakai AWS KMS Customer Managed Key. Bagaimana cara mengenkripsi database yang sudah ada ini?'
    },
    options: [
      { en: 'Modify the running RDS DB instance in place and check the Enable Encryption box.', id: 'Modifikasi instance DB RDS yang sedang berjalan secara langsung lalu centang kotak Enable Encryption.' },
      { en: 'Enable SSE-KMS on the VPC subnet hosting the RDS instance.', id: 'Aktifkan SSE-KMS pada subnet VPC yang menghosting instance RDS.' },
      { en: 'Take a snapshot of the unencrypted RDS instance, copy the snapshot with KMS encryption enabled, restore a new encrypted RDS instance from that encrypted snapshot, and cut over traffic.', id: 'Ambil snapshot dari instance RDS tak terenkripsi, salin snapshot tersebut dengan enkripsi KMS aktif, restore instance RDS terenkripsi baru dari snapshot itu, lalu alihkan trafik.' },
      { en: 'Attach an ACM certificate to the RDS DB instance to encrypt its storage volumes at rest.', id: 'Pasang sertifikat ACM pada instance DB RDS untuk mengenkripsi volume penyimpanannya at rest.' }
    ],
    answer: 2,
    why: {
      en: 'You cannot enable encryption in place on an existing unencrypted RDS database or EBS volume. The standard AWS pattern is: take a snapshot → copy the snapshot with encryption enabled → restore a new encrypted DB/volume from the encrypted snapshot.',
      id: 'Enkripsi tidak bisa langsung diaktifkan di tempat (in-place) pada RDS atau EBS yang sudah ada. Pola standar AWS adalah: buat snapshot → salin snapshot sambil aktifkan enkripsi KMS → restore DB/volume baru dari snapshot terenkripsi tersebut.'
    },
    wrong: [
      { en: 'Amazon RDS does not allow toggling encryption on an already-created unencrypted DB instance in place.', id: 'Amazon RDS tidak mengizinkan pengaktifan enkripsi in-place pada DB yang sudah terlanjur dibuat tak terenkripsi.' },
      { en: 'VPC subnets do not have an SSE-KMS encryption setting.', id: 'Subnet VPC tidak memiliki pengaturan enkripsi SSE-KMS.' },
      { en: '', id: '' },
      { en: 'ACM certificates provide TLS encryption in transit, not storage encryption at rest.', id: 'Sertifikat ACM hanya untuk enkripsi TLS in transit, bukan enkripsi penyimpanan at rest.' }
    ],
    keywords: [
      ['existing unencrypted Amazon RDS', 'enkripsi DB/EBS yang sudah ada', 'Tidak bisa in-place'],
      ['encrypted at rest using an AWS KMS', 'pola standar enkripsi ulang', 'Snapshot → Copy with encryption → Restore']
    ],
    tip: {
      en: 'Encrypt existing unencrypted RDS or EBS → Snapshot → Copy (encrypt with KMS) → Restore.',
      id: 'Enkripsi RDS atau EBS yang sudah ada → Snapshot → Copy (enkripsi KMS) → Restore.'
    }
  },
  {
    id: 'saa-d1-40',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A healthcare startup needs to download AWS SOC 2 Type II and ISO 27001 compliance reports, sign an AWS Business Associate Addendum (BAA) for HIPAA, and continuously collect automated evidence proving its own AWS resources adhere to HIPAA controls for external auditors. Which two AWS services should the startup use?',
      id: 'Sebuah startup kesehatan perlu mengunduh laporan kepatuhan AWS SOC 2 Type II dan ISO 27001, menandatangani Business Associate Addendum (BAA) AWS untuk HIPAA, serta secara terus-menerus mengumpulkan bukti otomatis bahwa resource AWS miliknya patuh terhadap kontrol HIPAA bagi auditor eksternal. Dua layanan AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon Inspector and AWS Trusted Advisor', id: 'Amazon Inspector dan AWS Trusted Advisor' },
      { en: 'AWS Secrets Manager and Amazon Macie', id: 'AWS Secrets Manager dan Amazon Macie' },
      { en: 'AWS Organizations and AWS Control Tower', id: 'AWS Organizations dan AWS Control Tower' },
      { en: 'AWS Artifact and AWS Audit Manager', id: 'AWS Artifact dan AWS Audit Manager' }
    ],
    answer: 3,
    why: {
      en: 'AWS Artifact is the self-service portal for downloading AWS compliance reports (SOC, ISO, PCI) and accepting agreements like the HIPAA BAA. AWS Audit Manager continuously maps AWS usage and logs into auditor-ready compliance evidence.',
      id: 'AWS Artifact adalah portal gratis untuk mengunduh laporan kepatuhan AWS (SOC, ISO, PCI) dan menandatangani perjanjian seperti BAA HIPAA. AWS Audit Manager otomatis mengumpulkan bukti kepatuhan siap audit secara berkelanjutan.'
    },
    wrong: [
      { en: 'Inspector scans software vulnerabilities and Trusted Advisor gives best-practice recommendations; neither provides SOC reports, BAA signing, or audit evidence packages.', id: 'Inspector memindai CVE dan Trusted Advisor memberi saran best practice; keduanya tidak menyediakan laporan SOC, BAA, atau paket bukti audit.' },
      { en: 'Secrets Manager rotates credentials and Macie discovers PII in S3.', id: 'Secrets Manager merotasi kredensial dan Macie menemukan PII di S3.' },
      { en: 'Organizations and Control Tower govern multi-account structure rather than hosting compliance report downloads and automated audit evidence.', id: 'Organizations dan Control Tower mengelola struktur multi-akun, bukan portal laporan kepatuhan atau pengumpul bukti audit.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['download AWS SOC 2 Type II and ISO 27001 compliance reports, sign an AWS Business Associate Addendum (BAA)', 'laporan compliance & BAA', 'Pilih AWS Artifact'],
      ['continuously collect automated evidence', 'kumpulkan bukti audit otomatis', 'Pilih AWS Audit Manager']
    ],
    tip: {
      en: 'Download AWS compliance docs/BAA → AWS Artifact; Automate ongoing audit evidence → AWS Audit Manager.',
      id: 'Unduh laporan compliance/BAA AWS → AWS Artifact; Kumpulkan bukti audit otomatis → AWS Audit Manager.'
    }
  },

  // ===================== DOMAIN 2: Design Resilient Architectures (35 questions) =====================
  {
    id: 'saa-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An online ticket platform experiences unpredictable 20x surges in booking requests during concert launches. Currently, the web tier calls the order-processing EC2 backend synchronously, causing timeouts and dropped orders whenever the backend cannot keep up. How should a solutions architect decouple these tiers for maximum resilience with the LEAST operational overhead?',
      id: 'Sebuah platform tiket online mengalami lonjakan request pemesanan 20x lipat tak terduga saat peluncuran konser. Saat ini web tier memanggil backend pemroses pesanan EC2 secara sinkron, menyebabkan timeout dan pesanan hilang saat backend kewalahan. Bagaimana cara memisahkan (decouple) kedua tier ini agar paling tangguh dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Place an Amazon SQS queue between the web tier and the order-processing Auto Scaling group, and scale worker instances based on queue depth.', id: 'Letakkan antrean Amazon SQS di antara web tier dan Auto Scaling group pemroses pesanan, lalu scale instance worker berdasarkan panjang antrean.' },
      { en: 'Double the instance size of the web servers and increase the HTTP request timeout on the Application Load Balancer to 10 minutes.', id: 'Gandakan ukuran instance web server dan perpanjang HTTP request timeout di Application Load Balancer menjadi 10 menit.' },
      { en: 'Install a self-managed message broker on a single large EC2 instance between the two tiers.', id: 'Pasang message broker yang dikelola sendiri di satu instance EC2 besar di antara kedua tier.' },
      { en: 'Write orders to local EBS volumes on the web servers and copy them every 15 minutes using rsync.', id: 'Tulis pesanan ke volume EBS lokal di web server lalu salin setiap 15 menit memakai rsync.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SQS is a fully managed queue that buffers sudden traffic spikes, decouples producers from consumers so no orders are dropped, and provides queue-depth metrics to scale backend workers independently.',
      id: 'Amazon SQS adalah antrean terkelola penuh yang meredam lonjakan traffic mendadak, memisahkan produser dari konsumer agar tidak ada pesanan hilang, serta menyediakan metrik panjang antrean untuk scaling worker secara independen.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Vertical scaling and long synchronous timeouts still leave the tiers tightly coupled and vulnerable to dropped connections during 20x spikes.', id: 'Vertical scaling dan timeout sinkron yang panjang tetap membuat kedua tier terikat erat dan rentan timeout saat lonjakan 20x.' },
      { en: 'A single self-managed EC2 broker introduces a single point of failure and unnecessary operational overhead.', id: 'Broker mandiri di satu EC2 menciptakan single point of failure dan beban perawatan tambahan.' },
      { en: 'Storing orders on local EBS volumes risks data loss if a web server terminates and fails to decouple reliably.', id: 'Menyimpan pesanan di EBS lokal web server berisiko kehilangan data bila server mati.' }
    ],
    keywords: [
      ['unpredictable 20x surges', 'lonjakan traffic mendadak', 'Butuh buffer antrean Amazon SQS'],
      ['decouple these tiers', 'pisahkan web tier & worker', 'SQS + Auto Scaling berdasarkan panjang antrean']
    ],
    tip: {
      en: 'Buffer spikes & decouple web tier from async workers → Amazon SQS + Auto Scaling.',
      id: 'Redam lonjakan & pisahkan web tier dari worker asinkron → Amazon SQS + Auto Scaling.'
    }
  },
  {
    id: 'saa-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A financial ledger microservice processes account debits and credits where events for the same account must be processed strictly in exact arrival order and never duplicated. Peak throughput reaches 5,000 transactions per second. Which Amazon SQS configuration should the architect select?',
      id: 'Sebuah microservice buku besar keuangan memproses debit dan kredit akun di mana event untuk akun yang sama wajib diproses tepat sesuai urutan kedatangan dan tidak boleh terduplikasi. Puncak throughput mencapai 5.000 transaksi per detik. Konfigurasi Amazon SQS mana yang harus dipilih?'
    },
    options: [
      { en: 'An SQS Standard queue with message timestamps sorted inside the consumer application.', id: 'SQS Standard queue dengan pengurutan timestamp pesan di dalam aplikasi konsumer.' },
      { en: 'An SQS FIFO queue using AccountId as the MessageGroupId, with High Throughput for FIFO queues enabled.', id: 'SQS FIFO queue yang memakai AccountId sebagai MessageGroupId, dengan fitur High Throughput for FIFO queues aktif.' },
      { en: 'A default SQS FIFO queue without batching or high throughput mode, because FIFO queues always provide unlimited throughput.', id: 'SQS FIFO queue default tanpa batching atau high throughput mode, karena FIFO queue selalu memiliki throughput tak terbatas.' },
      { en: 'An Amazon SNS Standard topic delivering directly to EC2 workers.', id: 'Topik Amazon SNS Standard yang mengirim langsung ke worker EC2.' }
    ],
    answer: 1,
    why: {
      en: 'SQS FIFO guarantees strict first-in-first-out ordering per MessageGroupId and exactly-once processing. Standard FIFO queues have default throughput limits (300 API calls/s, or 3,000/s with batching), so enabling High Throughput for FIFO queues is required to handle 5,000 TPS.',
      id: 'SQS FIFO menjamin urutan ketat per MessageGroupId dan pemrosesan exactly-once. FIFO standar punya batas throughput default (300 panggilan API/dtk, atau 3.000/dtk dengan batching), sehingga wajib mengaktifkan High Throughput for FIFO queues untuk 5.000 TPS.'
    },
    wrong: [
      { en: 'SQS Standard provides best-effort ordering and at-least-once delivery, which can reorder or duplicate financial transactions.', id: 'SQS Standard hanya memberi urutan best-effort dan at-least-once sehingga transaksi bisa tertukar atau ganda.' },
      { en: '', id: '' },
      { en: 'Default SQS FIFO queues do NOT have unlimited throughput; without high throughput mode they are limited to 300 messages/s (3,000/s batched).', id: 'SQS FIFO default TIDAK memiliki throughput tak terbatas; tanpa high throughput mode batasnya 300 pesan/dtk (3.000/dtk batched).' },
      { en: 'SNS Standard does not guarantee strict ordering, deduplication, or durable queuing.', id: 'SNS Standard tidak menjamin urutan ketat, deduplikasi, maupun antrean persisten.' }
    ],
    keywords: [
      ['strictly in exact arrival order and never duplicated', 'urutan ketat & exactly-once', 'Pilih SQS FIFO queue'],
      ['5,000 transactions per second', 'melebihi batas default FIFO', 'Aktifkan High Throughput for FIFO queues']
    ],
    tip: {
      en: 'Strict ordering + exactly-once → SQS FIFO (enable High Throughput mode when exceeding default FIFO TPS limits).',
      id: 'Urutan ketat + exactly-once → SQS FIFO (aktifkan High Throughput mode jika melebihi batas TPS default).'
    }
  },
  {
    id: 'saa-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An image-processing worker polls an Amazon SQS queue. Each large image takes up to 90 seconds to process, while the queue Visibility Timeout is still at the default 30 seconds. As a result, images are processed multiple times concurrently, and malformed files loop endlessly blocking workers. Which two changes fix both issues?',
      id: 'Sebuah worker pemroses gambar mengambil pesan dari antrean Amazon SQS. Setiap gambar besar butuh hingga 90 detik untuk diproses, sedangkan Visibility Timeout antrean masih di default 30 detik. Akibatnya gambar diproses berulang kali bersamaan, dan file rusak terus berputar tanpa henti. Dua perubahan mana yang memperbaiki kedua masalah ini?'
    },
    options: [
      { en: 'Decrease the Visibility Timeout to 10 seconds and enable Short Polling.', id: 'Turunkan Visibility Timeout menjadi 10 detik dan aktifkan Short Polling.' },
      { en: 'Switch from SQS to Amazon SNS so messages are deleted immediately on delivery.', id: 'Pindah dari SQS ke Amazon SNS agar pesan langsung terhapus saat dikirim.' },
      { en: 'Increase the SQS Visibility Timeout above 90 seconds (for example, 120–180 seconds) and configure a Dead-Letter Queue (DLQ) with a redrive policy (maxReceiveCount).', id: 'Naikkan SQS Visibility Timeout di atas 90 detik (misalnya 120–180 detik) dan konfigurasikan Dead-Letter Queue (DLQ) dengan redrive policy (maxReceiveCount).' },
      { en: 'Increase the SQS Message Retention Period to 14 days and disable message deletion.', id: 'Perpanjang SQS Message Retention Period menjadi 14 hari dan matikan penghapusan pesan.' }
    ],
    answer: 2,
    why: {
      en: 'When processing exceeds the Visibility Timeout, SQS makes the message visible to other workers again, causing duplicate processing. Setting Visibility Timeout longer than max processing time stops premature redelivery, and a DLQ isolates malformed messages after maxReceiveCount failures.',
      id: 'Saat pemrosesan lebih lama dari Visibility Timeout, pesan muncul lagi di antrean dan diambil worker lain sehingga diproses ganda. Menaikkan Visibility Timeout di atas waktu proses mencegah pemrosesan ganda, dan DLQ mengisolasi pesan rusak setelah gagal sebanyak maxReceiveCount.'
    },
    wrong: [
      { en: 'Lowering Visibility Timeout makes duplicate processing even worse, and short polling increases empty receive calls.', id: 'Menurunkan Visibility Timeout justru memperparah pemrosesan ganda, dan short polling menambah biaya request kosong.' },
      { en: 'SNS is pub/sub without durable pull-based worker queuing or DLQ inspection for worker retry cycles.', id: 'SNS bukan pull-based queue yang cocok untuk antrean worker gambar berdurasi panjang.' },
      { en: '', id: '' },
      { en: 'Message Retention Period controls how long unprocessed messages live in the queue, not duplicate in-flight processing or poison-pill isolation.', id: 'Message Retention Period hanya mengatur lama simpan pesan, bukan mencegah pemrosesan ganda atau pesan rusak.' }
    ],
    keywords: [
      ['takes up to 90 seconds to process, while the queue Visibility Timeout is still at the default 30 seconds', 'waktu proses > visibility timeout', 'Naikkan Visibility Timeout di atas waktu proses'],
      ['malformed files loop endlessly', 'pesan rusak berulang terus', 'Pasang Dead-Letter Queue (DLQ) + maxReceiveCount']
    ],
    tip: {
      en: 'SQS duplicate processing → Raise Visibility Timeout (> worker duration); Poison messages → Attach SQS DLQ.',
      id: 'Pesan SQS diproses ganda → Naikkan Visibility Timeout (> lama proses); Pesan rusak → Pasang SQS DLQ.'
    }
  },
  {
    id: 'saa-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'When a customer places an order on an e-commerce site, three independent microservices—Billing, Inventory, and Shipping Analytics—must each receive a copy of the order event and process it asynchronously at their own pace without losing messages if one service is temporarily down. Which messaging pattern should the architect implement?',
      id: 'Saat pelanggan memesan di situs e-commerce, tiga microservice independen—Billing, Inventory, dan Shipping Analytics—masing-masing harus menerima salinan event pesanan dan memprosesnya secara asinkron sesuai kecepatan sendiri tanpa kehilangan pesan jika satu layanan sempat mati. Pola messaging mana yang harus diterapkan?'
    },
    options: [
      { en: 'Have all three microservices poll the exact same single Amazon SQS queue.', id: 'Buat ketiga microservice mengambil pesan dari satu antrean Amazon SQS yang sama.' },
      { en: 'Have the checkout service make three sequential synchronous HTTP POST calls to each microservice.', id: 'Buat layanan checkout melakukan tiga panggilan HTTP POST sinkron berurutan ke tiap microservice.' },
      { en: 'Store orders in an Amazon ElastiCache Memcached cluster and have each microservice scan the cache.', id: 'Simpan pesanan di cluster Amazon ElastiCache Memcached lalu biarkan tiap microservice memindai cache.' },
      { en: 'Publish each order event to an Amazon SNS topic that fans out to three dedicated Amazon SQS queues, one per microservice.', id: 'Publikasikan setiap event pesanan ke satu topik Amazon SNS yang melakukan fan-out ke tiga antrean Amazon SQS terpisah, satu untuk tiap microservice.' }
    ],
    answer: 3,
    why: {
      en: 'The SNS fan-out to SQS pattern delivers a copy of each published message to multiple independent SQS queues simultaneously. Each microservice consumes and scales at its own pace and retains messages durably in its queue during outages.',
      id: 'Pola SNS fan-out ke SQS mengirimkan salinan setiap pesan ke beberapa antrean SQS terpisah secara bersamaan. Tiap microservice memproses dan melakukan scaling sendiri-sendiri serta pesan tetap aman di antrean saat ada gangguan.'
    },
    wrong: [
      { en: 'In a single SQS queue, once one microservice reads and deletes a message, the other two microservices will never receive it.', id: 'Pada satu antrean SQS yang sama, begitu satu microservice memproses dan menghapus pesan, dua layanan lain tidak akan menerimanya.' },
      { en: 'Synchronous sequential HTTP calls tightly couple checkout to all three services and drop updates if any service is down.', id: 'Panggilan HTTP sinkron mengikat erat checkout dengan ketiga layanan dan gagal bila salah satu mati.' },
      { en: 'Memcached is a volatile cache, not a durable event delivery or queuing mechanism.', id: 'Memcached adalah cache sementara di memori, bukan mekanisme pengiriman event yang tahan lama.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['three independent microservices', 'satu event ke banyak konsumer', 'Pola SNS fan-out ke beberapa SQS queue'],
      ['process it asynchronously at their own pace without losing messages', 'asinkron + tahan gangguan tiap service', 'Masing-masing service punya SQS queue sendiri']
    ],
    tip: {
      en: 'One event → multiple independent async microservices → SNS fan-out to dedicated SQS queues.',
      id: 'Satu event → banyak microservice asinkron independen → SNS fan-out ke masing-masing SQS queue.'
    }
  },
  {
    id: 'saa-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A company wants to trigger different downstream workflows whenever support tickets are updated in Zendesk (a third-party SaaS partner) and whenever specific custom application events occur, routing messages based on JSON attributes without writing custom webhook polling servers. Which AWS service is BEST suited for this?',
      id: 'Sebuah perusahaan ingin memicu workflow hilir berbeda setiap kali tiket dukungan diperbarui di Zendesk (mitra SaaS pihak ketiga) serta saat muncul event aplikasi kustom tertentu, dengan merutekan pesan berdasarkan atribut JSON tanpa menulis server webhook polling sendiri. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon EventBridge with a partner event bus and content-based event rules.', id: 'Amazon EventBridge dengan partner event bus dan aturan event berbasis konten.' },
      { en: 'Amazon SQS FIFO queue polling Zendesk via Long Polling.', id: 'Amazon SQS FIFO queue yang mem-poll Zendesk memakai Long Polling.' },
      { en: 'Amazon Kinesis Video Streams.', id: 'Amazon Kinesis Video Streams.' },
      { en: 'Amazon EC2 Auto Scaling scheduled actions.', id: 'Amazon EC2 Auto Scaling scheduled actions.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon EventBridge natively integrates with supported SaaS partners (including Zendesk, Datadog, Shopify, and others) via partner event buses and routes AWS, SaaS, and custom events using rich JSON content-filtering rules.',
      id: 'Amazon EventBridge terintegrasi langsung dengan mitra SaaS (seperti Zendesk, Datadog, Shopify) lewat partner event bus dan merutekan event AWS, SaaS, serta aplikasi kustom memakai aturan filter isi JSON.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SQS cannot natively ingest partner SaaS webhook streams or perform rich multi-target content-based event bus routing.', id: 'SQS tidak memiliki integrasi partner event bus SaaS maupun routing multi-target berbasis isi JSON seperti EventBridge.' },
      { en: 'Kinesis Video Streams ingests live video feeds from cameras, not SaaS ticket events.', id: 'Kinesis Video Streams untuk streaming video kamera, bukan event tiket SaaS.' },
      { en: 'Auto Scaling scheduled actions scale EC2 capacity on a timer, not event-driven SaaS routing.', id: 'Scheduled actions Auto Scaling hanya mengatur kapasitas EC2 terjadwal, bukan event routing SaaS.' }
    ],
    keywords: [
      ['Zendesk (a third-party SaaS partner)', 'integrasi event SaaS pihak ketiga', 'Keunggulan utama Amazon EventBridge'],
      ['routing messages based on JSON attributes', 'routing berbasis pola JSON', 'Amazon EventBridge event rules']
    ],
    tip: {
      en: 'SaaS partner events + JSON content-based event routing → Amazon EventBridge.',
      id: 'Event mitra SaaS + routing berbasis atribut JSON → Amazon EventBridge.'
    }
  },
  {
    id: 'saa-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An enterprise is migrating a legacy Java logistics application to AWS under a tight deadline. The application communicates between modules using standard JMS and AMQP protocols via an on-premises ActiveMQ broker, and the codebase cannot be rewritten to use proprietary AWS SDK APIs. Which managed AWS service should replace the self-managed broker?',
      id: 'Sebuah perusahaan memigrasikan aplikasi logistik Java legacy ke AWS dengan tenggat ketat. Aplikasi berkomunikasi antar modul memakai protokol standar JMS dan AMQP lewat broker ActiveMQ on-premises, dan kode tidak bisa ditulis ulang untuk memakai API SDK AWS. Layanan terkelola AWS mana yang harus menggantikan broker tersebut?'
    },
    options: [
      { en: 'Amazon SQS Standard', id: 'Amazon SQS Standard' },
      { en: 'Amazon MQ', id: 'Amazon MQ' },
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'Amazon SNS', id: 'Amazon SNS' }
    ],
    answer: 1,
    why: {
      en: 'Amazon MQ is a managed message broker for Apache ActiveMQ and RabbitMQ that supports industry-standard protocols (JMS, AMQP, MQTT, STOMP, OpenWire), letting legacy apps migrate with minimal or zero code changes.',
      id: 'Amazon MQ adalah message broker terkelola untuk Apache ActiveMQ dan RabbitMQ yang mendukung protokol standar (JMS, AMQP, MQTT, STOMP, OpenWire), sehingga aplikasi legacy bisa migrasi tanpa menulis ulang kode.'
    },
    wrong: [
      { en: 'Amazon SQS uses proprietary AWS HTTPS APIs and requires rewriting AMQP/JMS broker integration code.', id: 'Amazon SQS memakai API AWS tersendiri sehingga memaksa penulisan ulang kode broker JMS/AMQP.' },
      { en: '', id: '' },
      { en: 'EventBridge is a serverless JSON event bus, not a JMS/AMQP broker.', id: 'EventBridge adalah event bus JSON serverless, bukan broker JMS/AMQP.' },
      { en: 'SNS does not speak native AMQP/JMS broker protocols.', id: 'SNS tidak mendukung protokol broker native AMQP/JMS.' }
    ],
    keywords: [
      ['standard JMS and AMQP protocols via an on-premises ActiveMQ broker', 'protokol standar JMS/AMQP/ActiveMQ', 'Pilih Amazon MQ'],
      ['codebase cannot be rewritten', 'migrasi tanpa ubah kode', 'Amazon MQ menggantikan broker on-premises langsung']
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
    q: {
      en: 'An insurance claims workflow involves document extraction, fraud scoring, a manual adjuster approval pause that can wait up to 14 days for human sign-off, and automated payout with exact audit history and guaranteed single execution. Which AWS orchestration option should the architect select?',
      id: 'Sebuah alur klaim asuransi melibatkan ekstraksi dokumen, penilaian fraud, jeda persetujuan manual penilai yang bisa menunggu hingga 14 hari untuk tanda tangan manusia, serta pembayaran otomatis dengan riwayat audit lengkap dan jaminan eksekusi tepat sekali. Opsi orkestrasi AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'A single AWS Lambda function that sleeps while polling for human approval.', id: 'Satu fungsi AWS Lambda yang tidur sambil mem-poll persetujuan manusia.' },
      { en: 'AWS Step Functions Express Workflows.', id: 'AWS Step Functions Express Workflows.' },
      { en: 'AWS Step Functions Standard Workflows with a wait-for-callback task token.', id: 'AWS Step Functions Standard Workflows dengan task token wait-for-callback.' },
      { en: 'Amazon SQS delay queue with a 14-day visibility timeout.', id: 'Antrean delay Amazon SQS dengan visibility timeout 14 hari.' }
    ],
    answer: 2,
    why: {
      en: 'Step Functions Standard Workflows run for up to 1 year, support pause-and-resume human approval via callback task tokens, maintain complete execution audit history, and provide exactly-once execution semantics.',
      id: 'Step Functions Standard Workflows dapat berjalan hingga 1 tahun, mendukung jeda persetujuan manusia lewat callback task token, menyimpan riwayat audit lengkap, dan menjamin eksekusi exactly-once.'
    },
    wrong: [
      { en: 'AWS Lambda has a hard maximum execution timeout of 15 minutes and cannot sleep for 14 days.', id: 'AWS Lambda punya batas eksekusi maksimum 15 menit sehingga tidak bisa menunggu 14 hari.' },
      { en: 'Step Functions Express Workflows have a maximum duration of 5 minutes and at-least-once semantics.', id: 'Step Functions Express Workflows maksimal hanya 5 menit dan bersifat at-least-once.' },
      { en: '', id: '' },
      { en: 'SQS maximum Visibility Timeout is 12 hours (not 14 days) and does not provide state-machine workflow orchestration.', id: 'Batas maksimum Visibility Timeout SQS adalah 12 jam (bukan 14 hari) dan SQS bukan orkestrator state machine.' }
    ],
    keywords: [
      ['wait up to 14 days for human sign-off', 'workflow panjang & tunggu persetujuan manusia', 'Step Functions Standard Workflows (maks 1 tahun)'],
      ['exact audit history and guaranteed single execution', 'audit penuh & exactly-once', 'Standard Workflows (bukan Express)']
    ],
    tip: {
      en: 'Step Functions: Standard = up to 1 year, exactly-once, audit history; Express = up to 5 min, high volume, at-least-once.',
      id: 'Step Functions: Standard = hingga 1 tahun, exactly-once, riwayat audit; Express = hingga 5 mnt, volume tinggi, at-least-once.'
    }
  },
  {
    id: 'saa-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An IoT telemetry pipeline must run a short 3-second multi-step enrichment and validation workflow at a rate of 40,000 executions per second. The steps are idempotent, and cost efficiency is a primary concern. Which Step Functions workflow type should the architect use?',
      id: 'Sebuah pipeline telemetri IoT harus menjalankan workflow pengayaan dan validasi multi-langkah singkat berdurasi 3 detik pada laju 40.000 eksekusi per detik. Setiap langkah bersifat idempotent, dan efisiensi biaya menjadi prioritas utama. Tipe workflow Step Functions mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Step Functions Standard Workflows', id: 'AWS Step Functions Standard Workflows' },
      { en: 'Amazon SWF (Simple Workflow Service)', id: 'Amazon SWF (Simple Workflow Service)' },
      { en: 'A fleet of EC2 instances running custom cron jobs', id: 'Armada instance EC2 yang menjalankan cron job kustom' },
      { en: 'AWS Step Functions Express Workflows', id: 'AWS Step Functions Express Workflows' }
    ],
    answer: 3,
    why: {
      en: 'Step Functions Express Workflows are built for high-volume, short-duration (< 5 minutes) event-processing workloads (over 100,000 events/sec), billed by number of executions and duration rather than per state transition—making them dramatically cheaper than Standard Workflows at 40,000/sec.',
      id: 'Step Functions Express Workflows dirancang untuk beban volume tinggi berdurasi pendek (< 5 menit) hingga >100.000 event/detik, ditagih berdasarkan jumlah eksekusi dan durasi (bukan per transisi state), sehingga jauh lebih hemat dibanding Standard Workflows.'
    },
    wrong: [
      { en: 'Standard Workflows are billed per state transition and have lower start-rate quotas, making them far more expensive for 40,000 short executions/sec.', id: 'Standard Workflows ditagih per transisi state dan punya batas laju start lebih rendah sehingga jauh lebih mahal untuk 40.000 eksekusi/detik.' },
      { en: 'Amazon SWF is a legacy service with higher operational effort; Step Functions is the recommended modern orchestrator.', id: 'Amazon SWF adalah layanan lama dengan beban pengelolaan lebih tinggi; Step Functions adalah pilihan modern.' },
      { en: 'Custom EC2 cron fleets add heavy operational overhead and cannot gracefully handle 40,000 event-driven workflows/sec.', id: 'Cron job di EC2 menambah beban operasional tinggi dan tidak cocok untuk 40.000 event/detik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['short 3-second multi-step', 'durasi < 5 menit', 'Cocok dengan Step Functions Express'],
      ['40,000 executions per second', 'volume tinggi & idempotent', 'Step Functions Express Workflows jauh lebih murah']
    ],
    tip: {
      en: 'High-volume (>thousands/sec), short (<5 min), idempotent workflows → Step Functions Express Workflows.',
      id: 'Workflow volume tinggi, singkat (<5 menit), idempotent → Step Functions Express Workflows.'
    }
  },
  {
    id: 'saa-d2-09',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A data team runs a containerized Python ETL job every hour that processes large genomics files and takes 40 minutes to complete. They want a serverless compute option with the LEAST operational overhead and no EC2 instances to patch or manage. Which service should they choose?',
      id: 'Sebuah tim data menjalankan job ETL Python berbasis container setiap jam untuk memproses file genomik besar yang butuh waktu 40 menit. Mereka menginginkan opsi komputasi serverless dengan beban operasional PALING kecil tanpa instance EC2 untuk di-patch atau dikelola. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon ECS scheduled task running on AWS Fargate triggered by Amazon EventBridge.', id: 'Tugas terjadwal Amazon ECS yang berjalan di AWS Fargate dan dipicu oleh Amazon EventBridge.' },
      { en: 'A single AWS Lambda function configured with 10,240 MB of memory.', id: 'Satu fungsi AWS Lambda yang dikonfigurasi dengan memori 10.240 MB.' },
      { en: 'Amazon ECS running on the EC2 launch type with manually patched instances.', id: 'Amazon ECS pada EC2 launch type dengan instance yang di-patch manual.' },
      { en: 'AWS Elastic Beanstalk running in a single-instance environment.', id: 'AWS Elastic Beanstalk dalam environment single-instance.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Lambda has a strict maximum execution duration of 15 minutes, so a 40-minute containerized task cannot run in a single Lambda invocation. ECS on AWS Fargate runs containers serverlessly with no duration limit and zero EC2 management.',
      id: 'AWS Lambda memiliki batas eksekusi maksimum 15 menit sehingga tugas 40 menit tidak dapat berjalan di satu eksekusi Lambda. ECS di AWS Fargate menjalankan container secara serverless tanpa batas waktu 15 menit dan tanpa mengelola EC2.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Even at maximum memory (10,240 MB), AWS Lambda cannot exceed its 15-minute execution timeout.', id: 'Meskipun memorinya maksimal (10.240 MB), AWS Lambda tetap tidak bisa melebihi batas timeout 15 menit.' },
      { en: 'ECS on EC2 requires managing and patching the underlying EC2 host instances, violating the least-overhead requirement.', id: 'ECS dengan EC2 launch type mengharuskan tim mengelola dan melakukan patching host EC2.' },
      { en: 'Elastic Beanstalk manages long-running EC2 web servers rather than serverless scheduled container jobs.', id: 'Elastic Beanstalk menjalankan server EC2 untuk web app, bukan job container serverless terjadwal.' }
    ],
    keywords: [
      ['takes 40 minutes to complete', 'melebihi batas 15 menit Lambda', 'Tidak bisa di satu Lambda; pilih Fargate/ECS'],
      ['serverless compute option with the LEAST operational overhead', 'container serverless tanpa urus EC2', 'ECS on AWS Fargate + EventBridge']
    ],
    tip: {
      en: 'Lambda max timeout = 15 minutes → Longer serverless container jobs use ECS/EKS on AWS Fargate (or AWS Batch).',
      id: 'Timeout maks Lambda = 15 menit → Job container serverless lebih lama pakai ECS/EKS di AWS Fargate (atau AWS Batch).'
    }
  },
  {
    id: 'saa-d2-10',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A checkout API built with Amazon API Gateway and AWS Lambda (Java runtime) normally responds in 80 ms, but experiences 2.5-second latency spikes whenever traffic scales up after quiet periods. Business stakeholders require consistent sub-200 ms response times even during sudden morning traffic surges. Which Lambda feature directly solves this?',
      id: 'Sebuah API checkout yang dibangun memakai Amazon API Gateway dan AWS Lambda (runtime Java) biasanya merespons dalam 80 ms, namun mengalami lonjakan latensi 2,5 detik setiap kali traffic naik setelah periode sepi. Pemangku kepentingan mewajibkan respons konsisten di bawah 200 ms bahkan saat lonjakan pagi mendadak. Fitur Lambda mana yang langsung menyelesaikan ini?'
    },
    options: [
      { en: 'Increase Lambda Reserved Concurrency to 500.', id: 'Naikkan Lambda Reserved Concurrency menjadi 500.' },
      { en: 'Configure Lambda Provisioned Concurrency (with Application Auto Scaling schedule for morning surges).', id: 'Konfigurasikan Lambda Provisioned Concurrency (dengan jadwal Application Auto Scaling untuk lonjakan pagi).' },
      { en: 'Increase the Lambda ephemeral /tmp storage from 512 MB to 10 GB.', id: 'Naikkan penyimpanan sementara /tmp Lambda dari 512 MB menjadi 10 GB.' },
      { en: 'Attach a Dead-Letter Queue (DLQ) to the Lambda function.', id: 'Pasang Dead-Letter Queue (DLQ) pada fungsi Lambda.' }
    ],
    answer: 1,
    why: {
      en: 'Provisioned Concurrency keeps a specified number of Lambda execution environments pre-initialized and warm, eliminating cold-start latency spikes (especially noticeable on JVM/Java runtimes).',
      id: 'Provisioned Concurrency menjaga sejumlah environment eksekusi Lambda tetap siap dan hangat (pre-initialized), sehingga menghilangkan lonjakan latensi cold start (terutama di runtime Java).'
    },
    wrong: [
      { en: 'Reserved Concurrency reserves capacity from the account pool and caps maximum concurrency, but does NOT keep execution environments pre-warmed against cold starts.', id: 'Reserved Concurrency hanya memesan kuota dan membatasi konkurensi maksimum, TIDAK membuat environment tetap hangat untuk mencegah cold start.' },
      { en: '', id: '' },
      { en: 'Increasing /tmp scratch space does not eliminate runtime initialization cold starts.', id: 'Menambah ruang disk /tmp tidak menghilangkan cold start inisialisasi runtime.' },
      { en: 'A DLQ captures failed asynchronous invocations and does not reduce synchronous API latency.', id: 'DLQ hanya menangkap kegagalan eksekusi asinkron, bukan menurunkan latensi API sinkron.' }
    ],
    keywords: [
      ['2.5-second latency spikes whenever traffic scales up', 'latensi cold start Lambda', 'Gunakan Lambda Provisioned Concurrency'],
      ['consistent sub-200 ms response times', 'hindari cold start di API', 'Provisioned Concurrency (bukan Reserved Concurrency)']
    ],
    tip: {
      en: 'Lambda: Provisioned Concurrency = pre-warmed (no cold starts); Reserved Concurrency = cap & reserve quota.',
      id: 'Lambda: Provisioned Concurrency = hangat siap pakai (tanpa cold start); Reserved Concurrency = batas & reservasi kuota.'
    }
  },
  {
    id: 'saa-d2-11',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A non-critical batch AWS Lambda function runs in the same AWS Region as mission-critical checkout Lambda functions. When a large S3 upload burst triggers thousands of concurrent invocations of the batch function, it consumes the entire account regional concurrency limit and throttles the checkout API. How can the architect isolate and cap the batch function?',
      id: 'Sebuah fungsi AWS Lambda batch non-kritis berjalan di Region AWS yang sama dengan fungsi Lambda checkout yang kritis. Saat lonjakan upload S3 memicu ribuan eksekusi bersamaan pada fungsi batch, kuota konkurensi regional akun habis dan menyebabkan API checkout terkena throttling. Bagaimana cara mengisolasi dan membatasi fungsi batch tersebut?'
    },
    options: [
      { en: 'Enable Lambda Provisioned Concurrency on the batch function.', id: 'Aktifkan Lambda Provisioned Concurrency pada fungsi batch.' },
      { en: 'Increase the batch function memory to 10,240 MB.', id: 'Naikkan memori fungsi batch menjadi 10.240 MB.' },
      { en: 'Set Lambda Reserved Concurrency on the batch function to a strict cap (and optionally reserve guaranteed concurrency for the checkout function).', id: 'Atur Lambda Reserved Concurrency pada fungsi batch dengan batas ketat (dan secara opsional pesan konkurensi terjamin untuk fungsi checkout).' },
      { en: 'Move the S3 bucket to S3 Intelligent-Tiering.', id: 'Pindahkan bucket S3 ke S3 Intelligent-Tiering.' }
    ],
    answer: 2,
    why: {
      en: 'Reserved Concurrency acts both as a maximum concurrency limit for a function (preventing a noisy batch job from starving other functions or overwhelming downstream databases) and as a guaranteed slice of the account regional concurrency pool.',
      id: 'Reserved Concurrency berfungsi sekaligus sebagai batas maksimum konkurensi (mencegah fungsi batch menyedot habis kuota fungsi lain) dan jaminan kuota khusus dari pool regional akun.'
    },
    wrong: [
      { en: 'Provisioned Concurrency pre-warms instances for low latency; it does not stop a function from scaling beyond that number and starving other functions.', id: 'Provisioned Concurrency hanya menghangatkan instance, tidak membatasi fungsi agar tidak melebihi kuota.' },
      { en: 'Increasing memory gives more CPU per invocation but does not cap how many concurrent executions the batch function can launch.', id: 'Menaikkan memori hanya menambah CPU per eksekusi, bukan membatasi jumlah eksekusi bersamaan.' },
      { en: '', id: '' },
      { en: 'S3 storage classes have no effect on Lambda concurrency quotas.', id: 'Kelas penyimpanan S3 tidak memengaruhi kuota konkurensi Lambda.' }
    ],
    keywords: [
      ['consumes the entire account regional concurrency limit', 'satu fungsi habiskan kuota akun', 'Batasi dengan Lambda Reserved Concurrency'],
      ['isolate and cap the batch function', 'tetapkan batas maksimum konkurensi', 'Reserved Concurrency = cap + guaranteed pool']
    ],
    tip: {
      en: 'Cap a noisy Lambda function or protect critical functions / downstream DBs → Lambda Reserved Concurrency.',
      id: 'Batasi fungsi Lambda berisik atau lindungi fungsi kritis / DB hilir → Lambda Reserved Concurrency.'
    }
  },
  {
    id: 'saa-d2-12',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A small startup is containerizing its Node.js microservices and wants to deploy them behind an Application Load Balancer with automatic scaling, task-level IAM roles, and ZERO EC2 host management, patching, or cluster capacity planning. Which container architecture is the MOST operationally efficient?',
      id: 'Sebuah startup kecil mengemas microservice Node.js ke container dan ingin men-deploy-nya di belakang Application Load Balancer dengan scaling otomatis, IAM role per task, dan NOL pengelolaan host EC2, patching, atau perencanaan kapasitas cluster. Arsitektur container mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Self-managed Kubernetes installed on Amazon EC2 instances across two Availability Zones.', id: 'Kubernetes yang dikelola sendiri pada instance Amazon EC2 di dua Availability Zone.' },
      { en: 'Amazon ECS with the EC2 launch type using manually managed Auto Scaling groups.', id: 'Amazon ECS dengan EC2 launch type memakai Auto Scaling group yang dikelola manual.' },
      { en: 'Amazon EKS running self-managed GPU worker nodes.', id: 'Amazon EKS yang menjalankan worker node GPU yang dikelola sendiri.' },
      { en: 'Amazon ECS with the AWS Fargate launch type, ECS Service Auto Scaling, and IAM roles for tasks.', id: 'Amazon ECS dengan AWS Fargate launch type, ECS Service Auto Scaling, dan IAM roles for tasks.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon ECS on AWS Fargate is AWS-native and completely serverless for containers: AWS manages the underlying compute infrastructure, patching, and capacity while supporting ALB integration, Service Auto Scaling, and per-task IAM roles.',
      id: 'Amazon ECS dengan AWS Fargate bersifat native AWS dan sepenuhnya serverless untuk container: AWS mengelola seluruh server dasar, patching, dan kapasitas sembari mendukung integrasi ALB, Service Auto Scaling, dan IAM role per task.'
    },
    wrong: [
      { en: 'Self-managed Kubernetes on EC2 has the highest operational burden.', id: 'Kubernetes mandiri di EC2 memiliki beban operasional paling berat.' },
      { en: 'ECS on EC2 launch type still requires patching AMIs and managing cluster EC2 capacity.', id: 'ECS dengan EC2 launch type tetap menuntut patching AMI dan pengelolaan kapasitas EC2.' },
      { en: 'EKS with self-managed GPU nodes adds Kubernetes complexity and unneeded hardware management.', id: 'EKS dengan worker node GPU mandiri menambah kerumitan Kubernetes dan pengelolaan server yang tak perlu.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ZERO EC2 host management, patching', 'tanpa kelola host EC2', 'Gunakan AWS Fargate launch type'],
      ['MOST operationally efficient', 'beban ops paling kecil untuk container', 'Amazon ECS on AWS Fargate']
    ],
    tip: {
      en: 'Run containers with LEAST operational overhead → Amazon ECS with AWS Fargate launch type.',
      id: 'Jalankan container dengan beban operasional PALING kecil → Amazon ECS dengan AWS Fargate launch type.'
    }
  },
  {
    id: 'saa-d2-13',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An online store runs a fleet of web servers in an EC2 Auto Scaling group behind an Application Load Balancer. Currently, shopping cart sessions are stored in local server memory, so whenever Auto Scaling scales in or replaces an unhealthy instance, shoppers lose their carts. How should a solutions architect redesign session management?',
      id: 'Sebuah toko online menjalankan armada web server dalam EC2 Auto Scaling group di belakang Application Load Balancer. Saat ini sesi keranjang belanja disimpan di memori lokal server, sehingga setiap kali Auto Scaling melakukan scale-in atau mengganti instance rusak, isi keranjang pembeli hilang. Bagaimana cara mendesain ulang manajemen sesi?'
    },
    options: [
      { en: 'Externalize session state to Amazon ElastiCache (Valkey/Redis OSS) or Amazon DynamoDB so the EC2 web tier becomes completely stateless.', id: 'Pindahkan state sesi ke luar menuju Amazon ElastiCache (Valkey/Redis OSS) atau Amazon DynamoDB agar web tier EC2 menjadi sepenuhnya stateless.' },
      { en: 'Enable ALB Sticky Sessions so users always hit the same EC2 instance even after it is terminated.', id: 'Aktifkan ALB Sticky Sessions agar pengguna selalu diarahkan ke instance EC2 yang sama bahkan setelah instance di-terminate.' },
      { en: 'Disable Auto Scaling scale-in actions permanently so EC2 instances are never terminated.', id: 'Matikan aksi scale-in Auto Scaling selamanya agar instance EC2 tidak pernah di-terminate.' },
      { en: 'Store session files on EC2 Instance Store volumes so they survive instance replacement.', id: 'Simpan file sesi pada volume EC2 Instance Store agar bertahan saat instance diganti.' }
    ],
    answer: 0,
    why: {
      en: 'Decoupling session state from compute instances into a fast shared store like Amazon ElastiCache or DynamoDB makes the web tier stateless, enabling seamless horizontal scaling and fault tolerance without losing user carts.',
      id: 'Memisahkan state sesi dari server compute ke penyimpanan bersama cepat seperti Amazon ElastiCache atau DynamoDB membuat web tier menjadi stateless, sehingga scaling horizontal dan penggantian server berjalan mulus tanpa menghilangkan keranjang pengguna.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Sticky sessions only pin traffic while an instance is alive; once Auto Scaling terminates or replaces that instance, the local session is still lost.', id: 'Sticky sessions hanya mengarahkan ke server yang sama selama hidup; begitu instance di-terminate, sesi lokal tetap hilang.' },
      { en: 'Disabling scale-in wastes money and still fails when hardware issues or crashes replace an instance.', id: 'Mematikan scale-in memboroskan biaya dan tetap tidak menyelamatkan sesi bila server crash.' },
      { en: 'EC2 Instance Store is ephemeral local storage tied to one host and is wiped when an instance stops or terminates.', id: 'EC2 Instance Store adalah penyimpanan sementara yang ikut terhapus saat instance berhenti atau diganti.' }
    ],
    keywords: [
      ['shopping cart sessions are stored in local server memory', 'web tier stateful', 'Jadikan stateless dengan external session store'],
      ['Auto Scaling scales in or replaces an unhealthy instance', 'sesi hilang saat scale-in/failover', 'Simpan session di ElastiCache atau DynamoDB']
    ],
    tip: {
      en: 'Make Auto Scaling web tier stateless → Move session state to ElastiCache or DynamoDB (sticky sessions do NOT survive termination).',
      id: 'Jadikan web tier Auto Scaling stateless → Pindahkan sesi ke ElastiCache atau DynamoDB (sticky session tidak selamat saat terminate).'
    }
  },
  {
    id: 'saa-d2-14',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A weather data company exposes a public REST API backed by AWS Lambda that serves hourly forecasts to thousands of mobile apps. The company needs per-client API key throttling, usage plans for paid tiers, and response caching for 5 minutes to reduce redundant Lambda invocations. Which AWS service should sit in front of Lambda?',
      id: 'Sebuah perusahaan data cuaca mengekspos REST API publik di depan AWS Lambda yang menyajikan prakiraan per jam ke ribuan aplikasi mobile. Perusahaan membutuhkan pembatasan (throttling) API key per klien, usage plans untuk paket berbayar, serta caching respons selama 5 menit untuk menekan pemanggilan Lambda berulang. Layanan AWS mana yang harus dipasang di depan Lambda?'
    },
    options: [
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Amazon API Gateway (REST API) with Usage Plans, API Keys, and stage caching enabled.', id: 'Amazon API Gateway (REST API) dengan Usage Plans, API Keys, dan stage caching aktif.' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' },
      { en: 'Amazon SQS', id: 'Amazon SQS' }
    ],
    answer: 1,
    why: {
      en: 'Amazon API Gateway REST APIs natively provide API keys, tiered Usage Plans with per-client rate/burst throttling, and built-in stage caching to serve repeated forecast queries without invoking Lambda.',
      id: 'Amazon API Gateway REST API menyediakan fitur bawaan API keys, Usage Plans berjenjang dengan throttling per klien, serta stage caching untuk melayani permintaan berulang tanpa memanggil Lambda.'
    },
    wrong: [
      { en: 'NLB operates at Layer 4 TCP/UDP and does not support Lambda targets, API keys, usage plans, or HTTP response caching.', id: 'NLB bekerja di Layer 4 TCP/UDP dan tidak mendukung target Lambda, API key, usage plan, maupun HTTP caching.' },
      { en: '', id: '' },
      { en: 'Global Accelerator accelerates network routing but does not provide API management, usage plans, or HTTP response caching.', id: 'Global Accelerator mempercepat routing jaringan, bukan manajemen API, usage plan, atau caching HTTP.' },
      { en: 'SQS is an asynchronous message queue, not a synchronous REST API front end.', id: 'SQS adalah antrean asinkron, bukan gerbang REST API sinkron.' }
    ],
    keywords: [
      ['per-client API key throttling, usage plans', 'API keys & usage plans', 'Fitur khusus Amazon API Gateway REST API'],
      ['response caching for 5 minutes', 'caching API untuk hemat Lambda', 'API Gateway stage caching']
    ],
    tip: {
      en: 'REST API management + API keys + Usage Plans + stage caching → Amazon API Gateway (REST API).',
      id: 'Manajemen REST API + API keys + Usage Plans + caching → Amazon API Gateway (REST API).'
    }
  },
  {
    id: 'saa-d2-15',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A collaborative field-service mobile app needs to combine data from Amazon DynamoDB and Amazon Aurora into a single GraphQL endpoint, push real-time job updates to connected devices, and support automatic offline data synchronization when technicians enter areas without cellular coverage. Which AWS service fits best?',
      id: 'Sebuah aplikasi mobile kolaboratif petugas lapangan perlu menggabungkan data dari Amazon DynamoDB dan Amazon Aurora ke dalam satu endpoint GraphQL, mendorong pembaruan tugas secara real-time ke perangkat terhubung, dan mendukung sinkronisasi offline otomatis saat teknisi masuk area tanpa sinyal seluler. Layanan AWS mana yang paling cocok?'
    },
    options: [
      { en: 'Amazon API Gateway REST API', id: 'Amazon API Gateway REST API' },
      { en: 'Application Load Balancer with WebSockets', id: 'Application Load Balancer dengan WebSockets' },
      { en: 'AWS AppSync', id: 'AWS AppSync' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' }
    ],
    answer: 2,
    why: {
      en: 'AWS AppSync is a fully managed serverless GraphQL API service that resolves queries across multiple data sources (DynamoDB, Aurora, Lambda, OpenSearch), delivers real-time pub/sub subscriptions, and provides built-in offline data sync.',
      id: 'AWS AppSync adalah layanan API GraphQL serverless terkelola yang menggabungkan banyak sumber data (DynamoDB, Aurora, Lambda, OpenSearch), mengirim langganan real-time, serta mendukung sinkronisasi offline bawaan.'
    },
    wrong: [
      { en: 'API Gateway does not natively provide a managed GraphQL engine or built-in offline mobile sync.', id: 'API Gateway tidak menyediakan mesin GraphQL terkelola atau sinkronisasi offline bawaan.' },
      { en: 'An ALB only forwards traffic and does not provide GraphQL schema resolution or offline sync.', id: 'ALB hanya meneruskan trafik tanpa mesin GraphQL atau sinkronisasi offline.' },
      { en: '', id: '' },
      { en: 'Amazon AppFlow transfers data between SaaS apps (like Salesforce) and AWS services, not mobile GraphQL APIs.', id: 'Amazon AppFlow mentransfer data antara aplikasi SaaS dan layanan AWS, bukan API GraphQL mobile.' }
    ],
    keywords: [
      ['single GraphQL endpoint', 'API GraphQL terkelola', 'Ciri khas AWS AppSync'],
      ['real-time job updates to connected devices, and support automatic offline data synchronization', 'real-time + offline mobile sync', 'Pilih AWS AppSync']
    ],
    tip: {
      en: 'Managed GraphQL + real-time subscriptions + offline mobile sync → AWS AppSync.',
      id: 'GraphQL terkelola + update real-time + sinkronisasi offline → AWS AppSync.'
    }
  },
  {
    id: 'saa-d2-16',
    domain: 2,
    task: '2.1',
    q: {
      en: 'External retail partners upload daily inventory CSV files using legacy SFTP clients that cannot be updated to use the S3 API. Currently, the company maintains two EC2 SFTP servers manually. The company wants a highly available, fully managed SFTP solution that stores uploaded files directly in Amazon S3 with the LEAST operational overhead. What should the architect recommend?',
      id: 'Mitra ritel eksternal mengunggah file CSV inventaris harian memakai klien SFTP lama yang tidak bisa diubah untuk memakai API S3. Saat ini perusahaan merawat dua server SFTP di EC2 secara manual. Perusahaan menginginkan solusi SFTP terkelola penuh dan highly available yang langsung menyimpan file ke Amazon S3 dengan beban operasional PALING kecil. Apa yang harus direkomendasikan?'
    },
    options: [
      { en: 'Deploy an SFTP container on Amazon EKS backed by EBS.', id: 'Deploy container SFTP di Amazon EKS dengan backend EBS.' },
      { en: 'Use AWS DataSync agents installed on each partner server.', id: 'Gunakan agen AWS DataSync yang dipasang di setiap server mitra.' },
      { en: 'Enable S3 Transfer Acceleration and ask partners to switch to HTTP PUT.', id: 'Aktifkan S3 Transfer Acceleration dan minta mitra beralih ke HTTP PUT.' },
      { en: 'Configure AWS Transfer Family with an SFTP endpoint backed directly by Amazon S3.', id: 'Konfigurasikan AWS Transfer Family dengan endpoint SFTP yang langsung menyimpan ke Amazon S3.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Transfer Family provides fully managed, highly available SFTP, FTPS, FTP, and AS2 endpoints directly over Amazon S3 or Amazon EFS, eliminating EC2 SFTP server maintenance while keeping partner clients unchanged.',
      id: 'AWS Transfer Family menyediakan endpoint SFTP, FTPS, FTP, dan AS2 yang terkelola penuh dan highly available langsung di atas Amazon S3 atau EFS, menghapus perawatan server SFTP di EC2 tanpa mengubah klien mitra.'
    },
    wrong: [
      { en: 'Running SFTP containers on EKS still adds cluster operational overhead and EBS is single-AZ.', id: 'Menjalankan SFTP di EKS tetap menambah beban pengelolaan cluster dan EBS hanya single-AZ.' },
      { en: 'DataSync requires installing agents on source infrastructure and is for bulk sync rather than external partner SFTP endpoints.', id: 'DataSync butuh pemasangan agen di sisi sumber dan bukan pengganti endpoint SFTP untuk mitra eksternal.' },
      { en: 'Partners cannot change their legacy SFTP clients to HTTP PUT.', id: 'Klien SFTP legacy milik mitra tidak dapat diubah ke HTTP PUT.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['legacy SFTP clients', 'mitra pakai SFTP', 'Gunakan AWS Transfer Family'],
      ['fully managed SFTP solution that stores uploaded files directly in Amazon S3', 'SFTP terkelola langsung ke S3', 'AWS Transfer Family + S3']
    ],
    tip: {
      en: 'Managed SFTP / FTPS / FTP directly to S3 or EFS → AWS Transfer Family.',
      id: 'SFTP / FTPS / FTP terkelola langsung ke S3 atau EFS → AWS Transfer Family.'
    }
  },
  {
    id: 'saa-d2-17',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An online media platform allows users to upload raw 4K videos to an Amazon S3 bucket. Whenever a new video arrives, the platform must automatically transcode it into multiple mobile- and web-friendly streaming formats with the LEAST operational overhead and using a current, supported AWS media service. Which architecture should the architect design?',
      id: 'Sebuah platform media online mengizinkan pengguna mengunggah video mentah 4K ke bucket Amazon S3. Setiap kali video baru masuk, platform harus otomatis melakukan transcoding ke berbagai format streaming ramah mobile dan web dengan beban operasional PALING kecil memakai layanan media AWS yang aktif dan didukung saat ini. Arsitektur mana yang harus dirancang?'
    },
    options: [
      { en: 'Configure S3 Event Notifications to trigger an AWS Lambda function that submits transcoding jobs to AWS Elemental MediaConvert, outputting converted files to a destination S3 bucket.', id: 'Konfigurasikan S3 Event Notifications untuk memicu AWS Lambda yang mengirim job transcoding ke AWS Elemental MediaConvert, lalu menyimpan hasilnya ke bucket S3 tujuan.' },
      { en: 'Configure S3 Event Notifications to invoke Amazon Elastic Transcoder directly.', id: 'Konfigurasikan S3 Event Notifications untuk memanggil Amazon Elastic Transcoder secara langsung.' },
      { en: 'Run FFmpeg inside a single AWS Lambda function to transcode 4K videos inline.', id: 'Jalankan FFmpeg di dalam satu fungsi AWS Lambda untuk melakukan transcoding video 4K secara langsung.' },
      { en: 'Maintain an always-on fleet of GPU EC2 instances polling S3 every second with custom shell scripts.', id: 'Kelola armada instance EC2 GPU yang menyala terus untuk mem-poll S3 tiap detik memakai skrip shell kustom.' }
    ],
    answer: 0,
    why: {
      en: 'S3 Event Notifications → AWS Lambda → AWS Elemental MediaConvert is the current serverless, event-driven AWS architecture for file-based video transcoding (replacing the discontinued Amazon Elastic Transcoder).',
      id: 'S3 Event Notifications → AWS Lambda → AWS Elemental MediaConvert adalah arsitektur serverless event-driven terkini di AWS untuk transcoding video berbasis file (menggantikan Amazon Elastic Transcoder yang sudah dihentikan).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Elastic Transcoder has been discontinued (November 2025) and must not be chosen for new designs; AWS Elemental MediaConvert is its replacement.', id: 'Amazon Elastic Transcoder sudah dihentikan (November 2025) dan tidak boleh dipilih untuk desain baru; gantinya AWS Elemental MediaConvert.' },
      { en: 'Transcoding large 4K videos easily exceeds Lambda 15-minute timeout and 10 GB /tmp limits.', id: 'Transcoding video 4K besar mudah melampaui batas timeout 15 menit dan disk /tmp 10 GB Lambda.' },
      { en: 'Self-managed always-on GPU EC2 fleets incur high cost and operational overhead.', id: 'Armada EC2 GPU yang menyala terus jauh lebih mahal dan merepotkan secara operasional.' }
    ],
    keywords: [
      ['automatically transcode it into multiple mobile- and web-friendly streaming formats', 'transcoding video event-driven', 'S3 Events → Lambda → AWS Elemental MediaConvert'],
      ['current, supported AWS media service', 'layanan aktif terkini', 'MediaConvert (bukan Elastic Transcoder yang sudah dihentikan)']
    ],
    tip: {
      en: 'Managed video transcoding → AWS Elemental MediaConvert (NEVER Elastic Transcoder — discontinued Nov 2025).',
      id: 'Transcoding video terkelola → AWS Elemental MediaConvert (JANGAN Elastic Transcoder — dihentikan Nov 2025).'
    }
  },
  {
    id: 'saa-d2-18',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A SaaS CRM runs on Amazon RDS for PostgreSQL. Every morning at 09:00, finance teams execute complex read-only reporting queries that slow down live customer transactions on the primary database. The architect needs to isolate reporting reads from production writes with minimal application changes. What is the BEST solution?',
      id: 'Sebuah SaaS CRM berjalan di Amazon RDS for PostgreSQL. Setiap pagi pukul 09:00, tim keuangan menjalankan query laporan read-only yang berat hingga memperlambat transaksi pelanggan aktif di database utama. Arsitek perlu memisahkan beban baca laporan dari transaksi tulis produksi dengan perubahan aplikasi minimal. Apa solusi TERBAIK?'
    },
    options: [
      { en: 'Enable RDS Multi-AZ and point the reporting tool at the standby instance.', id: 'Aktifkan RDS Multi-AZ lalu arahkan alat pelaporan ke instance standby.' },
      { en: 'Create an Amazon RDS Read Replica and point the reporting queries to the Read Replica endpoint.', id: 'Buat Amazon RDS Read Replica lalu arahkan query pelaporan ke endpoint Read Replica.' },
      { en: 'Enable RDS automated backups every hour to absorb read traffic.', id: 'Aktifkan backup otomatis RDS setiap jam untuk menyerap trafik baca.' },
      { en: 'Move the entire CRM database to Amazon S3 Glacier Instant Retrieval.', id: 'Pindahkan seluruh database CRM ke Amazon S3 Glacier Instant Retrieval.' }
    ],
    answer: 1,
    why: {
      en: 'RDS Read Replicas replicate data asynchronously from the primary DB and provide a dedicated read-only endpoint, offloading heavy reporting queries without impacting production OLTP writes.',
      id: 'RDS Read Replica mereplikasi data secara asinkron dari DB utama dan menyediakan endpoint baca khusus, sehingga query laporan berat tidak mengganggu transaksi tulis produksi.'
    },
    wrong: [
      { en: 'An RDS Multi-AZ DB instance standby is strictly for automatic failover (HA) and cannot accept read queries.', id: 'Standby pada RDS Multi-AZ DB instance khusus untuk failover otomatis (HA) dan tidak bisa menerima query baca.' },
      { en: '', id: '' },
      { en: 'Automated backups do not serve SQL read traffic.', id: 'Backup otomatis tidak melayani trafik query baca SQL.' },
      { en: 'S3 Glacier Instant Retrieval is archival object storage, not a transactional PostgreSQL database.', id: 'S3 Glacier Instant Retrieval adalah arsip objek, bukan database relasional PostgreSQL.' }
    ],
    keywords: [
      ['complex read-only reporting queries that slow down live customer transactions', 'beban baca berat ganggu primary', 'Pisahkan ke RDS Read Replica'],
      ['isolate reporting reads', 'offload beban baca', 'Read Replica (bukan Multi-AZ standby)']
    ],
    tip: {
      en: 'Offload read queries on RDS → Read Replicas (async); High availability failover → Multi-AZ (sync, standby not readable).',
      id: 'Offload query baca RDS → Read Replicas (asinkron); Failover HA → Multi-AZ (sinkron, standby tidak bisa dibaca).'
    }
  },
  {
    id: 'saa-d2-19',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An order-entry web application uses an Amazon RDS for MySQL database in a single Availability Zone. During a recent AZ power event, the database became unavailable for 30 minutes while engineers restored a snapshot. Management mandates automatic failover with zero data loss (synchronous replication) if an AZ fails, without changing application connection strings. Which change meets this requirement?',
      id: 'Sebuah aplikasi input pesanan memakai database Amazon RDS for MySQL di satu Availability Zone. Saat terjadi gangguan listrik AZ baru-baru ini, database mati 30 menit saat engineer melakukan restore snapshot. Manajemen mewajibkan failover otomatis tanpa kehilangan data (replikasi sinkron) jika satu AZ gagal, tanpa mengubah connection string aplikasi. Perubahan mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Create a Read Replica in another Availability Zone and manually promote it during outages.', id: 'Buat Read Replica di Availability Zone lain lalu promosikan secara manual saat gangguan.' },
      { en: 'Increase the RDS automated backup retention period to 35 days.', id: 'Naikkan masa retensi backup otomatis RDS menjadi 35 hari.' },
      { en: 'Enable Amazon RDS Multi-AZ deployment, which synchronously replicates data to a standby in another AZ and automatically updates the DNS endpoint on failover.', id: 'Aktifkan deployment Amazon RDS Multi-AZ yang mereplikasi data secara sinkron ke standby di AZ lain dan otomatis memperbarui endpoint DNS saat failover.' },
      { en: 'Add an Amazon ElastiCache Memcached cluster in front of the single-AZ RDS instance.', id: 'Tambahkan cluster Amazon ElastiCache Memcached di depan instance RDS single-AZ.' }
    ],
    answer: 2,
    why: {
      en: 'RDS Multi-AZ maintains a synchronously replicated standby in another AZ. If the primary fails, RDS automatically fails over and flips the same DNS CNAME endpoint to the standby without requiring application connection string changes.',
      id: 'RDS Multi-AZ menjaga standby dengan replikasi sinkron di AZ berbeda. Saat primary gagal, RDS otomatis failover dan mengarahkan endpoint DNS yang sama ke standby tanpa perlu mengubah connection string aplikasi.'
    },
    wrong: [
      { en: 'Read Replicas use asynchronous replication (risking data loss) and require manual promotion plus endpoint updates.', id: 'Read Replica memakai replikasi asinkron (berisiko hilang data) dan perlu promosi serta ubah endpoint manual.' },
      { en: 'Longer backup retention helps historical recovery, not automatic zero-data-loss AZ failover.', id: 'Masa retensi backup lebih lama tidak memberi failover otomatis saat AZ mati.' },
      { en: '', id: '' },
      { en: 'ElastiCache Memcached caches reads and cannot accept database writes during a primary RDS outage.', id: 'ElastiCache Memcached hanya cache baca dan tidak menggantikan database tulis saat RDS utama mati.' }
    ],
    keywords: [
      ['automatic failover with zero data loss (synchronous replication)', 'failover otomatis sinkron antar AZ', 'Aktifkan Amazon RDS Multi-AZ'],
      ['without changing application connection strings', 'endpoint DNS tetap sama', 'RDS Multi-AZ otomatis update CNAME']
    ],
    tip: {
      en: 'RDS synchronous HA + automatic failover + same DNS endpoint → RDS Multi-AZ.',
      id: 'HA sinkron RDS + failover otomatis + endpoint DNS sama → RDS Multi-AZ.'
    }
  },
  {
    id: 'saa-d2-20',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A mission-critical payment system requires a MySQL-compatible relational database with automatic storage self-healing across three Availability Zones, the ability to survive the loss of an entire AZ plus one additional storage node without losing write availability, and up to 15 low-latency read replicas. Which database service natively provides this storage architecture?',
      id: 'Sebuah sistem pembayaran mission-critical membutuhkan database relasional kompatibel MySQL dengan storage self-healing otomatis di tiga Availability Zone, tahan terhadap hilangnya satu AZ penuh plus satu node storage tambahan tanpa kehilangan ketersediaan tulis, dan mendukung hingga 15 read replica berlatensi rendah. Layanan database mana yang secara native menyediakan arsitektur ini?'
    },
    options: [
      { en: 'Amazon RDS for MySQL Single-AZ', id: 'Amazon RDS for MySQL Single-AZ' },
      { en: 'Self-managed MySQL on Amazon EC2 with gp3 EBS volumes', id: 'MySQL dikelola sendiri di Amazon EC2 dengan volume EBS gp3' },
      { en: 'Amazon Redshift single-node cluster', id: 'Cluster single-node Amazon Redshift' },
      { en: 'Amazon Aurora (MySQL-Compatible Edition)', id: 'Amazon Aurora (MySQL-Compatible Edition)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Aurora automatically maintains 6 copies of data across 3 Availability Zones (2 copies per AZ), tolerating loss of up to 2 copies without affecting write availability (and 3 copies for reads), with continuous self-healing storage and up to 15 Aurora Replicas.',
      id: 'Amazon Aurora secara otomatis menyimpan 6 salinan data di 3 Availability Zone (2 per AZ), tahan kehilangan hingga 2 salinan tanpa mengganggu tulis (dan 3 salinan untuk baca), dengan storage self-healing otomatis serta hingga 15 Aurora Replicas.'
    },
    wrong: [
      { en: 'RDS for MySQL Single-AZ has no multi-AZ storage redundancy and supports at most 5 read replicas.', id: 'RDS MySQL Single-AZ tidak punya redundansi multi-AZ dan maksimal hanya 5 read replica.' },
      { en: 'EBS volumes are single-AZ and do not natively replicate 6 copies across 3 AZs.', id: 'Volume EBS hanya single-AZ dan tidak otomatis mereplikasi 6 salinan di 3 AZ.' },
      { en: 'Redshift is an OLAP data warehouse, not a MySQL-compatible OLTP database.', id: 'Redshift adalah data warehouse OLAP, bukan database OLTP kompatibel MySQL.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['MySQL-compatible relational database with automatic storage self-healing across three Availability Zones', '6 salinan di 3 AZ', 'Arsitektur khas Amazon Aurora'],
      ['up to 15 low-latency read replicas', 'hingga 15 read replica', 'Amazon Aurora (vs maks 5 di RDS standar)']
    ],
    tip: {
      en: 'Amazon Aurora storage = 6 copies across 3 AZs, self-healing, up to 15 low-latency replicas.',
      id: 'Storage Amazon Aurora = 6 salinan di 3 AZ, self-healing, hingga 15 replica latensi rendah.'
    }
  },
  {
    id: 'saa-d2-21',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A serverless backend uses AWS Lambda functions that scale rapidly to thousands of concurrent executions during flash sales, all connecting to an Amazon RDS for PostgreSQL Multi-AZ database. During surges, the database runs out of available connections and takes nearly 60 seconds to recover during failover. Which managed component should the architect insert between Lambda and RDS?',
      id: 'Sebuah backend serverless memakai fungsi AWS Lambda yang naik cepat hingga ribuan eksekusi bersamaan saat flash sale, semuanya terhubung ke database Amazon RDS for PostgreSQL Multi-AZ. Saat lonjakan, database kehabisan koneksi dan butuh hampir 60 detik pulih saat failover. Komponen terkelola mana yang harus disisipkan di antara Lambda dan RDS?'
    },
    options: [
      { en: 'Amazon RDS Proxy', id: 'Amazon RDS Proxy' },
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'Application Load Balancer', id: 'Application Load Balancer' }
    ],
    answer: 0,
    why: {
      en: 'Amazon RDS Proxy pools and shares database connections across thousands of Lambda invocations to prevent connection exhaustion and reduces RDS/Aurora failover times (often by up to 66%) while keeping application connections intact.',
      id: 'Amazon RDS Proxy melakukan connection pooling untuk berbagi koneksi database lintas ribuan eksekusi Lambda guna mencegah kehabisan koneksi sekaligus memangkas waktu failover RDS/Aurora secara signifikan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DAX is an in-memory cache exclusively for Amazon DynamoDB, not PostgreSQL/RDS.', id: 'DAX adalah cache in-memory khusus Amazon DynamoDB, bukan PostgreSQL/RDS.' },
      { en: 'Direct Connect provides hybrid fiber connectivity from on-premises, not database connection pooling.', id: 'Direct Connect untuk koneksi fiber hybrid on-premises, bukan connection pooling database.' },
      { en: 'ALB routes HTTP/HTTPS traffic, not PostgreSQL TCP connection pools.', id: 'ALB merutekan trafik HTTP/HTTPS, bukan pool koneksi PostgreSQL.' }
    ],
    keywords: [
      ['AWS Lambda functions that scale rapidly', 'banyak koneksi Lambda ke RDS', 'Gunakan Amazon RDS Proxy'],
      ['runs out of available connections and takes nearly 60 seconds to recover during failover', 'pooling koneksi + percepat failover', 'Amazon RDS Proxy']
    ],
    tip: {
      en: 'Lambda + RDS/Aurora connection exhaustion & faster failover → Amazon RDS Proxy.',
      id: 'Kehabisan koneksi Lambda ke RDS/Aurora & percepat failover → Amazon RDS Proxy.'
    }
  },
  {
    id: 'saa-d2-22',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A global SaaS application uses Amazon Aurora PostgreSQL in us-east-1 and serves users in both North America and Europe. Management mandates a Disaster Recovery RPO under 1 second, ability to promote the European Region in under 1 minute during a Regional outage, and low-latency local reads for European users. Which Aurora feature meets all three goals?',
      id: 'Sebuah aplikasi SaaS global memakai Amazon Aurora PostgreSQL di us-east-1 dan melayani pengguna di Amerika Utara serta Eropa. Manajemen mewajibkan RPO Disaster Recovery di bawah 1 detik, kemampuan promosi Region Eropa di bawah 1 menit saat gangguan Region, serta akses baca lokal berlatensi rendah bagi pengguna Eropa. Fitur Aurora mana yang memenuhi ketiganya?'
    },
    options: [
      { en: 'Automated cross-Region Aurora snapshots copied every hour.', id: 'Snapshot Aurora lintas Region otomatis yang disalin setiap jam.' },
      { en: 'Amazon Aurora Global Database spanning us-east-1 (primary) and eu-west-1 (secondary).', id: 'Amazon Aurora Global Database yang membentang di us-east-1 (primer) dan eu-west-1 (sekunder).' },
      { en: 'RDS Multi-AZ inside us-east-1 only.', id: 'RDS Multi-AZ di dalam us-east-1 saja.' },
      { en: 'AWS DMS nightly batch sync to an RDS instance in eu-west-1.', id: 'Sinkronisasi batch malam AWS DMS ke instance RDS di eu-west-1.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Aurora Global Database uses dedicated storage-level cross-Region replication with typical lag under 1 second (RPO < 1s), supports fast local reads in secondary Regions, and promotes a secondary Region to full read/write in under 1 minute.',
      id: 'Amazon Aurora Global Database memakai replikasi lintas Region di level storage dengan lag khas di bawah 1 detik (RPO < 1 dtk), mendukung baca lokal cepat di Region sekunder, dan mempromosikan Region sekunder dalam waktu < 1 menit.'
    },
    wrong: [
      { en: 'Hourly snapshots have an RPO of up to 1 hour and take many minutes to restore, plus do not serve local reads.', id: 'Snapshot per jam punya RPO hingga 1 jam, butuh waktu lama untuk restore, dan tidak melayani baca lokal.' },
      { en: '', id: '' },
      { en: 'Multi-AZ protects against single-AZ outages inside one Region, not a Regional outage or European read latency.', id: 'Multi-AZ hanya melindungi dari gangguan 1 AZ di dalam satu Region, bukan gangguan Region atau latensi Eropa.' },
      { en: 'Nightly batch sync has a 24-hour RPO.', id: 'Sinkronisasi batch malam memiliki RPO 24 jam.' }
    ],
    keywords: [
      ['RPO under 1 second, ability to promote the European Region in under 1 minute', 'RPO < 1 dtk & failover Region < 1 mnt', 'Pilih Amazon Aurora Global Database'],
      ['low-latency local reads for European users', 'baca lokal cepat lintas Region', 'Secondary Region pada Aurora Global Database']
    ],
    tip: {
      en: 'SQL cross-Region RPO < 1s + RTO < 1 min + local global reads → Amazon Aurora Global Database.',
      id: 'SQL lintas Region RPO < 1 dtk + RTO < 1 mnt + baca lokal global → Amazon Aurora Global Database.'
    }
  },
  {
    id: 'saa-d2-23',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A multiplayer mobile game stores player profiles and active session states in Amazon DynamoDB. Players in North America, Europe, and Asia all require single-digit millisecond local reads AND local writes with automatic active-active replication across all three AWS Regions. Which DynamoDB feature should the architect enable?',
      id: 'Sebuah game mobile multiplayer menyimpan profil pemain dan state sesi aktif di Amazon DynamoDB. Pemain di Amerika Utara, Eropa, dan Asia semuanya membutuhkan baca lokal DAN tulis lokal berlatensi milidetik tunggal dengan replikasi active-active otomatis di ketiga AWS Region. Fitur DynamoDB mana yang harus diaktifkan?'
    },
    options: [
      { en: 'DynamoDB Accelerator (DAX) in a single Region.', id: 'DynamoDB Accelerator (DAX) di satu Region.' },
      { en: 'DynamoDB Point-in-Time Recovery (PITR) with S3 export.', id: 'DynamoDB Point-in-Time Recovery (PITR) dengan ekspor S3.' },
      { en: 'Amazon DynamoDB Global Tables across the three AWS Regions.', id: 'Amazon DynamoDB Global Tables di ketiga AWS Region.' },
      { en: 'DynamoDB On-Demand backups copied via AWS Backup.', id: 'Backup On-Demand DynamoDB yang disalin lewat AWS Backup.' }
    ],
    answer: 2,
    why: {
      en: 'DynamoDB Global Tables provide fully managed multi-Region, active-active replication so users in every Region get local single-digit millisecond reads and writes with automatic conflict resolution (last writer wins).',
      id: 'DynamoDB Global Tables menyediakan replikasi multi-Region active-active yang terkelola penuh sehingga pengguna di tiap Region mendapat baca dan tulis lokal berlatensi milidetik tunggal secara otomatis.'
    },
    wrong: [
      { en: 'DAX is a regional in-memory read cache and does not provide multi-Region active-active writes.', id: 'DAX adalah cache baca regional dan tidak menyediakan replikasi tulis active-active lintas Region.' },
      { en: 'PITR provides continuous regional backups for recovery, not active-active multi-Region writes.', id: 'PITR untuk pemulihan backup regional, bukan tulis active-active lintas Region.' },
      { en: '', id: '' },
      { en: 'Copied backups are for cold disaster recovery, not live active-active multi-Region access.', id: 'Salinan backup hanya untuk pemulihan bencana, bukan akses tulis aktif multi-Region.' }
    ],
    keywords: [
      ['local reads AND local writes with automatic active-active replication across all three AWS Regions', 'active-active multi-Region NoSQL', 'Pilih Amazon DynamoDB Global Tables'],
      ['Amazon DynamoDB', 'database NoSQL global', 'DynamoDB Global Tables']
    ],
    tip: {
      en: 'Multi-Region active-active NoSQL reads & writes → Amazon DynamoDB Global Tables.',
      id: 'Baca & tulis NoSQL active-active multi-Region → Amazon DynamoDB Global Tables.'
    }
  },
  {
    id: 'saa-d2-24',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A legal firm stores signed contracts in an Amazon S3 bucket in us-east-1. Compliance requires that every newly uploaded contract be automatically copied asynchronously to a secondary S3 bucket in us-west-2 owned by a separate disaster-recovery AWS account. What must be configured to enable this?',
      id: 'Sebuah firma hukum menyimpan kontrak bertanda tangan di bucket Amazon S3 di us-east-1. Kepatuhan mewajibkan setiap kontrak baru yang diunggah otomatis disalin secara asinkron ke bucket S3 sekunder di us-west-2 milik akun AWS disaster-recovery terpisah. Apa yang harus dikonfigurasi untuk mengaktifkannya?'
    },
    options: [
      { en: 'Enable S3 Transfer Acceleration on the source bucket.', id: 'Aktifkan S3 Transfer Acceleration pada bucket sumber.' },
      { en: 'Configure an S3 Lifecycle rule transitioning objects to us-west-2.', id: 'Konfigurasikan aturan S3 Lifecycle yang memindahkan objek ke us-west-2.' },
      { en: 'Configure S3 Same-Region Replication (SRR) with Versioning disabled.', id: 'Konfigurasikan S3 Same-Region Replication (SRR) dengan Versioning dimatikan.' },
      { en: 'Enable S3 Versioning on both the source and destination buckets, configure S3 Cross-Region Replication (CRR) with an IAM role, and grant cross-account permissions on the destination bucket policy.', id: 'Aktifkan S3 Versioning pada bucket sumber dan tujuan, konfigurasikan S3 Cross-Region Replication (CRR) dengan IAM role, serta beri izin lintas akun pada bucket policy tujuan.' }
    ],
    answer: 3,
    why: {
      en: 'S3 Cross-Region Replication (CRR) asynchronously copies new objects across Regions (and across accounts when granted in the destination bucket policy), and requires S3 Versioning to be enabled on both source and destination buckets.',
      id: 'S3 Cross-Region Replication (CRR) menyalin objek baru secara asinkron lintas Region (dan lintas akun bila diizinkan di bucket policy tujuan), dengan syarat wajib S3 Versioning aktif di bucket sumber maupun tujuan.'
    },
    wrong: [
      { en: 'Transfer Acceleration speeds up client uploads via CloudFront edges; it does not replicate objects between buckets.', id: 'Transfer Acceleration mempercepat upload klien lewat Edge, bukan mereplikasi antar bucket.' },
      { en: 'S3 Lifecycle transitions storage classes within the same bucket and Region; it does not replicate across Regions.', id: 'S3 Lifecycle hanya memindahkan kelas penyimpanan di bucket yang sama, bukan mereplikasi lintas Region.' },
      { en: 'SRR only replicates within the same AWS Region, and S3 Replication strictly requires Versioning to be enabled.', id: 'SRR hanya untuk Region yang sama, dan S3 Replication wajib mengaktifkan Versioning.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['copied asynchronously to a secondary S3 bucket in us-west-2', 'replikasi S3 lintas Region', 'Gunakan S3 Cross-Region Replication (CRR)'],
      ['separate disaster-recovery AWS account', 'lintas akun & syarat versioning', 'Versioning wajib aktif di kedua bucket + bucket policy tujuan']
    ],
    tip: {
      en: 'S3 CRR / SRR ALWAYS requires S3 Versioning enabled on BOTH source and destination buckets.',
      id: 'S3 CRR / SRR SELALU mewajibkan S3 Versioning aktif di bucket sumber MAUPUN tujuan.'
    }
  },
  {
    id: 'saa-d2-25',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A company hosts its primary website behind an Application Load Balancer in us-east-1 and maintains a static maintenance fallback page hosted in Amazon S3 in us-west-2. If the primary ALB becomes unhealthy, DNS must automatically direct all users to the fallback page until the primary recovers. Which Amazon Route 53 configuration should be used?',
      id: 'Sebuah perusahaan menghosting situs utama di belakang Application Load Balancer di us-east-1 dan menyiapkan halaman fallback statis di Amazon S3 di us-west-2. Jika ALB utama menjadi tidak sehat, DNS harus otomatis mengarahkan seluruh pengguna ke halaman fallback sampai sistem utama pulih. Konfigurasi Amazon Route 53 mana yang harus dipakai?'
    },
    options: [
      { en: 'Route 53 Failover routing policy with a Primary record pointing to the ALB (with health check / Evaluate Target Health) and a Secondary record pointing to the S3 fallback.', id: 'Kebijakan Route 53 Failover routing dengan record Primary ke ALB (dengan health check / Evaluate Target Health) dan record Secondary ke fallback S3.' },
      { en: 'Route 53 Simple routing policy with both the ALB and S3 endpoints listed.', id: 'Kebijakan Route 53 Simple routing yang mencantumkan kedua endpoint ALB dan S3.' },
      { en: 'Route 53 Geolocation routing policy sending all continents to S3.', id: 'Kebijakan Route 53 Geolocation routing yang mengirim semua benua ke S3.' },
      { en: 'Route 53 Weighted routing policy with equal 50/50 weights and no health checks.', id: 'Kebijakan Route 53 Weighted routing dengan bobot 50/50 tanpa health checks.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Failover routing implements Active-Passive failover: traffic goes exclusively to the Primary record while healthy and automatically fails over to the Secondary fallback endpoint when the health check fails.',
      id: 'Route 53 Failover routing menerapkan failover Active-Passive: trafik hanya pergi ke Primary selama sehat dan otomatis beralih ke Secondary fallback saat health check gagal.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Simple routing does not support health checks or active-passive failover.', id: 'Simple routing tidak mendukung health checks atau failover active-passive.' },
      { en: 'Geolocation routes by user geographic location rather than active-passive health failover.', id: 'Geolocation merutekan berdasarkan lokasi negara/benua pengguna, bukan failover active-passive.' },
      { en: 'Weighted 50/50 without health checks sends half of live users to the maintenance page even when primary is healthy.', id: 'Weighted 50/50 tanpa health check mengirim separuh pengguna ke halaman maintenance walau situs utama sehat.' }
    ],
    keywords: [
      ['primary website', 'active-passive dengan fallback', 'Gunakan Route 53 Failover routing'],
      ['automatically direct all users to the fallback page', 'beralih otomatis saat unhealthy', 'Failover routing + Health Check']
    ],
    tip: {
      en: 'Active-Passive DNS failover to backup site / static S3 page → Route 53 Failover routing + Health Check.',
      id: 'Failover DNS Active-Passive ke situs cadangan / S3 statis → Route 53 Failover routing + Health Check.'
    }
  },
  {
    id: 'saa-d2-26',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A global SaaS application runs active-active full stacks in us-east-1, eu-central-1, and ap-northeast-1. Users must always be routed to whichever healthy Region offers the lowest network round-trip time, and traffic must automatically bypass any Region experiencing an outage. Which Route 53 policy should be configured?',
      id: 'Sebuah aplikasi SaaS global menjalankan stack aktif penuh (active-active) di us-east-1, eu-central-1, dan ap-northeast-1. Pengguna harus selalu diarahkan ke Region sehat mana pun yang menawarkan waktu tempuh jaringan terendah, dan trafik harus otomatis melewati Region yang sedang gangguan. Kebijakan Route 53 mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Failover routing policy', id: 'Failover routing policy' },
      { en: 'Latency-based routing policy with Route 53 Health Checks attached to each Regional record.', id: 'Latency-based routing policy dengan Route 53 Health Checks yang dipasang di setiap record Regional.' },
      { en: 'Geolocation routing policy without health checks.', id: 'Geolocation routing policy tanpa health checks.' },
      { en: 'Multivalue answer routing policy returning all Regions randomly.', id: 'Multivalue answer routing policy yang mengembalikan semua Region secara acak.' }
    ],
    answer: 1,
    why: {
      en: 'Route 53 Latency-based routing directs users to the AWS Region providing the lowest network latency, and attaching health checks ensures unhealthy Regions are automatically removed from DNS answers.',
      id: 'Route 53 Latency-based routing mengarahkan pengguna ke AWS Region dengan latensi jaringan terendah, dan pemasangan health checks memastikan Region yang tidak sehat otomatis dilewati.'
    },
    wrong: [
      { en: 'Failover routing is for active-passive (Primary/Secondary), not active-active multi-Region lowest latency.', id: 'Failover routing untuk active-passive, bukan active-active multi-Region berdasarkan latensi.' },
      { en: '', id: '' },
      { en: 'Geolocation routes strictly by country/continent for localization/compliance and without health checks will not bypass outages.', id: 'Geolocation merutekan berdasarkan negara untuk lokalisasi, bukan latensi terendah, dan tanpa health check tidak bisa failover.' },
      { en: 'Multivalue answer returns multiple healthy IPs randomly rather than optimizing for lowest latency.', id: 'Multivalue answer mengembalikan beberapa IP sehat acak, bukan memilih latensi terendah.' }
    ],
    keywords: [
      ['lowest network round-trip time', 'latensi terendah antar Region', 'Gunakan Route 53 Latency-based routing'],
      ['automatically bypass any Region experiencing an outage', 'lewati Region yang gangguan', 'Pasang Route 53 Health Checks']
    ],
    tip: {
      en: 'Active-Active multi-Region lowest latency + failover → Route 53 Latency routing + Health Checks.',
      id: 'Active-Active multi-Region latensi terendah + failover → Route 53 Latency routing + Health Checks.'
    }
  },
  {
    id: 'saa-d2-27',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A global banking API runs behind ALBs in two AWS Regions. Corporate banking clients enforce strict firewall IP allowlists and also complain that DNS-based failover takes several minutes due to sticky client DNS TTL caching. Which AWS service provides static global IP addresses AND near-instantaneous Regional failover independent of DNS TTLs?',
      id: 'Sebuah API perbankan global berjalan di belakang ALB di dua AWS Region. Klien perbankan korporat mewajibkan firewall IP allowlist statis dan juga mengeluhkan failover berbasis DNS memakan waktu beberapa menit akibat caching DNS TTL klien. Layanan AWS mana yang menyediakan alamat IP statis global SEKALIGUS failover Regional hampir instan tanpa tergantung DNS TTL?'
    },
    options: [
      { en: 'Amazon Route 53 Alias records with a 300-second TTL.', id: 'Amazon Route 53 Alias records dengan TTL 300 detik.' },
      { en: 'Amazon CloudFront with a custom origin group.', id: 'Amazon CloudFront dengan custom origin group.' },
      { en: 'AWS Global Accelerator with endpoint groups in both Regions.', id: 'AWS Global Accelerator dengan endpoint groups di kedua Region.' },
      { en: 'VPC Peering between the two Regional VPCs.', id: 'VPC Peering antara kedua VPC Regional.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Global Accelerator assigns two static global Anycast IP addresses (ideal for client firewall allowlists) and continuously health-checks Regional endpoints, shifting traffic across the AWS global backbone in seconds without waiting for client DNS caches to expire.',
      id: 'AWS Global Accelerator menyediakan dua alamat IP Anycast statis global (ideal untuk allowlist firewall klien) dan memantau kesehatan endpoint terus-menerus, sehingga failover lintas Region terjadi dalam hitungan detik lewat backbone AWS tanpa menunggu TTL DNS.'
    },
    wrong: [
      { en: 'Route 53 still relies on DNS resolution/TTLs and ALB endpoints do not provide two static global Anycast IPs.', id: 'Route 53 tetap bergantung pada cache TTL DNS dan ALB tidak memiliki dua IP Anycast statis global.' },
      { en: 'CloudFront uses dynamic IP ranges (not 2 fixed Anycast IPs) and is primarily for HTTP caching.', id: 'CloudFront memakai rentang IP dinamis yang besar, bukan 2 IP statis tetap untuk firewall allowlist.' },
      { en: '', id: '' },
      { en: 'VPC Peering connects internal VPCs and does not provide global static entry IPs or external Regional failover.', id: 'VPC Peering menghubungkan VPC internal, bukan IP global statis atau failover klien eksternal.' }
    ],
    keywords: [
      ['strict firewall IP allowlists', 'butuh 2 IP statis global', 'AWS Global Accelerator (2 static Anycast IPs)'],
      ['independent of DNS TTLs', 'failover instan tanpa tunggu DNS TTL', 'AWS Global Accelerator']
    ],
    tip: {
      en: 'Static global IPs (allowlist) + instant multi-Region failover (no DNS TTL lag) → AWS Global Accelerator.',
      id: 'IP statis global (allowlist) + failover multi-Region instan (tanpa lag DNS TTL) → AWS Global Accelerator.'
    }
  },
  {
    id: 'saa-d2-28',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An internal HR portal is non-critical and can tolerate up to 12 hours of downtime (RTO) and up to 4 hours of data loss (RPO) during a Regional disaster. Management wants the MOST cost-effective Disaster Recovery strategy in a secondary AWS Region. Which DR pattern should the architect design?',
      id: 'Sebuah portal HR internal bersifat non-kritis dan dapat mentoleransi downtime hingga 12 jam (RTO) serta kehilangan data hingga 4 jam (RPO) saat terjadi bencana Regional. Manajemen menginginkan strategi Disaster Recovery yang PALING hemat biaya di AWS Region sekunder. Pola DR mana yang harus dirancang?'
    },
    options: [
      { en: 'Multi-Site Active-Active', id: 'Multi-Site Active-Active' },
      { en: 'Warm Standby', id: 'Warm Standby' },
      { en: 'Pilot Light', id: 'Pilot Light' },
      { en: 'Backup and Restore (scheduled cross-Region backups via AWS Backup + CloudFormation templates to rebuild infrastructure on demand)', id: 'Backup and Restore (backup terjadwal lintas Region via AWS Backup + template CloudFormation untuk membangun ulang infrastruktur saat dibutuhkan)' }
    ],
    answer: 3,
    why: {
      en: 'Backup and Restore is the lowest-cost DR strategy because no compute or live database runs continuously in the DR Region; you pay only for backup storage and rebuild infrastructure via CloudFormation when disaster strikes—matching hours-level RTO/RPO.',
      id: 'Backup and Restore adalah strategi DR termurah karena tidak ada compute maupun database aktif yang terus berjalan di Region DR; kamu hanya membayar penyimpanan backup dan membangun ulang infra lewat CloudFormation saat bencana—pas untuk RTO/RPO berdurasi jam.'
    },
    wrong: [
      { en: 'Multi-Site Active-Active runs full production capacity in both Regions and is the most expensive DR option.', id: 'Multi-Site Active-Active menjalankan kapasitas produksi penuh di kedua Region dan paling mahal.' },
      { en: 'Warm Standby keeps a scaled-down copy of the entire stack running 24/7, costing far more than needed for a 12-hour RTO.', id: 'Warm Standby menyalakan versi kecil seluruh stack 24/7 sehingga jauh lebih mahal dari kebutuhan RTO 12 jam.' },
      { en: 'Pilot Light keeps a live replicated database running continuously in the DR Region, incurring unnecessary DB compute cost for a 4-hour RPO.', id: 'Pilot Light menyalakan database replikasi terus-menerus sehingga lebih mahal dibanding backup terjadwal untuk RPO 4 jam.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['12 hours of downtime (RTO) and up to 4 hours of data loss (RPO)', 'RTO & RPO dalam hitungan jam', 'Cocok dengan Backup and Restore'],
      ['MOST cost-effective Disaster Recovery strategy', 'strategi DR termurah', 'Backup and Restore']
    ],
    tip: {
      en: 'DR RTO/RPO in hours + lowest cost → Backup and Restore.',
      id: 'DR RTO/RPO dalam jam + biaya termurah → Backup and Restore.'
    }
  },
  {
    id: 'saa-d2-29',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An order management system requires a Disaster Recovery RPO of under 5 minutes and an RTO of 20 minutes while keeping standby Region compute costs as low as possible. The architect replicates the database continuously to the DR Region and keeps AMIs and CloudFormation templates ready, leaving all application EC2 instances turned off until a failover occurs. Which DR strategy is this?',
      id: 'Sebuah sistem manajemen pesanan mewajibkan RPO Disaster Recovery di bawah 5 menit dan RTO 20 menit sembari menekan biaya compute di Region standby serendah mungkin. Arsitek mereplikasi database terus-menerus ke Region DR dan menyiapkan AMI serta template CloudFormation, sementara seluruh instance EC2 aplikasi dibiarkan mati sampai failover terjadi. Strategi DR apakah ini?'
    },
    options: [
      { en: 'Pilot Light', id: 'Pilot Light' },
      { en: 'Backup and Restore', id: 'Backup and Restore' },
      { en: 'Warm Standby', id: 'Warm Standby' },
      { en: 'Multi-Site Active-Active', id: 'Multi-Site Active-Active' }
    ],
    answer: 0,
    why: {
      en: 'In Pilot Light DR, core data/databases are continuously replicated to the DR Region (giving low RPO), while application/web compute servers remain switched off (zero idle compute cost) and are provisioned/started only upon failover (tens of minutes RTO).',
      id: 'Pada DR Pilot Light, data/database inti terus direplikasi ke Region DR (RPO kecil), sedangkan server compute aplikasi dibiarkan mati (nol biaya compute menganggur) dan baru dinyalakan saat failover (RTO puluhan menit).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Backup and Restore does not run continuous live database replication and has much higher RTO/RPO.', id: 'Backup and Restore tidak menjalankan replikasi DB langsung dan punya RTO/RPO berjam-jam.' },
      { en: 'Warm Standby keeps a scaled-down version of the application compute servers continuously running in the DR Region.', id: 'Warm Standby tetap menyalakan versi kecil server aplikasi terus-menerus di Region DR.' },
      { en: 'Active-Active runs full-scale compute serving live production traffic in both Regions simultaneously.', id: 'Active-Active menjalankan compute skala penuh yang melayani trafik produksi di kedua Region.' }
    ],
    keywords: [
      ['replicates the database continuously to the DR Region', 'data/DB replikasi aktif', 'Ciri Pilot Light'],
      ['all application EC2 instances turned off until a failover occurs', 'compute mati sampai bencana', 'Pilot Light (vs Warm Standby yang compute-nya menyala kecil)']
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
    q: {
      en: 'A logistics platform requires Regional Disaster Recovery with an RTO of under 5 minutes and RPO of seconds, without paying for 100% full-scale production compute in the DR Region during normal operations. The architect deploys a continuously running, scaled-down copy of the entire application stack (ALB, minimal ASG, live replicated DB) in the DR Region that scales out rapidly on failover. Which DR strategy is this?',
      id: 'Sebuah platform logistik mewajibkan Disaster Recovery Regional dengan RTO di bawah 5 menit dan RPO dalam hitungan detik, tanpa membayar 100% kapasitas compute produksi penuh di Region DR pada kondisi normal. Arsitek men-deploy salinan skala kecil dari seluruh stack aplikasi (ALB, ASG minimal, DB replikasi aktif) yang selalu menyala di Region DR dan langsung scale-out saat failover. Strategi DR apakah ini?'
    },
    options: [
      { en: 'Backup and Restore', id: 'Backup and Restore' },
      { en: 'Warm Standby', id: 'Warm Standby' },
      { en: 'Pilot Light', id: 'Pilot Light' },
      { en: 'Multi-Site Active-Active', id: 'Multi-Site Active-Active' }
    ],
    answer: 1,
    why: {
      en: 'Warm Standby keeps a scaled-down, always-running version of the full environment active in the DR Region so it can immediately accept traffic and scale up to full production capacity within minutes.',
      id: 'Warm Standby menjaga versi skala kecil dari seluruh environment tetap menyala di Region DR sehingga bisa langsung menerima trafik dan melakukan scale-up ke kapasitas penuh dalam hitungan menit.'
    },
    wrong: [
      { en: 'Backup and Restore has hours-level RTO and no running stack in the DR Region.', id: 'Backup and Restore punya RTO berjam-jam dan tidak ada stack yang menyala di Region DR.' },
      { en: '', id: '' },
      { en: 'Pilot Light keeps application servers completely off until failover, resulting in slower RTO than Warm Standby.', id: 'Pilot Light mematikan seluruh server aplikasi sampai failover sehingga RTO lebih lambat dari Warm Standby.' },
      { en: 'Multi-Site Active-Active runs full production capacity actively serving users in both Regions at all times.', id: 'Multi-Site Active-Active menjalankan kapasitas penuh yang aktif melayani pengguna di kedua Region sepanjang waktu.' }
    ],
    keywords: [
      ['continuously running, scaled-down copy of the entire application stack', 'versi skala kecil stack penuh selalu menyala', 'Definisi tepat Warm Standby'],
      ['RTO of under 5 minutes', 'pemulihan hitungan menit', 'Warm Standby']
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
    q: {
      en: 'A global emergency dispatch platform cannot tolerate any noticeable downtime (near-zero RTO and RPO) even if an entire AWS Region goes offline. Budget is approved for full redundancy. Which Disaster Recovery architecture meets this strict availability requirement?',
      id: 'Sebuah platform layanan darurat global tidak boleh mengalami downtime berarti (RTO dan RPO mendekati nol) bahkan jika seluruh satu AWS Region mati. Anggaran disetujui untuk redundansi penuh. Arsitektur Disaster Recovery mana yang memenuhi syarat ketersediaan ketat ini?'
    },
    options: [
      { en: 'Backup and Restore with S3 Glacier Deep Archive.', id: 'Backup and Restore dengan S3 Glacier Deep Archive.' },
      { en: 'Pilot Light with daily RDS manual snapshots.', id: 'Pilot Light dengan snapshot manual RDS harian.' },
      { en: 'Multi-Site Active-Active across two Regions using Route 53 Latency routing with health checks, full-scale Auto Scaling compute, and DynamoDB Global Tables (or Aurora Global Database).', id: 'Multi-Site Active-Active di dua Region memakai Route 53 Latency routing dengan health checks, compute Auto Scaling skala penuh, dan DynamoDB Global Tables (atau Aurora Global Database).' },
      { en: 'Single-Region Multi-AZ deployment with AWS Backup.', id: 'Deployment Multi-AZ di satu Region dengan AWS Backup.' }
    ],
    answer: 2,
    why: {
      en: 'Multi-Site Active-Active serves live production traffic from multiple Regions simultaneously at full scale, providing near-zero RTO and RPO when an entire Region fails.',
      id: 'Multi-Site Active-Active melayani trafik produksi secara bersamaan dari beberapa Region pada skala penuh, memberikan RTO dan RPO mendekati nol saat satu Region mati total.'
    },
    wrong: [
      { en: 'Backup and Restore with Deep Archive takes 12+ hours just to retrieve data.', id: 'Backup and Restore dengan Deep Archive butuh 12+ jam hanya untuk mengambil data.' },
      { en: 'Daily snapshots give a 24-hour RPO and Pilot Light takes tens of minutes to start compute.', id: 'Snapshot harian punya RPO 24 jam dan Pilot Light butuh puluhan menit menyalakan compute.' },
      { en: '', id: '' },
      { en: 'Single-Region Multi-AZ does not survive an entire AWS Region outage.', id: 'Multi-AZ dalam satu Region tidak bertahan bila seluruh AWS Region tersebut mati.' }
    ],
    keywords: [
      ['near-zero RTO and RPO', 'RTO & RPO mendekati nol', 'Wajib Multi-Site Active-Active'],
      ['entire AWS Region goes offline', 'tahan gangguan satu Region penuh', 'Active-Active multi-Region']
    ],
    tip: {
      en: 'Near-zero RTO & RPO across Region failure → Multi-Site Active-Active.',
      id: 'RTO & RPO mendekati nol saat satu Region mati → Multi-Site Active-Active.'
    }
  },
  {
    id: 'saa-d2-32',
    domain: 2,
    task: '2.2',
    q: {
      en: 'During a scheduled Disaster Recovery failover drill in a Warm Standby Region (us-west-2), the Auto Scaling group tries to scale from 4 to 80 c6i.4xlarge EC2 instances, but launches fail with a vCPU limit error after only 12 instances start. How should the solutions architect prevent this in future DR events?',
      id: 'Saat latihan failover Disaster Recovery terjadwal di Region Warm Standby (us-west-2), Auto Scaling group mencoba naik dari 4 ke 80 instance EC2 c6i.4xlarge, namun peluncuran gagal karena error batas vCPU setelah baru 12 instance menyala. Bagaimana cara mencegah hal ini pada kejadian DR mendatang?'
    },
    options: [
      { en: 'Enable AWS CloudTrail in us-west-2 so EC2 limits raise automatically during failover.', id: 'Aktifkan AWS CloudTrail di us-west-2 agar batas EC2 otomatis naik saat failover.' },
      { en: 'Attach an IAM AdministratorAccess policy to the Auto Scaling service-linked role.', id: 'Pasang policy IAM AdministratorAccess ke service-linked role Auto Scaling.' },
      { en: 'Replace the Application Load Balancer with a Network Load Balancer in us-west-2.', id: 'Ganti Application Load Balancer dengan Network Load Balancer di us-west-2.' },
      { en: 'Proactively audit and request increased AWS Service Quotas (such as Running On-Demand Standard vCPUs and Elastic IPs) in the standby DR Region and monitor quota utilization via CloudWatch / Trusted Advisor.', id: 'Audit dan ajukan kenaikan AWS Service Quotas (seperti Running On-Demand Standard vCPUs dan Elastic IPs) secara proaktif di Region standby DR serta pantau pemakaian kuota lewat CloudWatch / Trusted Advisor.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Service Quotas are enforced per Region independently. A standby DR Region that normally runs little capacity often has default low quotas; architects must proactively request quota increases in DR Regions ahead of time and test them.',
      id: 'AWS Service Quotas berlaku terpisah di tiap Region. Region standby DR yang sehari-hari sepi sering masih memakai kuota default rendah; arsitek wajib mengajukan kenaikan kuota di Region DR jauh sebelum bencana dan mengujinya.'
    },
    wrong: [
      { en: 'CloudTrail records API audit logs and never raises service quotas.', id: 'CloudTrail hanya mencatat log audit API dan tidak pernah menaikkan service quota.' },
      { en: 'IAM policies cannot bypass AWS account/Region Service Quotas.', id: 'IAM policy tidak bisa melewati batas Service Quotas akun/Region AWS.' },
      { en: 'Changing load balancer types has no effect on EC2 vCPU limits.', id: 'Mengganti jenis load balancer tidak berpengaruh pada batas vCPU EC2.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['vCPU limit error', 'mentok kuota Region standby', 'Ajukan kenaikan AWS Service Quotas di Region DR'],
      ['Warm Standby Region', 'kuota tiap Region terpisah', 'Audit & naikkan Service Quotas secara proaktif']
    ],
    tip: {
      en: 'DR Region scale-out hits limits → Service Quotas are per-Region; proactively raise quotas in standby Regions!',
      id: 'Scale-out Region DR mentok limit → Service Quotas berlaku per Region; naikkan kuota di Region standby secara proaktif!'
    }
  },
  {
    id: 'saa-d2-33',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A checkout transaction flows asynchronously through Amazon API Gateway, three AWS Lambda functions, Amazon SQS, and Amazon DynamoDB. Users occasionally report 6-second delays, and engineers cannot tell which microservice or downstream call causes the bottleneck. Which AWS service provides end-to-end distributed tracing and a visual service map across these components?',
      id: 'Sebuah transaksi checkout mengalir melewati Amazon API Gateway, tiga fungsi AWS Lambda, Amazon SQS, dan Amazon DynamoDB. Pengguna sesekali melaporkan kelambatan 6 detik, dan engineer tidak tahu microservice atau panggilan hilir mana yang jadi bottleneck. Layanan AWS mana yang menyediakan distributed tracing end-to-end dan service map visual lintas komponen ini?'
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
      ['flows asynchronously through Amazon API Gateway, three AWS Lambda functions, Amazon SQS, and Amazon DynamoDB', 'request lintas banyak microservice', 'Gunakan AWS X-Ray'],
      ['end-to-end distributed tracing and a visual service map', 'distributed tracing & service map', 'Fitur inti AWS X-Ray']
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
    q: {
      en: 'An operations team manually SSHes into running EC2 web servers to apply OS patches and deploy code updates. Over time, servers drift in configuration and fail unpredictably during scale-out. The architect wants to adopt immutable infrastructure so every deployment is repeatable, consistent, and quickly reversible. Which AWS pattern should they implement?',
      id: 'Sebuah tim operasi biasa SSH manual ke web server EC2 yang sedang berjalan untuk memasang patch OS dan update kode. Lama-kelamaan konfigurasi antar server melenceng (drift) dan gagal tak terduga saat scale-out. Arsitek ingin menerapkan immutable infrastructure agar setiap deployment konsisten, repeatable, dan cepat di-rollback. Pola AWS mana yang harus diterapkan?'
    },
    options: [
      { en: 'Keep SSHing into live servers but maintain a shared spreadsheet of manual commands.', id: 'Tetap SSH ke server aktif tetapi catat perintah manual di spreadsheet bersama.' },
      { en: 'Automate hardened Golden AMI builds with EC2 Image Builder, manage infrastructure via AWS CloudFormation, and roll out updates by creating a new Launch Template version and running an Auto Scaling Instance Refresh.', id: 'Otomatiskan pembuatan Golden AMI yang di-hardening dengan EC2 Image Builder, kelola infrastruktur lewat AWS CloudFormation, dan rilis pembaruan lewat versi Launch Template baru + Auto Scaling Instance Refresh.' },
      { en: 'Disable Auto Scaling and run one large vertical EC2 instance so all configurations stay identical.', id: 'Matikan Auto Scaling dan jalankan satu instance EC2 besar secara vertikal agar konfigurasi selalu sama.' },
      { en: 'Take manual EBS snapshots once a year and copy files over FTP during outages.', id: 'Ambil snapshot EBS manual setahun sekali lalu salin file lewat FTP saat gangguan.' }
    ],
    answer: 1,
    why: {
      en: 'Immutable infrastructure never mutates live servers in place; instead, EC2 Image Builder produces versioned Golden AMIs deployed declaratively via CloudFormation and Launch Templates + ASG Instance Refresh, eliminating configuration drift and making rollback trivial.',
      id: 'Immutable infrastructure tidak mengubah server aktif di tempat; sebaliknya EC2 Image Builder membangun Golden AMI berversi yang di-deploy via CloudFormation dan Launch Template + ASG Instance Refresh sehingga tidak ada configuration drift dan rollback sangat mudah.'
    },
    wrong: [
      { en: 'Manual SSH changes cause configuration drift and human error.', id: 'Perubahan SSH manual justru memicu configuration drift dan human error.' },
      { en: '', id: '' },
      { en: 'Running a single vertical EC2 instance creates a single point of failure and breaks fault tolerance.', id: 'Menjalankan satu EC2 vertikal menciptakan single point of failure.' },
      { en: 'Annual snapshots and manual FTP copies are slow, error-prone, and not immutable infrastructure.', id: 'Snapshot tahunan dan salin FTP manual lambat, rawan salah, dan bukan immutable infrastructure.' }
    ],
    keywords: [
      ['servers drift in configuration', 'cegah configuration drift', 'Terapkan immutable infrastructure'],
      ['immutable infrastructure', 'ganti instance baru alih-alih patch in-place', 'EC2 Image Builder + CloudFormation + Launch Template / Instance Refresh']
    ],
    tip: {
      en: 'Immutable infrastructure → EC2 Image Builder (Golden AMI) + CloudFormation + ASG Launch Template / Instance Refresh.',
      id: 'Immutable infrastructure → EC2 Image Builder (Golden AMI) + CloudFormation + ASG Launch Template / Instance Refresh.'
    }
  },
  {
    id: 'saa-d2-35',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A company lifts and shifts a legacy commercial licensing application to Amazon EC2. Because of vendor licensing restrictions, only ONE instance can run at any given time and the application code cannot be modified, yet it reads shared config files on a POSIX file system and must automatically recover in another Availability Zone if the current AZ fails. Which architecture satisfies this?',
      id: 'Sebuah perusahaan memigrasikan aplikasi lisensi komersial legacy ke Amazon EC2. Karena pembatasan lisensi vendor, hanya SATU instance yang boleh berjalan dalam satu waktu dan kode aplikasi tidak bisa diubah, namun aplikasi membaca file konfigurasi di file system POSIX dan harus pulih otomatis di Availability Zone lain jika AZ saat ini gagal. Arsitektur mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Store config files on an EBS gp3 volume and run the single EC2 instance without Auto Scaling.', id: 'Simpan file konfigurasi pada volume EBS gp3 lalu jalankan satu instance EC2 tanpa Auto Scaling.' },
      { en: 'Refactor the application into AWS Lambda functions and Amazon DynamoDB.', id: 'Tulis ulang aplikasi menjadi fungsi AWS Lambda dan Amazon DynamoDB.' },
      { en: 'Place the EC2 instance in an Auto Scaling group spanning multiple Availability Zones with Min=1, Desired=1, and Max=1, and store the shared POSIX config files on Amazon EFS.', id: 'Letakkan instance EC2 dalam Auto Scaling group lintas beberapa Availability Zone dengan Min=1, Desired=1, dan Max=1, serta simpan file konfigurasi POSIX bersama di Amazon EFS.' },
      { en: 'Run 4 active EC2 instances simultaneously across 2 AZs behind an ALB.', id: 'Jalankan 4 instance EC2 aktif bersamaan di 2 AZ di belakang ALB.' }
    ],
    answer: 2,
    why: {
      en: 'An Auto Scaling group configured with Min=1/Desired=1/Max=1 across multiple AZs guarantees only one instance runs at a time (honoring the license) while automatically launching a replacement in a healthy AZ if failure occurs. Amazon EFS is multi-AZ POSIX storage so the replacement instance immediately mounts the same files.',
      id: 'Auto Scaling group dengan Min=1/Desired=1/Max=1 lintas beberapa AZ menjamin hanya satu instance berjalan sekaligus (mematuhi lisensi) sambil otomatis menyalakan pengganti di AZ sehat saat terjadi kegagalan. Amazon EFS adalah storage POSIX multi-AZ sehingga instance pengganti langsung bisa membaca file yang sama.'
    },
    wrong: [
      { en: 'EBS is tied to a single AZ and without an ASG the instance will not automatically relaunch in another AZ.', id: 'EBS hanya terikat di satu AZ dan tanpa ASG instance tidak otomatis menyala ulang di AZ lain.' },
      { en: 'The question states the legacy application code cannot be modified.', id: 'Soal menyatakan kode aplikasi legacy tidak dapat dimodifikasi.' },
      { en: '', id: '' },
      { en: 'Running 4 simultaneous instances violates the single-instance vendor license constraint.', id: 'Menjalankan 4 instance bersamaan melanggar batasan lisensi vendor yang hanya mengizinkan 1 instance.' }
    ],
    keywords: [
      ['only ONE instance can run at any given time', 'hanya 1 instance boleh aktif', 'ASG dengan Min=1, Desired=1, Max=1 lintas multi-AZ'],
      ['reads shared config files on a POSIX file system', 'storage POSIX lintas AZ', 'Gunakan Amazon EFS (EBS hanya single-AZ)']
    ],
    tip: {
      en: 'Legacy single-instance app needing Multi-AZ auto-recovery without code changes → ASG (Min/Max=1) across AZs + Amazon EFS.',
      id: 'Aplikasi legacy 1-instance butuh auto-recovery Multi-AZ tanpa ubah kode → ASG (Min/Max=1) lintas AZ + Amazon EFS.'
    }
  },

  // ===================== DOMAIN 3: Design High-Performing Architectures (33 questions) =====================
  {
    id: 'saa-d3-01',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A company runs a high-transaction SAP HANA database on an Amazon EC2 instance and requires sustained 120,000 IOPS and sub-millisecond latency on persistent block storage. Which Amazon EBS volume type meets this performance requirement?',
      id: 'Sebuah perusahaan menjalankan database SAP HANA bertransaksi tinggi pada instance Amazon EC2 dan membutuhkan 120.000 IOPS berkelanjutan serta latensi sub-milidetik pada block storage persisten. Tipe volume Amazon EBS mana yang memenuhi syarat performa ini?'
    },
    options: [
      { en: 'Amazon EBS gp3 (General Purpose SSD)', id: 'Amazon EBS gp3 (General Purpose SSD)' },
      { en: 'Amazon EBS st1 (Throughput Optimized HDD)', id: 'Amazon EBS st1 (Throughput Optimized HDD)' },
      { en: 'Amazon EBS sc1 (Cold HDD)', id: 'Amazon EBS sc1 (Cold HDD)' },
      { en: 'Amazon EBS io2 Block Express (Provisioned IOPS SSD)', id: 'Amazon EBS io2 Block Express (Provisioned IOPS SSD)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EBS io2 Block Express delivers up to 256,000 IOPS, up to 4,000 MiB/s throughput, sub-millisecond latency, and 99.999% durability—built specifically for I/O-intensive mission-critical databases like SAP HANA and Oracle.',
      id: 'Amazon EBS io2 Block Express mendukung hingga 256.000 IOPS, throughput hingga 4.000 MiB/s, latensi sub-milidetik, dan durabilitas 99,999%—dirancang khusus untuk database kritis ber-IOPS ekstrem seperti SAP HANA dan Oracle.'
    },
    wrong: [
      { en: 'EBS gp3 tops out at 16,000 IOPS per volume, far below the 120,000 IOPS requirement.', id: 'EBS gp3 maksimal hanya 16.000 IOPS per volume, jauh di bawah kebutuhan 120.000 IOPS.' },
      { en: 'EBS st1 is magnetic HDD optimized for large sequential throughput (max 500 IOPS), not high random IOPS.', id: 'EBS st1 adalah HDD untuk throughput sekuensial (maks 500 IOPS), bukan IOPS acak tinggi.' },
      { en: 'EBS sc1 is the lowest-cost cold HDD (max 250 IOPS), completely unsuitable for high-IOPS databases.', id: 'EBS sc1 adalah cold HDD termurah (maks 250 IOPS), tidak cocok untuk database ber-IOPS tinggi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['120,000 IOPS and sub-millisecond latency', 'IOPS ekstrem & latensi sub-ms', 'Hanya EBS io2 Block Express (maks 256.000 IOPS)'],
      ['persistent block storage', 'block storage persisten', 'Amazon EBS io2 Block Express']
    ],
    tip: {
      en: 'EBS IOPS limits: gp3 up to 16,000 IOPS; io2 Block Express up to 256,000 IOPS (sub-ms latency).',
      id: 'Batas IOPS EBS: gp3 maks 16.000 IOPS; io2 Block Express maks 256.000 IOPS (latensi sub-ms).'
    }
  },
  {
    id: 'saa-d3-02',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An analytics cluster on Amazon EC2 sequentially writes large streaming log batches (up to 400 MiB/s per node) to attached data volumes while keeping storage costs low, and also needs a reliable boot volume for the Linux OS. Which combination of Amazon EBS volume types should the architect choose?',
      id: 'Sebuah cluster analitik di Amazon EC2 menulis batch log streaming besar secara sekuensial (hingga 400 MiB/s per node) ke volume data terpasang sambil menjaga biaya storage tetap rendah, sekaligus butuh volume boot andal untuk OS Linux. Kombinasi tipe volume Amazon EBS mana yang harus dipilih?'
    },
    options: [
      { en: 'Use EBS gp3 for the Linux OS boot volume and EBS st1 (Throughput Optimized HDD) for the sequential streaming log data volume.', id: 'Gunakan EBS gp3 untuk volume boot OS Linux dan EBS st1 (Throughput Optimized HDD) untuk volume data log streaming sekuensial.' },
      { en: 'Use EBS st1 for both the Linux OS boot volume and the log data volume.', id: 'Gunakan EBS st1 untuk volume boot OS Linux maupun volume data log.' },
      { en: 'Use EBS sc1 for the Linux OS boot volume and EBS io2 for the sequential log volume.', id: 'Gunakan EBS sc1 untuk volume boot OS Linux dan EBS io2 untuk volume log sekuensial.' },
      { en: 'Use Amazon S3 Glacier Flexible Retrieval mounted as the OS root volume.', id: 'Gunakan Amazon S3 Glacier Flexible Retrieval yang di-mount sebagai root volume OS.' }
    ],
    answer: 0,
    why: {
      en: 'EBS HDD volumes (st1 and sc1) cannot be used as boot volumes; gp3 is ideal for the OS boot disk, while st1 delivers up to 500 MiB/s sequential throughput at much lower cost per GB than SSDs for big data and log processing.',
      id: 'Volume HDD EBS (st1 dan sc1) tidak dapat dipakai sebagai boot volume; gp3 ideal untuk disk boot OS, sedangkan st1 menyediakan throughput sekuensial hingga 500 MiB/s dengan biaya per GB jauh lebih murah daripada SSD untuk big data/log.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EBS st1 cannot be used as a root/boot volume.', id: 'EBS st1 tidak didukung sebagai volume boot/root.' },
      { en: 'EBS sc1 cannot be used as a boot volume, and io2 is far more expensive than needed for sequential log throughput.', id: 'EBS sc1 tidak bisa dipakai boot, dan io2 terlalu mahal untuk throughput log sekuensial.' },
      { en: 'Amazon S3 Glacier is archival object storage and cannot serve as an EC2 OS boot volume.', id: 'S3 Glacier adalah arsip object storage dan tidak dapat menjadi disk boot OS EC2.' }
    ],
    keywords: [
      ['sequentially writes large streaming log batches', 'throughput sekuensial besar & hemat', 'EBS st1 (Throughput Optimized HDD)'],
      ['boot volume for the Linux OS', 'st1/sc1 tidak bisa boot', 'Pakai gp3 untuk boot volume']
    ],
    tip: {
      en: 'Sequential big data/logs → EBS st1 (up to 500 MiB/s); remember st1 & sc1 CANNOT be boot volumes (use gp3).',
      id: 'Big data/log sekuensial → EBS st1 (maks 500 MiB/s); ingat st1 & sc1 TIDAK bisa boot (pakai gp3).'
    }
  },
  {
    id: 'saa-d3-03',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A content management system runs on Linux EC2 instances across three Availability Zones plus AWS Lambda functions that occasionally generate thumbnails. Both the EC2 fleet and Lambda functions must concurrently read and write to the exact same POSIX-compliant shared file system that grows and shrinks automatically without provisioning capacity upfront. Which AWS storage service fits best?',
      id: 'Sebuah sistem manajemen konten berjalan di instance EC2 Linux di tiga Availability Zone plus fungsi AWS Lambda yang sesekali membuat thumbnail. Baik armada EC2 maupun fungsi Lambda harus dapat membaca dan menulis bersamaan ke file system bersama kompatibel POSIX yang membesar dan mengecil otomatis tanpa provisioning kapasitas di awal. Layanan storage AWS mana yang paling pas?'
    },
    options: [
      { en: 'Amazon EBS gp3 with Multi-Attach enabled.', id: 'Amazon EBS gp3 dengan Multi-Attach aktif.' },
      { en: 'Amazon EFS (Elastic File System) with Elastic Throughput mode.', id: 'Amazon EFS (Elastic File System) dengan mode Elastic Throughput.' },
      { en: 'EC2 Instance Store.', id: 'EC2 Instance Store.' },
      { en: 'Amazon FSx for Windows File Server.', id: 'Amazon FSx for Windows File Server.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon EFS provides an elastic, multi-AZ NFS/POSIX shared file system that scales capacity and throughput automatically (Elastic Throughput) and can be mounted concurrently by EC2, ECS/Fargate, and AWS Lambda across multiple AZs.',
      id: 'Amazon EFS menyediakan file system NFS/POSIX multi-AZ elastis yang otomatis menyesuaikan kapasitas dan throughput (Elastic Throughput) serta bisa di-mount serentak oleh EC2, ECS/Fargate, dan AWS Lambda lintas AZ.'
    },
    wrong: [
      { en: 'EBS gp3 does not support Multi-Attach (only io1/io2 do), EBS is single-AZ only, and Lambda cannot mount EBS volumes directly.', id: 'EBS gp3 tidak mendukung Multi-Attach, EBS hanya single-AZ, dan Lambda tidak bisa me-mount EBS.' },
      { en: '', id: '' },
      { en: 'EC2 Instance Store is local ephemeral storage tied to a single physical host and cannot be shared across instances or AZs.', id: 'EC2 Instance Store bersifat lokal sementara pada satu host fisik, tidak bisa dibagikan lintas instance/AZ.' },
      { en: 'FSx for Windows File Server uses SMB for Windows workloads rather than native Linux/Lambda NFS mounts.', id: 'FSx for Windows memakai protokol SMB untuk Windows, bukan mount NFS elastis untuk Linux/Lambda.' }
    ],
    keywords: [
      ['Linux EC2 instances across three Availability Zones plus AWS Lambda', 'shared file system lintas AZ + Lambda', 'Pilih Amazon EFS'],
      ['grows and shrinks automatically without provisioning capacity', 'elastis tanpa provisioning kapasitas', 'Amazon EFS (Elastic Throughput)']
    ],
    tip: {
      en: 'Multi-AZ shared Linux NFS storage for EC2 + ECS + Lambda → Amazon EFS.',
      id: 'Shared Linux NFS multi-AZ untuk EC2 + ECS + Lambda → Amazon EFS.'
    }
  },
  {
    id: 'saa-d3-04',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A corporate engineering division migrates 50 Windows Server EC2 instances to AWS. The Windows applications require a fully managed, Multi-AZ shared file system supporting native SMB protocol, Windows NTFS ACL permissions, Shadow Copies, and Microsoft Active Directory integration. Which storage service should the solutions architect select?',
      id: 'Sebuah divisi engineering korporat memigrasikan 50 instance Windows Server EC2 ke AWS. Aplikasi Windows membutuhkan file system bersama Multi-AZ terkelola penuh yang mendukung protokol SMB native, izin NTFS ACL Windows, Shadow Copies, dan integrasi Microsoft Active Directory. Layanan storage mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon S3 with S3 Access Points', id: 'Amazon S3 dengan S3 Access Points' },
      { en: 'Amazon FSx for Windows File Server (Multi-AZ deployment)', id: 'Amazon FSx for Windows File Server (deployment Multi-AZ)' },
      { en: 'Amazon EBS io2 Multi-Attach', id: 'Amazon EBS io2 Multi-Attach' }
    ],
    answer: 2,
    why: {
      en: 'Amazon FSx for Windows File Server is built on Windows Server and natively supports SMB, Windows NTFS ACLs, DFS, Volume Shadow Copies, Multi-AZ failover, and Microsoft Active Directory integration.',
      id: 'Amazon FSx for Windows File Server dibangun di atas Windows Server dan mendukung secara native SMB, Windows NTFS ACL, DFS, Volume Shadow Copies, Multi-AZ, serta integrasi Microsoft Active Directory.'
    },
    wrong: [
      { en: 'Amazon EFS supports NFS for Linux only and does not support SMB, NTFS ACLs, or Windows EC2 instances.', id: 'Amazon EFS hanya mendukung NFS untuk Linux, tidak mendukung SMB, NTFS ACL, atau Windows.' },
      { en: 'Amazon S3 is object storage accessed over HTTP APIs, not a native SMB/NTFS Windows file share.', id: 'Amazon S3 adalah object storage via HTTP API, bukan shared file system SMB/NTFS.' },
      { en: '', id: '' },
      { en: 'EBS io2 Multi-Attach is single-AZ block storage and requires a cluster-aware file system rather than managed SMB/AD file sharing.', id: 'EBS io2 Multi-Attach hanya single-AZ dan bukan file share SMB/AD terkelola.' }
    ],
    keywords: [
      ['native SMB protocol, Windows NTFS ACL permissions', 'SMB + NTFS + AD untuk Windows', 'Pilih Amazon FSx for Windows File Server'],
      ['Multi-AZ shared file system', 'file share Windows Multi-AZ', 'Amazon FSx for Windows File Server']
    ],
    tip: {
      en: 'Windows shared file system (SMB + NTFS + Active Directory) → Amazon FSx for Windows File Server.',
      id: 'Shared file system Windows (SMB + NTFS + Active Directory) → Amazon FSx for Windows File Server.'
    }
  },
  {
    id: 'saa-d3-05',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An autonomous vehicle research team trains deep learning models on hundreds of GPU EC2 instances that must read petabytes of training images stored in Amazon S3 at hundreds of gigabytes per second with sub-millisecond POSIX file system latency, and write final model checkpoints back to S3 seamlessly. Which storage service delivers this HPC performance?',
      id: 'Sebuah tim riset kendaraan otonom melatih model deep learning di ratusan instance EC2 GPU yang harus membaca petabyte gambar latih di Amazon S3 pada kecepatan ratusan gigabyte per detik dengan latensi file system POSIX sub-milidetik, lalu menulis checkpoint model kembali ke S3 dengan mulus. Layanan storage mana yang memberikan performa HPC ini?'
    },
    options: [
      { en: 'Amazon EFS Standard with Bursting Throughput.', id: 'Amazon EFS Standard dengan Bursting Throughput.' },
      { en: 'AWS Storage Gateway S3 File Gateway.', id: 'AWS Storage Gateway S3 File Gateway.' },
      { en: 'Amazon EBS st1 attached to each GPU instance.', id: 'Amazon EBS st1 yang dipasang di setiap instance GPU.' },
      { en: 'Amazon FSx for Lustre linked directly to the Amazon S3 data repository.', id: 'Amazon FSx for Lustre yang ditautkan langsung ke repositori data Amazon S3.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon FSx for Lustre is a high-performance parallel POSIX file system built for HPC and ML training, scaling to hundreds of GB/s and millions of IOPS with native transparent S3 data repository integration.',
      id: 'Amazon FSx for Lustre adalah file system POSIX paralel berperforma ekstrem untuk HPC dan training ML, mendukung ratusan GB/s serta jutaan IOPS dengan integrasi repositori data Amazon S3 secara native.'
    },
    wrong: [
      { en: 'EFS does not deliver hundreds of GB/s parallel HPC throughput or native transparent S3 repository syncing like FSx for Lustre.', id: 'EFS tidak mencapai throughput HPC paralel ratusan GB/s atau sinkronisasi S3 native seperti FSx for Lustre.' },
      { en: 'Storage Gateway is designed for on-premises hybrid caching, not hundred-GB/s cloud GPU training clusters.', id: 'Storage Gateway untuk cache hybrid on-premises, bukan cluster training GPU ratusan GB/s.' },
      { en: 'EBS st1 is magnetic HDD (max 500 MiB/s) and cannot be shared across hundreds of GPU instances.', id: 'EBS st1 adalah HDD (maks 500 MiB/s) dan tidak bisa dibagi ke ratusan instance GPU.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['trains deep learning models on hundreds of GPU EC2 instances', 'HPC / ML training throughput ekstrem', 'Pilih Amazon FSx for Lustre'],
      ['hundreds of gigabytes per second with sub-millisecond POSIX file system latency, and write final model checkpoints back to S3', 'POSIX paralel super cepat terintegrasi S3', 'Amazon FSx for Lustre + S3 link']
    ],
    tip: {
      en: 'HPC / ML training + hundreds of GB/s POSIX + native S3 integration → Amazon FSx for Lustre.',
      id: 'Training HPC/ML + ratusan GB/s POSIX + integrasi S3 native → Amazon FSx for Lustre.'
    }
  },
  {
    id: 'saa-d3-06',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An enterprise runs mixed Linux, Windows, and VMware workloads on premises backed by NetApp arrays and relies on simultaneous NFS, SMB, and iSCSI multiprotocol access, instant storage cloning, and SnapMirror replication. They want to migrate this shared storage layer to AWS with minimal re-architecture. Which AWS storage service should they choose?',
      id: 'Sebuah perusahaan menjalankan workload campuran Linux, Windows, dan VMware di on-premises memakai array NetApp dan mengandalkan akses multiprotokol NFS, SMB, dan iSCSI bersamaan, instant cloning, serta replikasi SnapMirror. Mereka ingin memigrasikan lapisan storage bersama ini ke AWS dengan perubahan arsitektur minimal. Layanan storage AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon FSx for NetApp ONTAP', id: 'Amazon FSx for NetApp ONTAP' },
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon FSx for OpenZFS', id: 'Amazon FSx for OpenZFS' },
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' }
    ],
    answer: 0,
    why: {
      en: 'Amazon FSx for NetApp ONTAP is the only AWS file service supporting simultaneous multiprotocol NFS, SMB, and iSCSI access along with native NetApp features like SnapMirror replication, deduplication, and instant FlexClone.',
      id: 'Amazon FSx for NetApp ONTAP adalah satu-satunya layanan file AWS yang mendukung akses multiprotokol NFS, SMB, dan iSCSI bersamaan lengkap dengan fitur native NetApp seperti SnapMirror, deduplikasi, dan FlexClone.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon EFS only supports Linux NFS, not SMB, iSCSI, or SnapMirror.', id: 'Amazon EFS hanya mendukung Linux NFS, bukan SMB, iSCSI, atau SnapMirror.' },
      { en: 'FSx for OpenZFS supports NFS for Linux ZFS workloads, not SMB/iSCSI multiprotocol or NetApp SnapMirror.', id: 'FSx for OpenZFS mendukung NFS Linux ZFS, bukan multiprotokol SMB/iSCSI atau NetApp SnapMirror.' },
      { en: 'S3 is object storage and does not expose NFS, SMB, or iSCSI block/file protocols.', id: 'S3 adalah object storage dan tidak menyediakan protokol file/block NFS, SMB, atau iSCSI.' }
    ],
    keywords: [
      ['simultaneous NFS, SMB, and iSCSI multiprotocol access', 'multiprotokol NFS + SMB + iSCSI', 'Ciri khas Amazon FSx for NetApp ONTAP'],
      ['SnapMirror replication', 'ekosistem NetApp', 'Pilih Amazon FSx for NetApp ONTAP']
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
    q: {
      en: 'A film post-production studio keeps 500 TB of video archives in Amazon S3, while local on-premises editing workstations need low-latency SMB/NFS access to the most recently edited 20 TB of footage without storing all 500 TB on premises. Which hybrid AWS storage service meets this need?',
      id: 'Sebuah studio pascaproduksi film menyimpan 500 TB arsip video di Amazon S3, sementara workstation editing lokal di on-premises membutuhkan akses SMB/NFS berlatensi rendah ke 20 TB rekaman terbaru tanpa harus menyimpan seluruh 500 TB di on-premises. Layanan storage hybrid AWS mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'AWS DataSync', id: 'AWS DataSync' },
      { en: 'AWS Storage Gateway (Amazon S3 File Gateway)', id: 'AWS Storage Gateway (Amazon S3 File Gateway)' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' }
    ],
    answer: 1,
    why: {
      en: 'AWS Storage Gateway (Amazon S3 File Gateway) presents S3 buckets as local SMB/NFS file shares to on-premises workstations while caching frequently accessed files (the hot 20 TB) locally for low-latency editing.',
      id: 'AWS Storage Gateway (Amazon S3 File Gateway) menyajikan bucket S3 sebagai file share SMB/NFS lokal ke workstation on-premises sekaligus meng-cache file yang sering diakses (20 TB terbaru) secara lokal untuk latensi rendah.'
    },
    wrong: [
      { en: 'DataSync performs scheduled/bulk online transfers between storage systems rather than acting as a live local caching SMB/NFS file gateway.', id: 'DataSync melakukan transfer data massal online, bukan bertindak sebagai gateway cache SMB/NFS lokal.' },
      { en: '', id: '' },
      { en: 'Transfer Family provides SFTP/FTPS/FTP endpoints, not low-latency local SMB/NFS caching.', id: 'Transfer Family menyediakan endpoint SFTP/FTPS/FTP, bukan cache lokal SMB/NFS.' },
      { en: 'S3 Transfer Acceleration speeds up internet uploads/downloads to S3 via CloudFront edges, not local SMB/NFS caching.', id: 'S3 Transfer Acceleration mempercepat upload/download jarak jauh, bukan cache file lokal SMB/NFS.' }
    ],
    keywords: [
      ['on-premises editing workstations need low-latency SMB/NFS access', 'cache lokal on-prem via SMB/NFS', 'AWS Storage Gateway (S3 File Gateway)'],
      ['without storing all 500 TB on premises', 'data utama di S3, cache hot data di lokal', 'S3 File Gateway']
    ],
    tip: {
      en: 'On-prem low-latency local file cache backed by Amazon S3 → AWS Storage Gateway (S3 File Gateway).',
      id: 'Cache file lokal on-premises berlatensi rendah dengan backend S3 → AWS Storage Gateway (S3 File Gateway).'
    }
  },
  {
    id: 'saa-d3-08',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A CPU-intensive AWS Lambda function converts large PDF reports uploaded to S3 and currently runs with 512 MB of memory, taking 45 seconds per file and occasionally running out of scratch space when processing 2 GB PDFs. The team wants to dramatically reduce execution time and handle 2 GB temporary files without changing languages or moving off Lambda. What should the architect configure?',
      id: 'Sebuah fungsi AWS Lambda yang berat di CPU mengonversi laporan PDF besar dari S3 dan saat ini memakai memori 512 MB, butuh 45 detik per file serta sesekali kehabisan ruang disk sementara saat memproses PDF 2 GB. Tim ingin memangkas waktu eksekusi secara drastis dan menangani file sementara 2 GB tanpa pindah dari Lambda. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Attach an Amazon EBS gp3 volume to the Lambda function and keep memory at 512 MB.', id: 'Pasang volume Amazon EBS gp3 ke fungsi Lambda dan biarkan memori tetap 512 MB.' },
      { en: 'Increase Lambda Reserved Concurrency to allocate more CPU cores to each single invocation.', id: 'Naikkan Lambda Reserved Concurrency untuk memberi lebih banyak core CPU pada setiap eksekusi tunggal.' },
      { en: 'Increase the Lambda memory allocation (up to 10,240 MB, which scales CPU and network power proportionally) and increase ephemeral /tmp storage (up to 10 GB).', id: 'Naikkan alokasi memori Lambda (hingga 10.240 MB, yang menaikkan tenaga CPU dan jaringan secara proporsional) serta perbesar penyimpanan sementara /tmp (hingga 10 GB).' },
      { en: 'Change the Lambda timeout to 60 minutes.', id: 'Ubah timeout Lambda menjadi 60 menit.' }
    ],
    answer: 2,
    why: {
      en: 'In AWS Lambda, CPU power and network bandwidth scale linearly with configured memory (up to 10,240 MB, ~6 vCPUs), so increasing memory speeds up CPU-bound tasks—often at similar or lower cost. Ephemeral /tmp storage can be configured independently up to 10 GB.',
      id: 'Di AWS Lambda, tenaga CPU dan bandwidth jaringan naik proporsional mengikuti memori yang dialokasikan (hingga 10.240 MB), sehingga menaikkan memori mempercepat tugas CPU-bound. Penyimpanan sementara /tmp bisa dinaikkan terpisah hingga 10 GB.'
    },
    wrong: [
      { en: 'AWS Lambda functions cannot attach Amazon EBS volumes directly.', id: 'Fungsi AWS Lambda tidak bisa dipasangi volume Amazon EBS.' },
      { en: 'Reserved Concurrency controls how many invocations run in parallel, not the CPU speed of a single invocation.', id: 'Reserved Concurrency mengatur jumlah eksekusi paralel, bukan tenaga CPU per eksekusi.' },
      { en: '', id: '' },
      { en: 'Lambda maximum timeout is strictly 15 minutes (900 seconds), not 60 minutes.', id: 'Batas timeout maksimum Lambda adalah 15 menit (900 detik), bukan 60 menit.' }
    ],
    keywords: [
      ['CPU-intensive AWS Lambda function', 'percepat CPU di Lambda', 'Naikkan memori Lambda (CPU naik proporsional, maks 10.240 MB)'],
      ['running out of scratch space when processing 2 GB PDFs', 'ruang disk sementara /tmp kurang', 'Perbesar /tmp Lambda (maks 10 GB)']
    ],
    tip: {
      en: 'Lambda limits: max 15 min, memory up to 10,240 MB (CPU scales with RAM!), /tmp up to 10 GB.',
      id: 'Batas Lambda: maks 15 mnt, memori hingga 10.240 MB (CPU naik bersama RAM!), /tmp hingga 10 GB.'
    }
  },
  {
    id: 'saa-d3-09',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An asynchronous document-processing tier runs on Amazon EC2 instances in an Auto Scaling group that polls an Amazon SQS queue. Currently, the ASG scales on average CPU utilization, which stays low while I/O waits occur—causing thousands of messages to back up in the queue before scaling triggers. Which scaling metric should the architect use instead?',
      id: 'Sebuah tier pemroses dokumen asinkron berjalan di instance Amazon EC2 dalam Auto Scaling group yang mem-poll antrean Amazon SQS. Saat ini ASG melakukan scaling berdasarkan rata-rata CPU, yang tetap rendah saat menunggu I/O—menyebabkan ribuan pesan menumpuk di antrean sebelum scaling terpicu. Metrik scaling mana yang sebaiknya dipakai?'
    },
    options: [
      { en: 'Scale based on EC2 NetworkIn bytes per minute.', id: 'Scale berdasarkan EC2 NetworkIn bytes per menit.' },
      { en: 'Scale based on EBS VolumeReadOps.', id: 'Scale berdasarkan EBS VolumeReadOps.' },
      { en: 'Replace Auto Scaling with a fixed schedule that adds instances only at midnight.', id: 'Ganti Auto Scaling dengan jadwal tetap yang menambah instance hanya saat tengah malam.' },
      { en: 'Publish a custom CloudWatch metric for BacklogPerInstance (SQS ApproximateNumberOfMessagesVisible divided by active ASG instances) and attach a Target Tracking scaling policy.', id: 'Publikasikan metrik kustom CloudWatch BacklogPerInstance (SQS ApproximateNumberOfMessagesVisible dibagi jumlah instance ASG aktif) lalu pasang kebijakan Target Tracking scaling.' }
    ],
    answer: 3,
    why: {
      en: 'For SQS-driven worker fleets, scaling on backlog per instance (ApproximateNumberOfMessagesVisible / InServiceInstances) directly tracks real work waiting in the queue and scales workers proportionally to maintain a target processing latency.',
      id: 'Untuk armada worker berbasis SQS, scaling berdasarkan backlog per instance (ApproximateNumberOfMessagesVisible / InServiceInstances) langsung mencerminkan antrean pekerjaan nyata dan menjaga waktu proses tetap sesuai target.'
    },
    wrong: [
      { en: 'NetworkIn does not accurately measure unprocessed queue backlog.', id: 'NetworkIn tidak mencerminkan panjang antrean pesan yang belum diproses.' },
      { en: 'EBS VolumeReadOps does not reflect waiting SQS messages.', id: 'EBS VolumeReadOps tidak mencerminkan pesan yang menumpuk di SQS.' },
      { en: 'Fixed midnight schedules fail when unpredictable daytime document bursts occur.', id: 'Jadwal tetap tengah malam gagal saat lonjakan dokumen terjadi di siang hari.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['polls an Amazon SQS queue', 'worker membaca antrean SQS', 'Scale berdasarkan backlog SQS per instance'],
      ['thousands of messages to back up in the queue', 'CPU tidak akurat untuk antrean', 'ApproximateNumberOfMessagesVisible / InServiceInstances + Target Tracking']
    ],
    tip: {
      en: 'Auto Scaling EC2 workers consuming SQS → Target Tracking on BacklogPerInstance (ApproximateNumberOfMessagesVisible / instances).',
      id: 'Auto Scaling worker EC2 pembaca SQS → Target Tracking pada BacklogPerInstance (ApproximateNumberOfMessagesVisible / jumlah instance).'
    }
  },
  {
    id: 'saa-d3-10',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A pharmaceutical research lab runs nightly molecular docking simulations packaged as Docker containers. Each run queues 5,000 dependent and independent jobs lasting 30–90 minutes each, and requires dynamic provisioning of compute-optimized and Spot instances that scale to zero when idle. Which AWS service is purpose-built for this workload?',
      id: 'Sebuah lab riset farmasi menjalankan simulasi molekuler malam hari yang dikemas sebagai container Docker. Setiap proses mengantrekan 5.000 job dependen maupun independen berdurasi 30–90 menit masing-masing, serta butuh provisioning dinamis instance compute-optimized dan Spot yang turun ke nol saat menganggur. Layanan AWS mana yang dirancang khusus untuk workload ini?'
    },
    options: [
      { en: 'AWS Batch with managed EC2 Spot/On-Demand compute environments and job queues.', id: 'AWS Batch dengan managed EC2 Spot/On-Demand compute environments dan job queues.' },
      { en: 'AWS Lambda with SQS event source mapping.', id: 'AWS Lambda dengan SQS event source mapping.' },
      { en: 'Amazon Elastic Beanstalk worker environment.', id: 'Amazon Elastic Beanstalk worker environment.' },
      { en: 'Amazon API Gateway with Step Functions Express Workflows.', id: 'Amazon API Gateway dengan Step Functions Express Workflows.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Batch is purpose-built for running thousands of containerized batch/HPC jobs with job dependencies, queues, and automated provisioning of optimal EC2/Spot/Fargate compute environments that scale to zero when idle.',
      id: 'AWS Batch dirancang khusus untuk menjalankan ribuan job batch/HPC berbasis container lengkap dengan dependensi antar job, antrean, serta provisioning otomatis EC2/Spot/Fargate yang turun ke nol saat selesai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Lambda times out at 15 minutes and cannot run 30–90 minute simulations.', id: 'AWS Lambda punya batas maksimal 15 menit sehingga tidak bisa menjalankan simulasi 30–90 menit.' },
      { en: 'Elastic Beanstalk is designed for web applications rather than complex dependent batch job queues scaling to zero.', id: 'Elastic Beanstalk dirancang untuk aplikasi web, bukan antrean 5.000 job batch dengan dependensi.' },
      { en: 'Step Functions Express Workflows max out at 5 minutes.', id: 'Step Functions Express Workflows maksimal hanya 5 menit.' }
    ],
    keywords: [
      ['5,000 dependent and independent jobs lasting 30–90 minutes', 'job batch paralel > 15 mnt dengan dependensi', 'Pilih AWS Batch'],
      ['scale to zero when idle', 'provisioning compute otomatis & Spot', 'AWS Batch managed compute environment']
    ],
    tip: {
      en: 'Thousands of containerized batch jobs (>15 min) + job dependencies + Spot/scale-to-zero → AWS Batch.',
      id: 'Ribuan job batch container (>15 menit) + dependensi job + Spot/scale-to-zero → AWS Batch.'
    }
  },
  {
    id: 'saa-d3-11',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An aerospace company runs a tightly coupled MPI computational fluid dynamics (CFD) simulation across 32 compute-optimized EC2 instances. The simulation requires the lowest possible inter-node network latency and maximum single-stream network throughput up to 100 Gbps. Which EC2 placement and networking configuration should be used?',
      id: 'Sebuah perusahaan kedirgantaraan menjalankan simulasi computational fluid dynamics (CFD) berbasis MPI yang saling terikat erat di 32 instance EC2 compute-optimized. Simulasi membutuhkan latensi jaringan antar-node serendah mungkin dan throughput jaringan maksimum hingga 100 Gbps. Konfigurasi penempatan dan jaringan EC2 mana yang harus dipakai?'
    },
    options: [
      { en: 'Spread Placement Group across three Availability Zones with standard networking.', id: 'Spread Placement Group di tiga Availability Zone dengan jaringan standar.' },
      { en: 'Cluster Placement Group within a single Availability Zone with Enhanced Networking (ENA) and Elastic Fabric Adapter (EFA).', id: 'Cluster Placement Group di dalam satu Availability Zone dengan Enhanced Networking (ENA) dan Elastic Fabric Adapter (EFA).' },
      { en: 'Partition Placement Group across two AWS Regions with VPC Peering.', id: 'Partition Placement Group di dua AWS Region dengan VPC Peering.' },
      { en: 'Dedicated Hosts spread across different VPCs connected via AWS Transit Gateway.', id: 'Dedicated Hosts yang tersebar di VPC berbeda terhubung lewat AWS Transit Gateway.' }
    ],
    answer: 1,
    why: {
      en: 'A Cluster Placement Group packs instances physically close together inside a single AZ for lowest latency and highest non-blocking network bandwidth, and ENA + EFA provide OS-bypass HPC networking for MPI workloads.',
      id: 'Cluster Placement Group menempatkan instance berdekatan secara fisik di dalam satu AZ demi latensi jaringan terendah dan bandwidth tertinggi, sementara ENA + EFA memberi jaringan HPC khusus untuk workload MPI.'
    },
    wrong: [
      { en: 'Spread Placement Groups separate instances across distinct racks (max 7/AZ) for fault isolation, increasing latency.', id: 'Spread Placement Group justru memisahkan instance ke rak berbeda (maks 7/AZ) demi isolasi kegagalan, bukan HPC.' },
      { en: '', id: '' },
      { en: 'Cross-Region placement adds huge latency and Partition Placement Groups are for large distributed stores like HDFS/Cassandra, not tightly coupled MPI.', id: 'Penempatan lintas Region menambah latensi besar dan Partition untuk Hadoop/Cassandra, bukan MPI super cepat.' },
      { en: 'Routing between VPCs over Transit Gateway introduces extra hops and higher latency than a single-AZ Cluster Placement Group.', id: 'Routing antar VPC lewat Transit Gateway menambah hop dan latensi dibanding Cluster Placement Group dalam 1 AZ.' }
    ],
    keywords: [
      ['tightly coupled MPI', 'HPC / MPI antar-node', 'Gunakan Cluster Placement Group + EFA'],
      ['lowest possible inter-node network latency', 'latensi jaringan antar-EC2 terendah', 'Cluster Placement Group (1 AZ) + ENA/EFA']
    ],
    tip: {
      en: 'Tightly coupled HPC / MPI lowest inter-node latency → Cluster Placement Group (single AZ) + ENA / EFA.',
      id: 'HPC / MPI latensi antar-node terendah → Cluster Placement Group (1 AZ) + ENA / EFA.'
    }
  },
  {
    id: 'saa-d3-12',
    domain: 3,
    task: '3.2',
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
      ['6 EC2 instances across two Availability Zones (3 per AZ)', '≤ 7 instance per AZ', 'Memenuhi batas Spread Placement Group'],
      ['completely separate underlying hardware racks', 'rak fisik terpisah untuk tiap instance kritis', 'Pilih Spread Placement Group']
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
    q: {
      en: 'A global news site serves 10 million requests per minute through Amazon CloudFront. The team needs to normalize URL query strings and add HTTP security headers on every viewer request with sub-millisecond execution time and the LOWEST cost at the edge. Which edge compute feature should they choose?',
      id: 'Sebuah situs berita global melayani 10 juta request per menit lewat Amazon CloudFront. Tim perlu menormalisasi URL query string dan menambahkan HTTP security headers pada setiap viewer request dengan waktu eksekusi sub-milidetik dan biaya PALING rendah di edge. Fitur komputasi edge mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Lambda@Edge on Origin Response.', id: 'AWS Lambda@Edge pada Origin Response.' },
      { en: 'A regional AWS Lambda function behind an Application Load Balancer.', id: 'Fungsi AWS Lambda regional di belakang Application Load Balancer.' },
      { en: 'Amazon ECS on AWS Fargate in every AWS Region.', id: 'Amazon ECS di AWS Fargate di setiap AWS Region.' },
      { en: 'Amazon CloudFront Functions on Viewer Request/Response.', id: 'Amazon CloudFront Functions pada Viewer Request/Response.' }
    ],
    answer: 3,
    why: {
      en: 'CloudFront Functions run lightweight JavaScript at all 600+ CloudFront edge locations with sub-millisecond startup/execution, scale to millions of requests per second, and cost a fraction of Lambda@Edge—purpose-built for header manipulation, URL rewrites, and cache-key normalization.',
      id: 'CloudFront Functions menjalankan JavaScript ringan di seluruh Edge Location CloudFront dengan waktu eksekusi sub-milidetik, skala jutaan request/detik, dan biaya jauh lebih murah dari Lambda@Edge—dirancang khusus untuk manipulasi header, rewrite URL, dan normalisasi cache key.'
    },
    wrong: [
      { en: 'Lambda@Edge runs at Regional Edge Caches with higher latency and ~6x higher cost, better suited for heavier network/SDK logic.', id: 'Lambda@Edge berjalan di Regional Edge Cache dengan biaya lebih mahal, lebih cocok untuk logika berat/akses jaringan.' },
      { en: 'Sending every request back to a regional ALB and Lambda defeats edge caching and increases latency.', id: 'Mengembalikan setiap request ke ALB/Lambda regional merusak manfaat edge caching dan menaikkan latensi.' },
      { en: 'Deploying ECS Fargate across every Region is massive operational and cost overkill for header/URL rewrites.', id: 'Men-deploy ECS Fargate di semua Region terlalu mahal dan rumit hanya untuk ubah header/URL.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['normalize URL query strings and add HTTP security headers', 'manipulasi URL/header ringan di edge', 'Cocok dengan CloudFront Functions'],
      ['sub-millisecond execution time and the LOWEST cost at the edge', 'eksekusi sub-ms & termurah', 'CloudFront Functions (vs Lambda@Edge)']
    ],
    tip: {
      en: 'Lightweight sub-ms URL/header edits at millions req/s → CloudFront Functions; heavier edge logic/network calls → Lambda@Edge.',
      id: 'Ubah URL/header ringan sub-ms skala jutaan req/dtk → CloudFront Functions; logika berat/panggilan jaringan → Lambda@Edge.'
    }
  },
  {
    id: 'saa-d3-14',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An augmented reality (AR) gaming startup requires single-digit millisecond latency between mobile players connected over 5G carrier networks and real-time game rendering compute nodes, without traffic traversing multiple internet hops to a distant AWS Region. Which AWS edge infrastructure service should the architect deploy to?',
      id: 'Sebuah startup game augmented reality (AR) membutuhkan latensi milidetik tunggal antara pemain mobile yang terhubung lewat jaringan operator 5G dan node compute rendering game real-time, tanpa trafik melewati banyak hop internet menuju AWS Region yang jauh. Layanan infrastruktur edge AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Wavelength', id: 'AWS Wavelength' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'AWS Outposts installed in the company headquarters', id: 'AWS Outposts yang dipasang di kantor pusat perusahaan' }
    ],
    answer: 0,
    why: {
      en: 'AWS Wavelength embeds AWS compute and storage directly inside telecommunications providers 5G networks, delivering ultra-low single-digit millisecond latency to 5G mobile devices without leaving the carrier network.',
      id: 'AWS Wavelength menanamkan layanan compute dan storage AWS langsung di dalam jaringan 5G operator telekomunikasi, memberikan latensi ultra-rendah milidetik tunggal ke perangkat mobile 5G tanpa keluar jaringan operator.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Direct Connect connects private on-premises data centers to AWS, not mobile 5G consumer handsets.', id: 'Direct Connect menghubungkan data center on-premises ke AWS, bukan perangkat mobile 5G pengguna.' },
      { en: 'S3 Transfer Acceleration speeds up object uploads to S3, not real-time AR game rendering compute.', id: 'S3 Transfer Acceleration mempercepat upload objek S3, bukan komputasi rendering game AR real-time.' },
      { en: 'AWS Outposts brings AWS hardware into a private customer data center, not across public 5G telecom edge networks.', id: 'AWS Outposts menaruh hardware AWS di data center perusahaan sendiri, bukan di jaringan 5G operator seluler.' }
    ],
    keywords: [
      ['single-digit millisecond latency between mobile players connected over 5G carrier networks', 'latensi ultra-rendah di jaringan 5G operator', 'Ciri khas AWS Wavelength'],
      ['real-time game rendering compute nodes', 'compute di tepi 5G', 'Pilih AWS Wavelength']
    ],
    tip: {
      en: 'Ultra-low latency on 5G mobile carrier networks → AWS Wavelength (vs metro cities = Local Zones; on-prem DC = Outposts).',
      id: 'Latensi ultra-rendah di jaringan 5G operator → AWS Wavelength (kota metro = Local Zones; data center sendiri = Outposts).'
    }
  },
  {
    id: 'saa-d3-15',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A competitive mobile game displays a live global top-100 player leaderboard that updates thousands of times per second. The database layer must maintain automatically sorted rankings in memory with sub-millisecond response times, Multi-AZ automatic failover, and snapshot persistence. Which AWS service and engine should the architect select?',
      id: 'Sebuah game mobile kompetitif menampilkan papan peringkat (leaderboard) top-100 global real-time yang diperbarui ribuan kali per detik. Lapisan database harus menjaga peringkat terurut otomatis di memori dengan respons sub-milidetik, failover otomatis Multi-AZ, dan persistensi snapshot. Layanan dan engine AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached.', id: 'Amazon ElastiCache for Memcached.' },
      { en: 'Amazon ElastiCache for Valkey / Redis OSS using Sorted Sets with Multi-AZ replication enabled.', id: 'Amazon ElastiCache for Valkey / Redis OSS memakai Sorted Sets dengan replikasi Multi-AZ aktif.' },
      { en: 'Amazon Redshift Serverless.', id: 'Amazon Redshift Serverless.' },
      { en: 'Amazon Athena querying Amazon S3.', id: 'Amazon Athena yang melakukan query ke Amazon S3.' }
    ],
    answer: 1,
    why: {
      en: 'ElastiCache for Valkey / Redis OSS natively supports Sorted Sets (ideal for live leaderboards with O(log N) updates and instant top-N queries), sub-millisecond latency, Multi-AZ automatic failover, and snapshot persistence.',
      id: 'ElastiCache for Valkey / Redis OSS mendukung Sorted Sets secara native (ideal untuk leaderboard real-time), latensi sub-milidetik, failover otomatis Multi-AZ, dan persistensi snapshot.'
    },
    wrong: [
      { en: 'Memcached does not support complex data structures like Sorted Sets, Multi-AZ failover, or persistence snapshots.', id: 'Memcached tidak mendukung struktur data Sorted Sets, failover Multi-AZ, maupun persistensi snapshot.' },
      { en: '', id: '' },
      { en: 'Redshift is a columnar OLAP analytics warehouse, not a sub-millisecond live gaming leaderboard store.', id: 'Redshift adalah data warehouse analitik OLAP, bukan penyimpanan leaderboard game sub-milidetik.' },
      { en: 'Athena runs serverless batch SQL queries in seconds, far too slow for real-time sub-millisecond leaderboards.', id: 'Athena menjalankan query SQL dalam hitungan detik, jauh terlalu lambat untuk leaderboard sub-milidetik.' }
    ],
    keywords: [
      ['live global top-100 player leaderboard', 'leaderboard real-time (Sorted Sets)', 'Pilih ElastiCache Valkey / Redis OSS'],
      ['Multi-AZ automatic failover, and snapshot persistence', 'Multi-AZ + persistensi', 'Valkey/Redis OSS (bukan Memcached)']
    ],
    tip: {
      en: 'Leaderboard (Sorted Sets), persistence, pub/sub, Multi-AZ failover → ElastiCache Valkey/Redis OSS (not Memcached).',
      id: 'Leaderboard (Sorted Sets), persistensi, pub/sub, failover Multi-AZ → ElastiCache Valkey/Redis OSS (bukan Memcached).'
    }
  },
  {
    id: 'saa-d3-16',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An engineering team wants a simple, horizontally scalable, multi-threaded in-memory object cache in front of Amazon RDS to cache rendered HTML fragments. They do NOT need data persistence, complex data types, or Multi-AZ replication because any cache miss safely rebuilds from the database. Which caching engine is specifically designed for this simple multi-threaded architecture?',
      id: 'Sebuah tim engineering menginginkan cache objek in-memory sederhana yang multi-threaded dan mudah di-scale secara horizontal di depan Amazon RDS untuk meng-cache fragmen HTML. Mereka TIDAK membutuhkan persistensi data, tipe data kompleks, atau replikasi Multi-AZ karena cache miss aman dibangun ulang dari database. Engine caching mana yang dirancang khusus untuk pola sederhana multi-threaded ini?'
    },
    options: [
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'Amazon Aurora Global Database', id: 'Amazon Aurora Global Database' },
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon OpenSearch Service', id: 'Amazon OpenSearch Service' }
    ],
    answer: 2,
    why: {
      en: 'ElastiCache for Memcached is a simple, multi-threaded, volatile key-value cache designed for easy horizontal node partitioning when persistence, complex structures, and replication are not required.',
      id: 'ElastiCache for Memcached adalah cache key-value volatil yang sederhana dan multi-threaded, dirancang untuk partisi horizontal mudah saat persistensi, struktur data kompleks, dan replikasi tidak dibutuhkan.'
    },
    wrong: [
      { en: 'DAX works exclusively in front of Amazon DynamoDB, not Amazon RDS.', id: 'DAX hanya bekerja di depan Amazon DynamoDB, bukan Amazon RDS.' },
      { en: 'Aurora Global Database is a relational database engine, not an ephemeral multi-threaded object cache.', id: 'Aurora Global Database adalah database relasional, bukan cache objek volatil multi-threaded.' },
      { en: '', id: '' },
      { en: 'OpenSearch is a full-text search and log analytics engine, not a sub-millisecond HTML fragment cache.', id: 'OpenSearch adalah mesin pencarian teks dan analitik log, bukan cache fragmen HTML sub-milidetik.' }
    ],
    keywords: [
      ['simple, horizontally scalable, multi-threaded in-memory object cache', 'cache sederhana multi-threaded', 'Ciri khas ElastiCache for Memcached'],
      ['do NOT need data persistence, complex data types, or Multi-AZ replication', 'tanpa persistensi/replikasi/struktur kompleks', 'Memcached']
    ],
    tip: {
      en: 'Simple multi-threaded volatile object cache (no persistence/replication) → ElastiCache for Memcached.',
      id: 'Cache objek volatil sederhana multi-threaded (tanpa persistensi/replikasi) → ElastiCache for Memcached.'
    }
  },
  {
    id: 'saa-d3-17',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An e-commerce product catalog stored in Amazon DynamoDB serves 95% reads and 5% writes. During holiday flash sales, product detail lookups must drop from single-digit milliseconds to microseconds without rewriting existing DynamoDB API application code or managing cache invalidation logic manually. Which AWS service should be added?',
      id: 'Sebuah katalog produk e-commerce yang disimpan di Amazon DynamoDB melayani 95% baca dan 5% tulis. Saat flash sale liburan, pencarian detail produk harus turun dari milidetik ke mikrodetik tanpa menulis ulang kode API DynamoDB aplikasi maupun mengelola logika invalidasi cache manual. Layanan AWS mana yang harus ditambahkan?'
    },
    options: [
      { en: 'Amazon RDS Proxy', id: 'Amazon RDS Proxy' },
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon DynamoDB Streams with AWS Lambda', id: 'Amazon DynamoDB Streams dengan AWS Lambda' },
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon DynamoDB Accelerator (DAX) is a fully managed, API-compatible in-memory cache built specifically for DynamoDB, cutting read latency from milliseconds to microseconds for read-heavy workloads with minimal client SDK endpoint change.',
      id: 'Amazon DynamoDB Accelerator (DAX) adalah cache in-memory terkelola penuh yang kompatibel dengan API DynamoDB, menurunkan latensi baca dari milidetik ke mikrodetik untuk beban read-heavy hanya dengan mengarahkan endpoint klien SDK.'
    },
    wrong: [
      { en: 'RDS Proxy is for relational Amazon RDS and Aurora databases, not DynamoDB.', id: 'RDS Proxy khusus untuk database relasional RDS dan Aurora, bukan DynamoDB.' },
      { en: 'ElastiCache for Memcached is not DynamoDB API-compatible and requires rewriting application caching logic.', id: 'ElastiCache for Memcached tidak kompatibel dengan API DynamoDB dan menuntut penulisan ulang kode cache.' },
      { en: 'DynamoDB Streams captures item-level write changes for triggers rather than providing microsecond read caching.', id: 'DynamoDB Streams menangkap perubahan tulis untuk pemicu event, bukan cache baca mikrodetik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon DynamoDB serves 95% reads', 'beban baca berat di DynamoDB', 'Pilih DynamoDB Accelerator (DAX)'],
      ['drop from single-digit milliseconds to microseconds without rewriting existing DynamoDB API', 'latensi mikrodetik + API kompatibel', 'Amazon DynamoDB Accelerator (DAX)']
    ],
    tip: {
      en: 'Read-heavy DynamoDB + microsecond latency + API-compatible cache → DynamoDB Accelerator (DAX).',
      id: 'DynamoDB read-heavy + latensi mikrodetik + cache kompatibel API → DynamoDB Accelerator (DAX).'
    }
  },
  {
    id: 'saa-d3-18',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A ticketing and event startup runs a PostgreSQL database whose traffic is nearly zero overnight, spikes 30x within seconds whenever an influencer shares a link, and drops back down 10 minutes later. Manually resizing RDS instances causes brief downtime and slow reactions. Which relational database option scales capacity smoothly in seconds to match sudden demand?',
      id: 'Sebuah startup tiket acara menjalankan database PostgreSQL yang trafiknya hampir nol di malam hari, melonjak 30x dalam hitungan detik setiap kali influencer membagikan tautan, lalu turun kembali 10 menit kemudian. Mengubah ukuran instance RDS secara manual menimbulkan downtime singkat dan lambat bereaksi. Opsi database relasional mana yang menaik-turunkan kapasitas secara halus dalam hitungan detik?'
    },
    options: [
      { en: 'Amazon Aurora PostgreSQL Serverless v2', id: 'Amazon Aurora PostgreSQL Serverless v2' },
      { en: 'Amazon RDS for PostgreSQL with manual vertical scaling', id: 'Amazon RDS for PostgreSQL dengan vertical scaling manual' },
      { en: 'Self-managed PostgreSQL on a fixed EC2 Reserved Instance', id: 'PostgreSQL mandiri di satu EC2 Reserved Instance tetap' },
      { en: 'Amazon Redshift Provisioned cluster', id: 'Cluster Amazon Redshift Provisioned' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Aurora Serverless v2 automatically scales fine-grained compute capacity (Aurora Capacity Units) up and down in fractions of a second without disrupting active connections—ideal for highly variable, spiky SQL workloads.',
      id: 'Amazon Aurora Serverless v2 menaik-turunkan kapasitas komputasi secara halus (ACU) dalam sepersekian detik tanpa memutus koneksi aktif—sangat ideal untuk beban SQL yang sangat fluktuatif dan melonjak mendadak.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Manual vertical scaling on standard RDS causes brief failover/downtime and cannot react within seconds.', id: 'Vertical scaling manual di RDS standar memicu downtime singkat dan terlalu lambat merespons lonjakan detik.' },
      { en: 'A fixed EC2 instance must either be massively over-provisioned 24/7 or crash during 30x spikes.', id: 'Satu EC2 tetap memaksa over-provisioning mahal 24/7 atau tumbang saat lonjakan 30x.' },
      { en: 'Redshift is an OLAP analytics warehouse, not a transactional PostgreSQL OLTP database.', id: 'Redshift adalah data warehouse OLAP, bukan database transaksi PostgreSQL OLTP.' }
    ],
    keywords: [
      ['PostgreSQL database whose traffic is nearly zero overnight, spikes 30x within seconds', 'beban SQL sangat fluktuatif / lonjakan tiba-tiba', 'Pilih Amazon Aurora Serverless v2'],
      ['scales capacity smoothly in seconds', 'scaling halus instan tanpa putus koneksi', 'Aurora PostgreSQL Serverless v2']
    ],
    tip: {
      en: 'Spiky, unpredictable relational SQL load needing instant fine-grained scaling → Amazon Aurora Serverless v2.',
      id: 'Beban SQL tak terduga/melonjak mendadak butuh scaling instan halus → Amazon Aurora Serverless v2.'
    }
  },
  {
    id: 'saa-d3-19',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A logistics enterprise wants to migrate a 4 TB on-premises Oracle database (including tables, views, and PL/SQL stored procedures) to Amazon Aurora PostgreSQL with minimal production downtime during the cutover. Which AWS migration tool combination is required for this heterogeneous migration?',
      id: 'Sebuah perusahaan logistik ingin memigrasikan database Oracle on-premises berukuran 4 TB (termasuk tabel, view, dan stored procedure PL/SQL) ke Amazon Aurora PostgreSQL dengan downtime produksi minimal saat cutover. Kombinasi alat migrasi AWS mana yang dibutuhkan untuk migrasi heterogen ini?'
    },
    options: [
      { en: 'AWS DataSync and Amazon S3 Transfer Acceleration.', id: 'AWS DataSync dan Amazon S3 Transfer Acceleration.' },
      { en: 'AWS Schema Conversion Tool (AWS SCT) to convert the Oracle schema and PL/SQL code to PostgreSQL, plus AWS DMS with Change Data Capture (CDC) for continuous minimal-downtime data replication.', id: 'AWS Schema Conversion Tool (AWS SCT) untuk mengonversi skema Oracle dan kode PL/SQL ke PostgreSQL, plus AWS DMS dengan Change Data Capture (CDC) untuk replikasi data berlanjut dengan downtime minimal.' },
      { en: 'AWS DMS alone, because AWS DMS automatically translates all PL/SQL stored procedures without schema conversion.', id: 'AWS DMS saja, karena AWS DMS otomatis menerjemahkan seluruh stored procedure PL/SQL tanpa konversi skema.' },
      { en: 'AWS Application Migration Service (MGN) to replicate the Oracle database directly into Aurora storage.', id: 'AWS Application Migration Service (MGN) untuk mereplikasi database Oracle langsung ke storage Aurora.' }
    ],
    answer: 1,
    why: {
      en: 'Migrating between different database engines (Oracle → Aurora PostgreSQL) is a heterogeneous migration: AWS SCT converts database schemas, views, and PL/SQL code first, and AWS DMS migrates existing data plus ongoing changes (CDC) for minimal cutover downtime.',
      id: 'Migrasi antar engine database berbeda (Oracle → Aurora PostgreSQL) adalah migrasi heterogen: AWS SCT mengonversi skema, view, dan PL/SQL terlebih dahulu, lalu AWS DMS memindahkan data awal plus perubahan berlanjut (CDC) demi downtime minimal.'
    },
    wrong: [
      { en: 'DataSync transfers files/objects between file systems and S3, not relational database schemas and CDC transactions.', id: 'DataSync untuk transfer file/objek ke S3/EFS/FSx, bukan konversi skema database dan CDC.' },
      { en: '', id: '' },
      { en: 'AWS DMS handles data movement and basic table structures, but heterogeneous engine migrations with views/stored procedures require AWS SCT.', id: 'AWS DMS memindahkan data, tetapi konversi skema/view/PL-SQL lintas engine berbeda tetap memerlukan AWS SCT.' },
      { en: 'MGN lift-and-shifts entire virtual machines to EC2; it cannot migrate Oracle into managed Amazon Aurora PostgreSQL.', id: 'MGN memindahkan seluruh VM ke EC2 (rehost), bukan migrasi Oracle ke Aurora PostgreSQL.' }
    ],
    keywords: [
      ['Oracle database (including tables, views, and PL/SQL stored procedures) to Amazon Aurora PostgreSQL', 'migrasi heterogen lintas engine', 'Wajib AWS SCT + AWS DMS'],
      ['minimal production downtime', 'replikasi berlanjut (CDC)', 'AWS DMS dengan CDC']
    ],
    tip: {
      en: 'Heterogeneous DB migration (e.g. Oracle/SQL Server → Aurora PostgreSQL/MySQL) → AWS SCT + AWS DMS (CDC).',
      id: 'Migrasi DB heterogen (mis. Oracle/SQL Server → Aurora PostgreSQL/MySQL) → AWS SCT + AWS DMS (CDC).'
    }
  },
  {
    id: 'saa-d3-20',
    domain: 3,
    task: '3.3',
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
      en: 'Amazon Neptune is a fully managed graph database optimized for storing billions of highly connected relationships and executing millisecond multi-hop graph traversals via Apache TinkerPop Gremlin, openCypher, and SPARQL.',
      id: 'Amazon Neptune adalah graph database terkelola penuh yang dioptimalkan untuk menyimpan miliaran relasi saling terhubung dan menjalankan query traversal multi-hop dalam milidetik lewat Gremlin, openCypher, dan SPARQL.'
    },
    wrong: [
      { en: 'Relational SQL databases degrade rapidly on deep multi-hop recursive joins across billions of edges.', id: 'Database SQL relasional melambat drastis saat menjalankan join rekursif multi-hop pada miliaran relasi.' },
      { en: 'DynamoDB is a key-value/document store and does not natively execute Gremlin/openCypher graph traversals.', id: 'DynamoDB adalah key-value/document store dan tidak mendukung traversal graf Gremlin/openCypher.' },
      { en: '', id: '' },
      { en: 'Amazon Keyspaces is a managed Apache Cassandra wide-column database, not a graph database.', id: 'Amazon Keyspaces adalah wide-column database kompatibel Cassandra, bukan graph database.' }
    ],
    keywords: [
      ['multi-hop payment relationships', 'relasi terhubung kompleks / fraud ring', 'Pilih graph database Amazon Neptune'],
      ['Gremlin or openCypher traversal queries', 'bahasa query graf', 'Amazon Neptune']
    ],
    tip: {
      en: 'Highly connected data, fraud rings, social graphs, Gremlin/openCypher/SPARQL → Amazon Neptune.',
      id: 'Data relasi kompleks, fraud ring, social graph, Gremlin/openCypher/SPARQL → Amazon Neptune.'
    }
  },
  {
    id: 'saa-d3-21',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A retail engineering team is migrating an existing product catalog service built on MongoDB to AWS. They want to keep using their existing MongoDB drivers and JSON document queries while offloading patching, backups, and high-availability scaling to a fully managed AWS database. Which service should they select?',
      id: 'Sebuah tim engineering ritel memigrasikan layanan katalog produk yang dibangun di atas MongoDB ke AWS. Mereka ingin tetap memakai driver MongoDB dan query dokumen JSON yang ada sambil menyerahkan patching, backup, dan scaling High Availability ke database terkelola AWS. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon Keyspaces (for Apache Cassandra)', id: 'Amazon Keyspaces (for Apache Cassandra)' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon DocumentDB (with MongoDB compatibility)', id: 'Amazon DocumentDB (with MongoDB compatibility)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon DocumentDB is a fully managed, scalable JSON document database built with MongoDB API compatibility so teams can migrate MongoDB workloads with existing drivers and tools.',
      id: 'Amazon DocumentDB adalah database dokumen JSON terkelola penuh yang kompatibel dengan API MongoDB sehingga tim bisa memigrasikan workload MongoDB sambil tetap memakai driver dan alat yang ada.'
    },
    wrong: [
      { en: 'Amazon Keyspaces is compatible with Apache Cassandra (CQL), not MongoDB.', id: 'Amazon Keyspaces kompatibel dengan Apache Cassandra (CQL), bukan MongoDB.' },
      { en: 'Redshift is a relational SQL OLAP data warehouse, not a MongoDB-compatible document database.', id: 'Redshift adalah data warehouse SQL OLAP, bukan database dokumen kompatibel MongoDB.' },
      { en: 'ElastiCache for Memcached is a volatile key-value cache, not a durable MongoDB-compatible database.', id: 'ElastiCache for Memcached adalah cache volatil, bukan database persisten kompatibel MongoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['existing MongoDB drivers and JSON document queries', 'kompatibel MongoDB & dokumen JSON', 'Pilih Amazon DocumentDB'],
      ['fully managed AWS database', 'database dokumen terkelola', 'Amazon DocumentDB (with MongoDB compatibility)']
    ],
    tip: {
      en: 'Managed MongoDB-compatible JSON document DB → Amazon DocumentDB; Managed Cassandra → Amazon Keyspaces.',
      id: 'Database dokumen JSON kompatibel MongoDB → Amazon DocumentDB; Cassandra terkelola → Amazon Keyspaces.'
    }
  },
  {
    id: 'saa-d3-22',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A SaaS company runs three containerized HTTP microservices on Amazon ECS: /orders, /billing, and /inventory. They want a single HTTPS entry point that routes requests to the appropriate ECS target group based on URL path and hostname, terminates TLS with ACM, and integrates directly with AWS WAF. Which load balancer should they deploy?',
      id: 'Sebuah perusahaan SaaS menjalankan tiga microservice HTTP berbasis container di Amazon ECS: /orders, /billing, dan /inventory. Mereka ingin satu pintu masuk HTTPS yang merutekan request ke target group ECS yang tepat berdasarkan URL path dan hostname, melakukan terminasi TLS dengan ACM, serta terintegrasi langsung dengan AWS WAF. Load balancer mana yang harus di-deploy?'
    },
    options: [
      { en: 'Application Load Balancer (ALB)', id: 'Application Load Balancer (ALB)' },
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Gateway Load Balancer (GWLB)', id: 'Gateway Load Balancer (GWLB)' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 0,
    why: {
      en: 'Application Load Balancer operates at Layer 7 (HTTP/HTTPS), natively supporting path-based (/orders, /billing) and host-based routing to ECS target groups, ACM TLS termination, and direct AWS WAF integration.',
      id: 'Application Load Balancer bekerja di Layer 7 (HTTP/HTTPS), mendukung path-based (/orders, /billing) dan host-based routing ke target group ECS, terminasi TLS ACM, serta integrasi langsung AWS WAF.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'NLB operates at Layer 4 (TCP/UDP) and cannot inspect URL paths/hostnames or attach AWS WAF directly.', id: 'NLB bekerja di Layer 4 (TCP/UDP) sehingga tidak bisa melihat URL path/hostname maupun dipasang AWS WAF langsung.' },
      { en: 'GWLB routes Layer 3/4 IP traffic to third-party security appliances, not HTTP path-based microservice routing.', id: 'GWLB merutekan trafik Layer 3/4 ke appliance firewall pihak ketiga, bukan routing HTTP path microservice.' },
      { en: 'Transit Gateway is a regional VPC/network router, not a Layer 7 HTTP load balancer.', id: 'Transit Gateway adalah router jaringan antar-VPC, bukan load balancer HTTP Layer 7.' }
    ],
    keywords: [
      ['based on URL path and hostname', 'path-based & host-based routing (L7)', 'Pilih Application Load Balancer (ALB)'],
      ['integrates directly with AWS WAF', 'HTTP/S + WAF', 'Application Load Balancer (ALB)']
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
    q: {
      en: 'A financial market-data feed distributes real-time FIX protocol messages over raw TCP and UDP to institutional subscribers. The front-end load balancer must handle millions of requests per second with ultra-low latency, preserve original client source IP addresses, and expose static Elastic IP addresses per Availability Zone for subscriber firewalls. Which load balancer should be chosen?',
      id: 'Sebuah feed data pasar keuangan mendistribusikan pesan protokol FIX real-time lewat TCP dan UDP mentah ke pelanggan institusi. Load balancer depan harus menangani jutaan request per detik dengan latensi ultra-rendah, mempertahankan alamat IP asli klien, dan menyediakan Elastic IP statis per Availability Zone untuk firewall pelanggan. Load balancer mana yang harus dipilih?'
    },
    options: [
      { en: 'Application Load Balancer (ALB)', id: 'Application Load Balancer (ALB)' },
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Gateway Load Balancer (GWLB)', id: 'Gateway Load Balancer (GWLB)' },
      { en: 'Amazon API Gateway REST API', id: 'Amazon API Gateway REST API' }
    ],
    answer: 1,
    why: {
      en: 'Network Load Balancer operates at Layer 4 (TCP, UDP, TLS), handles millions of requests per second at ultra-low latency, natively preserves client source IP addresses, and supports static Elastic IPs per AZ.',
      id: 'Network Load Balancer bekerja di Layer 4 (TCP, UDP, TLS), menangani jutaan request per detik berlatensi ultra-rendah, mempertahankan IP sumber klien, serta mendukung Elastic IP statis per AZ.'
    },
    wrong: [
      { en: 'ALB only supports Layer 7 HTTP/HTTPS/gRPC (no raw TCP/UDP) and does not provide static Elastic IPs natively.', id: 'ALB hanya mendukung Layer 7 HTTP/HTTPS/gRPC (bukan TCP/UDP mentah) dan tidak punya Elastic IP statis bawaan.' },
      { en: '', id: '' },
      { en: 'GWLB is specifically for transparent routing to inline network security appliances using GENEVE encapsulation.', id: 'GWLB khusus untuk inspeksi appliance keamanan jaringan inline lewat GENEVE.' },
      { en: 'API Gateway is for HTTP/REST/WebSocket APIs, not raw TCP/UDP FIX feeds with static IPs.', id: 'API Gateway untuk API HTTP/REST/WebSocket, bukan protokol TCP/UDP mentah ber-IP statis.' }
    ],
    keywords: [
      ['raw TCP and UDP', 'protokol Layer 4 TCP/UDP', 'Pilih Network Load Balancer (NLB)'],
      ['millions of requests per second with ultra-low latency', 'performa ekstrem + static IP', 'Network Load Balancer (NLB)']
    ],
    tip: {
      en: 'TCP/UDP Layer 4 + millions req/s + ultra-low latency + static Elastic IP → Network Load Balancer (NLB).',
      id: 'TCP/UDP Layer 4 + jutaan req/dtk + latensi ultra-rendah + IP statis → Network Load Balancer (NLB).'
    }
  },
  {
    id: 'saa-d3-24',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A security team deploys an Auto Scaling fleet of third-party virtual firewall and intrusion detection appliances in a dedicated inspection VPC. All traffic entering and leaving 10 application VPCs must transparently flow through these appliances for Layer 3/4 inspection while automatically scaling and replacing unhealthy appliances. Which load balancer is built for this?',
      id: 'Sebuah tim keamanan men-deploy armada Auto Scaling appliance firewall virtual dan IDS pihak ketiga di inspection VPC khusus. Seluruh trafik masuk dan keluar dari 10 VPC aplikasi harus mengalir transparan melewati appliance tersebut untuk inspeksi Layer 3/4 sambil otomatis scaling dan mengganti appliance rusak. Load balancer mana yang dibuat untuk ini?'
    },
    options: [
      { en: 'Application Load Balancer (ALB)', id: 'Application Load Balancer (ALB)' },
      { en: 'Network Load Balancer (NLB)', id: 'Network Load Balancer (NLB)' },
      { en: 'Gateway Load Balancer (GWLB)', id: 'Gateway Load Balancer (GWLB)' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' }
    ],
    answer: 2,
    why: {
      en: 'Gateway Load Balancer (GWLB) combines a transparent network gateway and Layer 3/4 load balancer (using GENEVE protocol on port 6081) specifically designed to deploy, scale, and health-check third-party virtual firewall/IDS/IPS appliances.',
      id: 'Gateway Load Balancer (GWLB) memadukan gateway jaringan transparan dan load balancer Layer 3/4 (protokol GENEVE) yang dirancang khusus untuk men-deploy, scaling, dan health-check appliance firewall/IDS/IPS virtual pihak ketiga.'
    },
    wrong: [
      { en: 'ALB only handles Layer 7 HTTP/HTTPS web traffic, not transparent Layer 3/4 security appliance inspection.', id: 'ALB hanya menangani trafik web HTTP/HTTPS Layer 7, bukan inspeksi appliance keamanan Layer 3/4.' },
      { en: 'NLB load-balances TCP/UDP application servers rather than acting as a bump-in-the-wire GENEVE appliance gateway.', id: 'NLB untuk server aplikasi TCP/UDP, bukan gateway transparan GENEVE untuk appliance keamanan.' },
      { en: '', id: '' },
      { en: 'CloudFront is a global HTTP CDN, not a VPC virtual appliance load balancer.', id: 'CloudFront adalah CDN HTTP global, bukan load balancer appliance jaringan VPC.' }
    ],
    keywords: [
      ['third-party virtual firewall and intrusion detection appliances', 'appliance firewall/IDS pihak ketiga', 'Ciri khas Gateway Load Balancer (GWLB)'],
      ['transparently flow through these appliances', 'inspeksi transparan L3/L4', 'Gateway Load Balancer (GWLB)']
    ],
    tip: {
      en: 'Inline third-party firewall / IDS / IPS virtual appliances → Gateway Load Balancer (GWLB).',
      id: 'Appliance virtual firewall / IDS / IPS pihak ketiga secara inline → Gateway Load Balancer (GWLB).'
    }
  },
  {
    id: 'saa-d3-25',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A large enterprise currently has 45 VPCs in us-east-1 plus two on-premises data centers connected via Site-to-Site VPN and Direct Connect. Managing a full mesh of VPC Peering connections has become unmanageable because VPC Peering is non-transitive. Which AWS networking service provides a scalable central hub-and-spoke topology?',
      id: 'Sebuah perusahaan besar saat ini memiliki 45 VPC di us-east-1 plus dua data center on-premises yang terhubung lewat Site-to-Site VPN dan Direct Connect. Mengelola full mesh koneksi VPC Peering sudah tidak terkendali karena VPC Peering bersifat non-transitif. Layanan jaringan AWS mana yang menyediakan topologi hub-and-spoke terpusat yang skalabel?'
    },
    options: [
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' },
      { en: 'NAT Gateways deployed in every VPC', id: 'NAT Gateways yang di-deploy di setiap VPC' },
      { en: 'Amazon Route 53 Private Hosted Zones', id: 'Amazon Route 53 Private Hosted Zones' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 3,
    why: {
      en: 'Because VPC Peering is non-transitive (45 VPCs would require 990 peering connections), AWS Transit Gateway acts as a regional cloud router / hub connecting thousands of VPCs, Site-to-Site VPNs, and Direct Connect gateways with transitive routing and centralized route tables.',
      id: 'Karena VPC Peering bersifat non-transitif (45 VPC butuh 990 koneksi peering), AWS Transit Gateway bertindak sebagai router/hub regional yang menyambungkan ribuan VPC, Site-to-Site VPN, dan Direct Connect dengan routing transitif terpusat.'
    },
    wrong: [
      { en: 'AWS PrivateLink exposes specific individual services uni-directionally; it is not a full transitive VPC-to-VPC and on-prem hub router.', id: 'PrivateLink mengekspos layanan individual searah, bukan router hub transitif untuk banyak VPC dan on-premises.' },
      { en: 'NAT Gateways provide outbound internet access for private subnets, not inter-VPC hub routing.', id: 'NAT Gateway untuk akses internet keluar private subnet, bukan routing hub antar-VPC.' },
      { en: 'Route 53 Private Hosted Zones resolve internal DNS names but do not route network packets between VPCs.', id: 'Route 53 Private Hosted Zone hanya me-resolve DNS internal, bukan merutekan paket jaringan antar VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['45 VPCs', 'banyak VPC + on-prem', 'Jangan pakai full-mesh Peering; pakai Transit Gateway'],
      ['VPC Peering is non-transitive', 'butuh hub transitif terpusat', 'AWS Transit Gateway']
    ],
    tip: {
      en: 'VPC Peering is non-transitive → For many VPCs + VPN/DX hub-and-spoke, use AWS Transit Gateway.',
      id: 'VPC Peering non-transitif → Untuk banyak VPC + VPN/DX pola hub-and-spoke, gunakan AWS Transit Gateway.'
    }
  },
  {
    id: 'saa-d3-26',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A real-time multiplayer shooter game uses a custom UDP protocol to communicate with game server fleets in us-east-1, eu-west-1, and ap-southeast-1. Players in South America and Africa experience high jitter and packet loss traversing the public internet. Which AWS networking service routes UDP traffic onto the AWS global backbone at the nearest edge location with minimal jitter?',
      id: 'Sebuah game shooter multiplayer real-time memakai protokol UDP kustom untuk berkomunikasi dengan armada server game di us-east-1, eu-west-1, dan ap-southeast-1. Pemain di Amerika Selatan dan Afrika mengalami jitter tinggi dan packet loss di internet publik. Layanan jaringan AWS mana yang merutekan trafik UDP ke backbone global AWS sejak lokasi edge terdekat dengan jitter minimal?'
    },
    options: [
      { en: 'AWS Global Accelerator routing to Regional Network Load Balancers or EC2 endpoints.', id: 'AWS Global Accelerator yang merutekan ke Network Load Balancer Regional atau endpoint EC2.' },
      { en: 'Amazon CloudFront with an S3 origin.', id: 'Amazon CloudFront dengan origin S3.' },
      { en: 'Amazon Route 53 Geolocation routing alone.', id: 'Amazon Route 53 Geolocation routing saja.' },
      { en: 'AWS Site-to-Site VPN from each player device.', id: 'AWS Site-to-Site VPN dari setiap perangkat pemain.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Global Accelerator advertises two static Anycast IPs from AWS edge locations worldwide, onboarding TCP and UDP player traffic immediately onto the congestion-free AWS private global backbone to cut jitter and latency.',
      id: 'AWS Global Accelerator menyiarkan dua IP Anycast statis dari Edge Location AWS di seluruh dunia, langsung membawa trafik TCP dan UDP pemain ke jaringan backbone privat AWS bebas macet guna menekan jitter dan latensi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFront accelerates HTTP/HTTPS web content and does not proxy arbitrary custom UDP gaming protocols.', id: 'CloudFront hanya mempercepat konten HTTP/HTTPS dan tidak mem-proxy protokol UDP gaming kustom.' },
      { en: 'Route 53 returns a Regional IP, after which player packets still travel across congested public internet paths.', id: 'Route 53 hanya mengembalikan IP Region, sehingga paket pemain tetap melewati rute internet publik yang padat.' },
      { en: 'Site-to-Site VPN connects corporate data centers to AWS, not consumer gaming devices.', id: 'Site-to-Site VPN untuk data center korporat ke AWS, bukan perangkat game konsumen.' }
    ],
    keywords: [
      ['custom UDP protocol', 'trafik non-HTTP (TCP/UDP) global', 'CloudFront tidak mendukung; pilih Global Accelerator'],
      ['onto the AWS global backbone at the nearest edge location', 'backbone AWS + IP Anycast statis', 'AWS Global Accelerator']
    ],
    tip: {
      en: 'Global performance for TCP/UDP (gaming, VoIP, IoT) over AWS backbone → AWS Global Accelerator.',
      id: 'Performa global TCP/UDP (gaming, VoIP, IoT) lewat backbone AWS → AWS Global Accelerator.'
    }
  },
  {
    id: 'saa-d3-27',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A media conglomerate has an on-premises studio in London that transfers terabytes of live production data daily to VPCs in three different AWS Regions (eu-west-2, us-east-1, and ap-southeast-1). They require consistent, dedicated 10 Gbps private network performance without purchasing separate physical fiber circuits for each Region. What should the architect deploy?',
      id: 'Sebuah konglomerat media punya studio on-premises di London yang mentransfer terabyte data produksi harian ke VPC di tiga AWS Region berbeda (eu-west-2, us-east-1, dan ap-southeast-1). Mereka butuh performa jaringan privat dedicated 10 Gbps yang konsisten tanpa membeli sirkuit fiber fisik terpisah untuk setiap Region. Apa yang harus di-deploy?'
    },
    options: [
      { en: 'A single AWS Site-to-Site VPN connection over the public internet.', id: 'Satu koneksi AWS Site-to-Site VPN lewat internet publik.' },
      { en: 'AWS Direct Connect (redundant connections for HA) paired with an AWS Direct Connect Gateway connected to Virtual Private Gateways or Transit Gateways in all three Regions.', id: 'AWS Direct Connect (koneksi redundan untuk HA) dipadukan dengan AWS Direct Connect Gateway yang terhubung ke Virtual Private Gateway atau Transit Gateway di ketiga Region.' },
      { en: 'Three separate Internet Gateways with Elastic IPs.', id: 'Tiga Internet Gateway terpisah dengan Elastic IP.' },
      { en: 'AWS Client VPN installed on studio servers.', id: 'AWS Client VPN yang dipasang di server studio.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Direct Connect provides dedicated, consistent 10 Gbps private fiber connectivity, and Direct Connect Gateway is a global resource that lets a single Direct Connect link reach VPCs across multiple AWS Regions privately.',
      id: 'AWS Direct Connect menyediakan jalur fiber privat dedicated 10 Gbps yang konsisten, dan Direct Connect Gateway adalah resource global agar satu jalur Direct Connect bisa menjangkau VPC di banyak AWS Region secara privat.'
    },
    wrong: [
      { en: 'A single Site-to-Site VPN runs over the public internet (inconsistent bandwidth/latency) and maxes out at ~1.25 Gbps per tunnel.', id: 'Satu Site-to-Site VPN berjalan lewat internet publik (tidak konsisten) dan maksimal ~1,25 Gbps per tunnel.' },
      { en: '', id: '' },
      { en: 'Internet Gateways route over the public internet with no dedicated private 10 Gbps guarantee.', id: 'Internet Gateway lewat internet publik tanpa jaminan jalur privat dedicated 10 Gbps.' },
      { en: 'Client VPN is designed for individual remote employees, not 10 Gbps studio data-center transfers.', id: 'Client VPN dirancang untuk karyawan remote individu, bukan transfer 10 Gbps antar data center.' }
    ],
    keywords: [
      ['consistent, dedicated 10 Gbps private network performance', 'jalur fiber privat konsisten 10 Gbps', 'AWS Direct Connect'],
      ['VPCs in three different AWS Regions', 'satu DX ke banyak Region', 'Tambahkan AWS Direct Connect Gateway']
    ],
    tip: {
      en: 'Consistent dedicated private hybrid link to VPCs in multiple Regions → AWS Direct Connect + Direct Connect Gateway.',
      id: 'Koneksi hybrid privat dedicated konsisten ke banyak Region → AWS Direct Connect + Direct Connect Gateway.'
    }
  },
  {
    id: 'saa-d3-28',
    domain: 3,
    task: '3.5',
    q: {
      en: 'A ride-hailing platform ingests 50,000 GPS location events per second from driver phones. Three separate custom real-time applications must independently read the exact same stream with sub-second latency, preserve event order per driver ID, and be able to replay the last 48 hours of events if a consumer bug occurs. Which streaming service meets these requirements?',
      id: 'Sebuah platform transportasi online menelan 50.000 event lokasi GPS per detik dari ponsel pengemudi. Tiga aplikasi real-time kustom terpisah harus membaca aliran data yang sama secara independen dengan latensi sub-detik, menjaga urutan event per ID pengemudi, serta bisa memutar ulang (replay) data 48 jam terakhir bila terjadi bug di konsumer. Layanan streaming mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Amazon Data Firehose', id: 'Amazon Data Firehose' },
      { en: 'Amazon SQS Standard', id: 'Amazon SQS Standard' },
      { en: 'Amazon Kinesis Data Streams (with DriverId as the partition key and 48+ hour retention)', id: 'Amazon Kinesis Data Streams (dengan DriverId sebagai partition key dan retensi 48+ jam)' },
      { en: 'AWS DataSync', id: 'AWS DataSync' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Kinesis Data Streams delivers true sub-second real-time streaming, orders records per partition key, supports multiple independent custom consumers (including Enhanced Fan-Out), and retains records for 1–365 days for replay.',
      id: 'Amazon Kinesis Data Streams menyediakan streaming real-time sub-detik, menjaga urutan per partition key, mendukung banyak konsumer independen (termasuk Enhanced Fan-Out), dan menyimpan data 1–365 hari untuk replay.'
    },
    wrong: [
      { en: 'Amazon Data Firehose is near real-time (buffered delivery to destinations like S3/Redshift/OpenSearch) and does not provide data retention/replay or multiple custom streaming consumers.', id: 'Amazon Data Firehose bersifat near real-time ke tujuan seperti S3/Redshift/OpenSearch dan tidak punya retensi replay atau banyak konsumer kustom.' },
      { en: 'SQS Standard deletes messages once consumed (no replay), does not guarantee ordering, and does not let three consumers independently read the same queue.', id: 'SQS Standard menghapus pesan setelah diproses (tidak bisa replay), tidak menjaga urutan, dan tidak bisa dibaca 3 konsumer sekaligus.' },
      { en: '', id: '' },
      { en: 'DataSync transfers files between storage systems, not real-time GPS event streams.', id: 'DataSync untuk transfer file antar storage, bukan streaming GPS real-time.' }
    ],
    keywords: [
      ['Three separate custom real-time applications must independently read the exact same stream with sub-second latency', 'real-time sub-detik + banyak konsumer kustom', 'Amazon Kinesis Data Streams'],
      ['replay the last 48 hours of events', 'retensi & replay stream (1–365 hari)', 'Kinesis Data Streams (bukan Data Firehose)']
    ],
    tip: {
      en: 'Sub-second real-time + multiple custom consumers + ordering + replay → Kinesis Data Streams (not Data Firehose).',
      id: 'Real-time sub-detik + banyak konsumer kustom + urutan + replay → Kinesis Data Streams (bukan Data Firehose).'
    }
  },
  {
    id: 'saa-d3-29',
    domain: 3,
    task: '3.5',
    q: {
      en: 'An ad-tech company receives continuous JSON clickstream events and wants to deliver them into an Amazon S3 data lake within 60 seconds, automatically converting the incoming JSON records into compressed Apache Parquet format with zero shard management or custom consumer servers. Which AWS service achieves this with the LEAST operational overhead?',
      id: 'Sebuah perusahaan ad-tech menerima event clickstream JSON berkelanjutan dan ingin mengirimnya ke data lake Amazon S3 dalam 60 detik, sekaligus otomatis mengonversi JSON masuk menjadi format Apache Parquet terkompresi tanpa mengelola shard atau server konsumer kustom. Layanan AWS mana yang mencapainya dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Amazon Kinesis Data Streams with self-managed EC2 consumers running custom Parquet scripts.', id: 'Amazon Kinesis Data Streams dengan konsumer EC2 mandiri yang menjalankan skrip Parquet kustom.' },
      { en: 'Amazon MSK (Managed Streaming for Apache Kafka) provisioned cluster.', id: 'Cluster Amazon MSK (Managed Streaming for Apache Kafka) provisioned.' },
      { en: 'Amazon SQS polled by an EC2 Auto Scaling group.', id: 'Amazon SQS yang di-poll oleh EC2 Auto Scaling group.' },
      { en: 'Amazon Data Firehose configured to deliver to Amazon S3 with built-in record format conversion to Apache Parquet (using an AWS Glue table schema).', id: 'Amazon Data Firehose yang dikonfigurasi mengirim ke Amazon S3 dengan konversi format bawaan ke Apache Parquet (memakai skema tabel AWS Glue).' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Data Firehose (formerly Kinesis Data Firehose) is completely serverless with zero shard management, delivers streaming data near real-time directly to S3, and natively converts JSON to Apache Parquet or ORC before writing to S3.',
      id: 'Amazon Data Firehose (dulu Kinesis Data Firehose) sepenuhnya serverless tanpa urus shard, mengirim data streaming near real-time langsung ke S3, dan punya fitur bawaan mengubah JSON ke Apache Parquet/ORC otomatis.'
    },
    wrong: [
      { en: 'Managing EC2 consumers and shards on Kinesis Data Streams adds heavy operational overhead when near real-time S3 delivery is all that is needed.', id: 'Mengelola konsumer EC2 dan shard pada Kinesis Data Streams jauh lebih repot untuk sekadar kirim near real-time ke S3.' },
      { en: 'MSK provisioned clusters require managing Kafka brokers and consumers, violating the least-overhead requirement.', id: 'Cluster MSK provisioned mengharuskan pengelolaan broker Kafka dan konsumer.' },
      { en: 'SQS + EC2 requires custom buffering, batching, and Parquet conversion code.', id: 'SQS + EC2 butuh kode buffering, batching, dan konversi Parquet buatan sendiri.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['deliver them into an Amazon S3 data lake within 60 seconds', 'pengiriman near real-time serverless ke S3', 'Pilih Amazon Data Firehose'],
      ['automatically converting the incoming JSON records into compressed Apache Parquet format with zero shard management', 'konversi otomatis ke Parquet tanpa kelola shard', 'Amazon Data Firehose']
    ],
    tip: {
      en: 'Serverless near real-time stream delivery to S3/Redshift/OpenSearch + auto Parquet → Amazon Data Firehose.',
      id: 'Kirim stream near real-time serverless ke S3/Redshift/OpenSearch + auto Parquet → Amazon Data Firehose.'
    }
  },
  {
    id: 'saa-d3-30',
    domain: 3,
    task: '3.5',
    q: {
      en: 'Data analysts run ad-hoc SQL queries using Amazon Athena over 20 TB of raw, uncompressed daily CSV files stored in Amazon S3. Queries currently take several minutes and scan the entire dataset even when filtering on a single month and three columns. Which transformation architecture will make Athena queries dramatically faster and cheaper with the LEAST operational overhead?',
      id: 'Analis data menjalankan query SQL ad-hoc memakai Amazon Athena pada 20 TB file CSV harian mentah tak terkompresi di Amazon S3. Query saat ini memakan beberapa menit dan memindai seluruh dataset walau hanya memfilter satu bulan dan tiga kolom. Arsitektur transformasi mana yang membuat query Athena jauh lebih cepat dan murah dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Use AWS Glue serverless ETL jobs and Glue Crawlers to convert the CSV files into compressed columnar Apache Parquet format partitioned by year/month in S3.', id: 'Gunakan job ETL serverless AWS Glue dan Glue Crawlers untuk mengonversi file CSV menjadi format kolumnar Apache Parquet terkompresi yang dipartisi berdasarkan tahun/bulan di S3.' },
      { en: 'Load all 20 TB of CSV files into Amazon DynamoDB and query them with Athena.', id: 'Muat seluruh 20 TB file CSV ke Amazon DynamoDB lalu query dengan Athena.' },
      { en: 'Enable S3 Transfer Acceleration on the bucket hosting the raw CSV files.', id: 'Aktifkan S3 Transfer Acceleration pada bucket yang menyimpan file CSV mentah.' },
      { en: 'Use AWS Data Pipeline to copy the uncompressed CSV files into a second S3 bucket.', id: 'Gunakan AWS Data Pipeline untuk menyalin file CSV tak terkompresi ke bucket S3 kedua.' }
    ],
    answer: 0,
    why: {
      en: 'Converting row-based CSV into compressed columnar Apache Parquet (using serverless AWS Glue) and partitioning by date lets Amazon Athena skip unneeded partitions and read only the 3 queried columns—slashing scan time and per-TB query cost by 90%+.',
      id: 'Mengubah CSV berbasis baris menjadi format kolumnar Apache Parquet terkompresi (lewat AWS Glue serverless) dan mempartisi berdasarkan tanggal membuat Athena melewati partisi tak relevan dan hanya membaca 3 kolom yang diminta—memangkas waktu dan biaya scan hingga >90%.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DynamoDB is an OLTP key-value store, not a cost-effective 20 TB analytical SQL scan engine.', id: 'DynamoDB adalah key-value store OLTP, bukan mesin query analitik SQL hemat untuk 20 TB.' },
      { en: 'S3 Transfer Acceleration speeds up internet uploads/downloads from remote clients, not internal Athena scans.', id: 'S3 Transfer Acceleration hanya mempercepat upload/download klien jarak jauh, bukan pemindaian internal Athena.' },
      { en: 'AWS Data Pipeline is in maintenance mode (closed to new customers since July 2024), and copying uncompressed CSV does not solve Athena scan performance.', id: 'AWS Data Pipeline sudah dalam maintenance mode (ditutup sejak Juli 2024) dan menyalin CSV mentah tidak mempercepat Athena.' }
    ],
    keywords: [
      ['Amazon Athena over 20 TB of raw, uncompressed daily CSV files', 'optimasi query Athena di S3', 'Konversi ke Parquet + partisi + kompresi'],
      ['filtering on a single month and three columns', 'format kolumnar + partisi tanggal', 'AWS Glue ETL (.csv → .parquet)']
    ],
    tip: {
      en: 'Speed up & cut cost of Amazon Athena queries → AWS Glue ETL: CSV/JSON → compressed Apache Parquet + partitions.',
      id: 'Percepat & hemat biaya query Amazon Athena → AWS Glue ETL: CSV/JSON → Apache Parquet terkompresi + partisi.'
    }
  },
  {
    id: 'saa-d3-31',
    domain: 3,
    task: '3.5',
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
      ['central Amazon S3 data lake', 'tata kelola keamanan data lake S3', 'Pilih AWS Lake Formation'],
      ['fine-grained table, column, and row-level access control', 'izin level tabel, kolom, dan baris', 'AWS Lake Formation']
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
    q: {
      en: 'Executive leadership wants interactive business intelligence dashboards visualizing petabyte-scale analytical tables stored in Amazon Redshift and Amazon S3, with sub-second dashboard filtering for 5,000 concurrent viewers and zero BI server management. Which AWS analytics and visualization service should the architect recommend?',
      id: 'Jajaran eksekutif menginginkan dasbor business intelligence (BI) interaktif yang memvisualisasikan tabel analitik skala petabyte di Amazon Redshift dan Amazon S3, dengan filter dasbor sub-detik untuk 5.000 penonton serentak dan tanpa mengelola server BI. Layanan analitik dan visualisasi AWS mana yang harus direkomendasikan?'
    },
    options: [
      { en: 'Amazon CloudWatch Dashboards', id: 'Amazon CloudWatch Dashboards' },
      { en: 'Self-hosted open-source BI software on a single EC2 instance', id: 'Software BI open-source yang di-host sendiri di satu instance EC2' },
      { en: 'Amazon Quick (QuickSight) with its in-memory SPICE engine.', id: 'Amazon Quick (QuickSight) dengan mesin in-memory SPICE.' },
      { en: 'Amazon Managed Service for Prometheus (AMP)', id: 'Amazon Managed Service for Prometheus (AMP)' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Quick (QuickSight) is AWS serverless BI service that connects directly to Redshift, Athena, S3, and RDS, scaling automatically to thousands of users while its SPICE in-memory calculation engine delivers sub-second interactive dashboard filtering.',
      id: 'Amazon Quick (QuickSight) adalah layanan BI serverless AWS yang terhubung langsung ke Redshift, Athena, S3, dan RDS, otomatis melakukan scaling untuk ribuan pengguna sembari mesin in-memory SPICE memberi filter dasbor sub-detik.'
    },
    wrong: [
      { en: 'CloudWatch Dashboards visualize operational AWS infrastructure metrics, not petabyte Redshift business intelligence datasets.', id: 'CloudWatch Dashboards untuk metrik operasional infrastruktur AWS, bukan BI analitik bisnis skala petabyte.' },
      { en: 'A single self-hosted EC2 BI server fails the zero-server-management and 5,000-concurrent-viewer requirements.', id: 'Satu server BI di EC2 gagal memenuhi syarat tanpa kelola server dan tidak kuat menampung 5.000 pengguna serentak.' },
      { en: '', id: '' },
      { en: 'AMP stores container/Kubernetes Prometheus time-series metrics, not executive BI dashboards.', id: 'AMP menyimpan metrik Prometheus container, bukan dasbor BI eksekutif.' }
    ],
    keywords: [
      ['interactive business intelligence dashboards', 'visualisasi BI serverless', 'Pilih Amazon Quick (QuickSight)'],
      ['sub-second dashboard filtering for 5,000 concurrent viewers', 'performa cepat ribuan pengguna', 'Mesin in-memory SPICE di Amazon Quick (QuickSight)']
    ],
    tip: {
      en: 'Serverless BI dashboards at scale with in-memory acceleration → Amazon Quick (QuickSight) + SPICE.',
      id: 'Dasbor BI serverless skala besar dengan akselerasi in-memory → Amazon Quick (QuickSight) + SPICE.'
    }
  },
  {
    id: 'saa-d3-33',
    domain: 3,
    task: '3.5',
    q: {
      en: 'A genomics research center needs to migrate 80 TB of existing files from an on-premises NFS server to Amazon EFS over an existing 10 Gbps AWS Direct Connect link, and then keep new daily datasets synchronized automatically with built-in integrity verification and bandwidth throttling. Which AWS transfer service is BEST suited?',
      id: 'Sebuah pusat riset genomik perlu memigrasikan 80 TB file dari server NFS on-premises ke Amazon EFS melalui koneksi AWS Direct Connect 10 Gbps yang sudah ada, lalu menjaga sinkronisasi otomatis dataset harian baru lengkap dengan verifikasi integritas bawaan dan pembatasan bandwidth. Layanan transfer AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Snowball Edge physical appliances', id: 'Perangkat fisik AWS Snowball Edge' },
      { en: 'Manual aws s3 sync scripts running over SSH', id: 'Skrip manual aws s3 sync yang dijalankan lewat SSH' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' },
      { en: 'AWS DataSync with an on-premises agent scheduled for incremental syncs.', id: 'AWS DataSync dengan agen on-premises yang dijadwalkan untuk sinkronisasi inkremental.' }
    ],
    answer: 3,
    why: {
      en: 'AWS DataSync uses a purpose-built accelerated online protocol over Direct Connect/VPN to transfer tens of terabytes rapidly between NFS/SMB/HDFS and EFS/S3/FSx, with automated scheduling, end-to-end integrity checks, and bandwidth throttling.',
      id: 'AWS DataSync memakai protokol transfer online khusus berkecepatan tinggi di atas Direct Connect/VPN untuk memindahkan puluhan TB secara cepat antara NFS/SMB/HDFS dan EFS/S3/FSx, lengkap dengan penjadwalan otomatis, cek integritas, dan bandwidth throttling.'
    },
    wrong: [
      { en: 'A 10 Gbps Direct Connect link already exists for online transfer and daily sync, and most Snow Family devices are no longer offered to new customers.', id: 'Jalur Direct Connect 10 Gbps sudah tersedia untuk transfer online dan sinkronisasi harian, serta sebagian besar perangkat Snow Family tidak lagi ditawarkan ke pelanggan baru.' },
      { en: 'Manual aws s3 sync targets S3 (not EFS directly) and lacks DataSync built-in acceleration, scheduling, and POSIX metadata preservation.', id: 'aws s3 sync ditujukan ke S3 (bukan EFS langsung) serta tidak punya akselerasi, jadwal, dan preservasi metadata POSIX bawaan DataSync.' },
      { en: 'Transfer Family provides SFTP/FTPS/FTP endpoints for external partner file drops, not high-speed 80 TB NFS-to-EFS bulk synchronization.', id: 'Transfer Family menyediakan endpoint SFTP/FTPS untuk mitra eksternal, bukan sinkronisasi massal NFS ke EFS 80 TB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['80 TB of existing files from an on-premises NFS server to Amazon EFS over an existing 10 Gbps AWS Direct Connect link', 'migrasi massal online NFS ke EFS lewat DX', 'Pilih AWS DataSync'],
      ['synchronized automatically with built-in integrity verification and bandwidth throttling', 'sinkronisasi terjadwal + cek integritas', 'Fitur inti AWS DataSync']
    ],
    tip: {
      en: 'Fast automated online bulk transfer/sync between on-prem NFS/SMB and S3/EFS/FSx → AWS DataSync.',
      id: 'Transfer/sinkronisasi massal online cepat on-prem NFS/SMB ke S3/EFS/FSx → AWS DataSync.'
    }
  },

  // ===================== DOMAIN 4: Design Cost-Optimized Architectures (28 questions) =====================
  {
    id: 'saa-d4-01',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A media platform stores 150 TB of user-uploaded documents in Amazon S3. Some documents become viral overnight and are accessed millions of times, while others go untouched for months and then suddenly become active again. The company wants the MOST cost-effective S3 storage class with zero retrieval fees and no operational effort to predict access patterns. Which storage class should they choose?',
      id: 'Sebuah platform media menyimpan 150 TB dokumen unggahan pengguna di Amazon S3. Sebagian dokumen mendadak viral dan diakses jutaan kali, sementara lainnya tidak disentuh berbulan-bulan lalu tiba-tiba aktif lagi. Perusahaan menginginkan kelas penyimpanan S3 yang PALING hemat biaya tanpa biaya retrieval dan tanpa repot memprediksi pola akses. Kelas penyimpanan mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Standard-IA', id: 'Amazon S3 Standard-IA' },
      { en: 'Amazon S3 Glacier Flexible Retrieval', id: 'Amazon S3 Glacier Flexible Retrieval' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' }
    ],
    answer: 0,
    why: {
      en: 'S3 Intelligent-Tiering automatically monitors object access patterns and moves objects seamlessly between Frequent, Infrequent, and Archive Instant Access tiers for a small monthly monitoring fee, with ZERO retrieval charges—ideal for unknown or changing access patterns.',
      id: 'S3 Intelligent-Tiering memantau pola akses secara otomatis dan memindahkan objek antar tier Frequent, Infrequent, hingga Archive Instant Access dengan biaya monitoring bulanan kecil dan NOL biaya retrieval—paling ideal untuk pola akses tak terduga.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Standard-IA charges per-GB retrieval fees and has a 30-day minimum storage duration, which becomes expensive when documents suddenly go viral.', id: 'S3 Standard-IA mengenakan biaya retrieval per GB dan durasi minimum 30 hari, sehingga mahal saat dokumen mendadak sering diakses.' },
      { en: 'Glacier Flexible Retrieval has minutes-to-hours restore delays and retrieval charges, unsuitable for sudden viral access.', id: 'Glacier Flexible Retrieval punya jeda restore menit–jam dan biaya retrieval, tidak cocok untuk dokumen yang mendadak aktif.' },
      { en: 'Keeping all 150 TB in S3 Standard wastes money on cold objects that sit untouched for months.', id: 'Menyimpan seluruh 150 TB di S3 Standard memboroskan biaya untuk objek yang menganggur berbulan-bulan.' }
    ],
    keywords: [
      ['no operational effort to predict access patterns', 'pola akses tidak diketahui / berubah-ubah', 'Pilih Amazon S3 Intelligent-Tiering'],
      ['zero retrieval fees', 'tanpa biaya retrieval', 'S3 Intelligent-Tiering']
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
    q: {
      en: 'A photo-sharing application stores original high-resolution master photos in Amazon S3 Standard and generates secondary preview thumbnails that are rarely accessed after 30 days. If a thumbnail is ever lost due to an Availability Zone outage, it can be easily regenerated from the original master photo. Which S3 storage class is the MOST cost-effective for these thumbnails?',
      id: 'Sebuah aplikasi berbagi foto menyimpan foto master resolusi tinggi asli di Amazon S3 Standard dan membuat thumbnail pratinjau sekunder yang jarang diakses setelah 30 hari. Jika thumbnail hilang akibat gangguan satu Availability Zone, thumbnail dapat dengan mudah dibuat ulang dari foto master aslinya. Kelas penyimpanan S3 mana yang PALING hemat biaya untuk thumbnail ini?'
    },
    options: [
      { en: 'Amazon S3 Standard-IA', id: 'Amazon S3 Standard-IA' },
      { en: 'Amazon S3 One Zone-IA', id: 'Amazon S3 One Zone-IA' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' },
      { en: 'Amazon S3 Glacier Deep Archive', id: 'Amazon S3 Glacier Deep Archive' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 One Zone-IA stores infrequently accessed data in a single Availability Zone at ~20% lower cost than S3 Standard-IA while still providing millisecond access—purpose-built for easily recreatable secondary data like thumbnails.',
      id: 'Amazon S3 One Zone-IA menyimpan data jarang diakses di satu Availability Zone dengan harga ~20% lebih murah dari S3 Standard-IA sambil tetap memberi akses milidetik—dirancang khusus untuk data sekunder yang mudah dibuat ulang seperti thumbnail.'
    },
    wrong: [
      { en: 'S3 Standard-IA replicates across at least 3 AZs and costs ~20% more than One Zone-IA, which is unnecessary for easily recreatable thumbnails.', id: 'S3 Standard-IA mereplikasi di minimal 3 AZ dan ~20% lebih mahal, padahal thumbnail mudah dibuat ulang.' },
      { en: '', id: '' },
      { en: 'S3 Standard is the most expensive general storage class and unnecessary for rarely accessed thumbnails.', id: 'S3 Standard jauh lebih mahal dan tidak diperlukan untuk thumbnail yang jarang diakses.' },
      { en: 'Glacier Deep Archive takes 12–48 hours to restore and cannot serve live web preview thumbnails.', id: 'Glacier Deep Archive butuh 12–48 jam untuk restore, tidak bisa menyajikan thumbnail web.' }
    ],
    keywords: [
      ['rarely accessed after 30 days', 'jarang diakses (IA)', 'Cocok dengan kelas Infrequent Access'],
      ['easily regenerated from the original master photo', 'data bisa dibuat ulang', 'Pilih S3 One Zone-IA (20% lebih murah dari Standard-IA)']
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
      ['accessed only once per quarter', 'arsip diakses 1x per kuartal (≥90 hari)', 'Glacier Instant Retrieval'],
      ['MUST load immediately in milliseconds', 'wajib retrieval milidetik instan', 'Amazon S3 Glacier Instant Retrieval']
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
    q: {
      en: 'A financial services firm must retain regulatory audit logs in Amazon S3 for 7 years. Logs are actively queried for the first 30 days and are almost never accessed afterward; if an auditor ever requests old logs, a 24-hour retrieval window is acceptable. Meanwhile, failed large uploads have left orphaned multipart fragments accumulating charges. Which S3 Lifecycle configuration is MOST cost-effective?',
      id: 'Sebuah perusahaan jasa keuangan wajib menyimpan log audit regulasi di Amazon S3 selama 7 tahun. Log aktif di-query selama 30 hari pertama dan hampir tidak pernah diakses sesudahnya; bila auditor meminta log lama, waktu ambil 24 jam dapat diterima. Sementara itu, upload besar yang gagal meninggalkan fragmen multipart yatim yang terus menagih biaya. Konfigurasi S3 Lifecycle mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'Keep all logs in S3 Standard-IA for 7 years and manually delete multipart fragments each quarter.', id: 'Simpan seluruh log di S3 Standard-IA selama 7 tahun lalu hapus fragmen multipart secara manual tiap kuartal.' },
      { en: 'Transition logs to S3 One Zone-IA after 30 days and disable multipart uploads.', id: 'Pindahkan log ke S3 One Zone-IA setelah 30 hari dan matikan multipart upload.' },
      { en: 'Replicate all logs to a second Region in S3 Standard and delete them after 30 days in the primary Region.', id: 'Replikasikan semua log ke Region kedua di S3 Standard lalu hapus setelah 30 hari di Region utama.' },
      { en: 'Configure an S3 Lifecycle rule to transition logs to S3 Glacier Deep Archive after 30 days, expire them after 7 years, and add an AbortIncompleteMultipartUpload rule (for example, after 7 days).', id: 'Konfigurasikan S3 Lifecycle rule untuk memindahkan log ke S3 Glacier Deep Archive setelah 30 hari, kedaluwarsakan setelah 7 tahun, dan tambahkan aturan AbortIncompleteMultipartUpload (misalnya setelah 7 hari).' }
    ],
    answer: 3,
    why: {
      en: 'S3 Glacier Deep Archive is the lowest-cost storage class in AWS (ideal for 7-year compliance archives where 12–48 hour retrieval is acceptable), and AbortIncompleteMultipartUpload automatically cleans up orphaned upload parts that otherwise incur ongoing storage fees.',
      id: 'S3 Glacier Deep Archive adalah kelas penyimpanan termurah di AWS (ideal untuk arsip 7 tahun dengan jendela ambil 12–48 jam), dan aturan AbortIncompleteMultipartUpload otomatis membersihkan pecahan upload gagal agar tidak terus menagih biaya.'
    },
    wrong: [
      { en: 'S3 Standard-IA is many times more expensive than Glacier Deep Archive over 7 years, and manual cleanup adds operational overhead.', id: 'S3 Standard-IA jauh lebih mahal daripada Glacier Deep Archive selama 7 tahun, dan pembersihan manual merepotkan.' },
      { en: 'One Zone-IA risks losing mandatory compliance audit logs if an AZ fails and costs far more than Deep Archive.', id: 'One Zone-IA berisiko kehilangan log audit kepatuhan bila satu AZ gagal dan jauh lebih mahal dari Deep Archive.' },
      { en: 'Keeping 7-year archives in S3 Standard in another Region is expensive and fails cost optimization.', id: 'Menyimpan arsip 7 tahun di S3 Standard di Region lain sangat mahal dan tidak efisien.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['retain regulatory audit logs in Amazon S3 for 7 years', 'arsip 7 tahun', 'S3 Glacier Deep Archive (termurah)'],
      ['24-hour retrieval window is acceptable', 'retrieval 12–48 jam OK', 'Glacier Deep Archive + AbortIncompleteMultipartUpload']
    ],
    tip: {
      en: 'Lowest-cost 7–10 yr archive (12–48h restore OK) → S3 Glacier Deep Archive + Lifecycle AbortIncompleteMultipartUpload.',
      id: 'Arsip 7–10 thn termurah (restore 12–48 jam OK) → S3 Glacier Deep Archive + Lifecycle AbortIncompleteMultipartUpload.'
    }
  },
  {
    id: 'saa-d4-05',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A climate institute shares a 200 TB open satellite imagery dataset stored in Amazon S3 with external researchers worldwide who have their own AWS accounts. Data transfer outbound costs from researchers downloading terabytes of imagery have exceeded the institute budget. How can the institute keep hosting the dataset while shifting download request and data transfer costs to the researchers?',
      id: 'Sebuah lembaga iklim membagikan dataset citra satelit terbuka 200 TB di Amazon S3 kepada peneliti eksternal di seluruh dunia yang punya akun AWS sendiri. Biaya data transfer keluar dari peneliti yang mengunduh terabyte citra melebihi anggaran lembaga. Bagaimana cara tetap menghosting dataset sambil mengalihkan biaya request unduhan dan data transfer ke para peneliti?'
    },
    options: [
      { en: 'Enable Amazon S3 Requester Pays on the bucket so authenticated AWS requesters pay for their own requests and data transfer while the institute pays only for storage.', id: 'Aktifkan Amazon S3 Requester Pays pada bucket agar peminta yang terautentikasi AWS membayar biaya request dan data transfer mereka sendiri sementara lembaga hanya membayar biaya penyimpanan.' },
      { en: 'Move the dataset to Amazon EFS and share the mount target publicly.', id: 'Pindahkan dataset ke Amazon EFS lalu bagikan mount target secara publik.' },
      { en: 'Enable S3 Transfer Acceleration on the bucket so downloads become free.', id: 'Aktifkan S3 Transfer Acceleration pada bucket agar unduhan menjadi gratis.' },
      { en: 'Enable S3 Versioning on the bucket.', id: 'Aktifkan S3 Versioning pada bucket.' }
    ],
    answer: 0,
    why: {
      en: 'S3 Requester Pays shifts request and data-transfer charges from the bucket owner to the authenticated AWS requester making the download, leaving the bucket owner paying only for object storage.',
      id: 'S3 Requester Pays mengalihkan biaya request dan data transfer dari pemilik bucket ke peminta AWS terautentikasi yang mengunduh data, sehingga pemilik bucket hanya membayar biaya penyimpanan objek.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EFS is VPC-private NFS storage, much more expensive per GB than S3, and cannot shift egress costs to external AWS accounts.', id: 'EFS adalah NFS privat VPC, jauh lebih mahal per GB dari S3, dan tidak mengalihkan biaya egress ke akun luar.' },
      { en: 'S3 Transfer Acceleration adds an extra fee per GB rather than making downloads free or shifting cost.', id: 'S3 Transfer Acceleration justru menambah biaya per GB, bukan menggratiskan atau mengalihkan biaya.' },
      { en: 'S3 Versioning keeps older object versions and increases storage cost rather than shifting transfer costs.', id: 'S3 Versioning menyimpan versi lama objek dan justru menambah biaya storage.' }
    ],
    keywords: [
      ['external researchers worldwide who have their own AWS accounts', 'pengunduh punya akun AWS sendiri', 'Syarat S3 Requester Pays (harus terautentikasi)'],
      ['shifting download request and data transfer costs to the researchers', 'alihkan biaya unduh/transfer ke peminta', 'Aktifkan S3 Requester Pays']
    ],
    tip: {
      en: 'Make authenticated AWS downloaders pay S3 request & transfer costs → S3 Requester Pays.',
      id: 'Buat pengunduh AWS terautentikasi membayar biaya request & transfer S3 → S3 Requester Pays.'
    }
  },
  {
    id: 'saa-d4-06',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A company stores 60 TB of shared Linux project files on Amazon EFS Standard, and monitoring shows that 85% of files have not been touched in over 30 days. Additionally, dozens of EC2 instances still run older 2 TB gp2 EBS volumes provisioned only to get 6,000 IOPS. Which two storage optimizations deliver immediate cost savings with minimal operational effort?',
      id: 'Sebuah perusahaan menyimpan 60 TB file proyek Linux bersama di Amazon EFS Standard, dan pemantauan menunjukkan 85% file tidak disentuh lebih dari 30 hari. Selain itu, puluhan instance EC2 masih memakai volume EBS gp2 berukuran 2 TB hanya demi mendapatkan 6.000 IOPS. Dua optimasi storage mana yang langsung menghemat biaya dengan usaha operasional minimal?'
    },
    options: [
      { en: 'Copy all EFS files to EC2 Instance Store and upgrade gp2 volumes to io2 Block Express.', id: 'Salin semua file EFS ke EC2 Instance Store dan upgrade volume gp2 ke io2 Block Express.' },
      { en: 'Enable EFS Lifecycle Management to automatically transition files untouched for 30 days to EFS Infrequent Access (IA), and migrate gp2 volumes online to gp3 with right-sized storage and provisioned 6,000 IOPS.', id: 'Aktifkan EFS Lifecycle Management untuk otomatis memindahkan file tak disentuh 30 hari ke EFS Infrequent Access (IA), serta migrasikan volume gp2 secara online ke gp3 dengan ukuran storage pas dan provisioned 6.000 IOPS.' },
      { en: 'Migrate EFS to FSx for Lustre and replace gp2 boot volumes with sc1 HDD.', id: 'Migrasikan EFS ke FSx for Lustre dan ganti volume boot gp2 dengan sc1 HDD.' },
      { en: 'Disable EFS encryption and delete all EBS snapshots.', id: 'Matikan enkripsi EFS dan hapus semua snapshot EBS.' }
    ],
    answer: 1,
    why: {
      en: 'EFS Lifecycle Management seamlessly moves cold files to EFS IA (or Archive) for up to 90%+ lower storage cost while keeping the same mount path. Migrating gp2 to gp3 online decouples IOPS from volume size so you do not need to over-provision 2 TB just to get 6,000 IOPS.',
      id: 'EFS Lifecycle Management memindahkan file dingin otomatis ke EFS IA/Archive dengan penghematan hingga >90% tanpa ubah path mount. Migrasi online gp2 ke gp3 memisahkan IOPS dari ukuran disk sehingga tidak perlu over-provision 2 TB hanya demi 6.000 IOPS.'
    },
    wrong: [
      { en: 'Instance Store is ephemeral and loses data on stop/terminate, and io2 Block Express is far more expensive than gp3.', id: 'Instance Store bersifat sementara (hilang saat stop/terminate), dan io2 Block Express jauh lebih mahal dari gp3.' },
      { en: '', id: '' },
      { en: 'FSx for Lustre is high-cost HPC storage, and EBS sc1 HDD cannot be used as a boot volume.', id: 'FSx for Lustre mahal untuk arsip proyek biasa, dan EBS sc1 tidak dapat dipakai sebagai boot volume.' },
      { en: 'Disabling encryption does not save money and violates security; deleting all snapshots destroys recoverability.', id: 'Mematikan enkripsi tidak menghemat biaya dan melanggar keamanan; menghapus semua snapshot merusak pemulihan.' }
    ],
    keywords: [
      ['85% of files have not been touched in over 30 days', 'file EFS jarang disentuh', 'Aktifkan EFS Lifecycle Management ke IA'],
      ['gp2 EBS volumes provisioned only to get 6,000 IOPS', 'gp2 over-provisioned demi IOPS', 'Migrasi ke gp3 (IOPS terpisah dari kapasitas)']
    ],
    tip: {
      en: 'Cut EFS cost → EFS Lifecycle to IA/Archive; Cut gp2 cost → Migrate to gp3 (decoupled IOPS & throughput).',
      id: 'Hemat biaya EFS → EFS Lifecycle ke IA/Archive; Hemat biaya gp2 → Migrasi ke gp3 (IOPS & throughput independen).'
    }
  },
  {
    id: 'saa-d4-07',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A FinOps team manages 20 AWS accounts under AWS Organizations and needs the MOST granular, line-item hourly cost and usage data exported automatically to Amazon S3 for SQL analysis by cost-allocation tag using Amazon Athena, plus automated email alerts whenever any department forecast exceeds $5,000/month. Which two AWS cost management tools should they configure?',
      id: 'Sebuah tim FinOps mengelola 20 akun AWS di bawah AWS Organizations dan membutuhkan data biaya dan pemakaian per jam yang PALING rinci per item diekspor otomatis ke Amazon S3 untuk analisis SQL berdasarkan cost-allocation tag memakai Amazon Athena, plus alert email otomatis setiap kali prediksi departemen melewati $5.000/bulan. Dua alat manajemen biaya AWS mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'AWS Pricing Calculator and AWS Trusted Advisor.', id: 'AWS Pricing Calculator dan AWS Trusted Advisor.' },
      { en: 'Amazon CloudWatch Logs and AWS Config.', id: 'Amazon CloudWatch Logs dan AWS Config.' },
      { en: 'AWS Cost and Usage Report (CUR) delivered to S3 for Athena analysis, and AWS Budgets for forecasted $5,000 threshold alerts.', id: 'AWS Cost and Usage Report (CUR) yang dikirim ke S3 untuk analisis Athena, dan AWS Budgets untuk alert ambang prediksi $5.000.' },
      { en: 'AWS Cost Explorer only, because Cost Explorer exports raw Parquet files to S3 and sends forecast alerts without Budgets.', id: 'AWS Cost Explorer saja, karena Cost Explorer mengekspor file Parquet mentah ke S3 dan mengirim alert prediksi tanpa Budgets.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Cost and Usage Report (CUR) provides the most granular billing line-item dataset delivered automatically to S3 (Parquet/CSV) ready for Athena/Quick (QuickSight), while AWS Budgets tracks actual and forecasted spend against thresholds and triggers alerts or automated actions.',
      id: 'AWS Cost and Usage Report (CUR) menyediakan dataset tagihan paling rinci per item yang otomatis dikirim ke S3 siap di-query Athena/Quick (QuickSight), sementara AWS Budgets memantau biaya aktual maupun prediksi serta mengirim alert otomatis.'
    },
    wrong: [
      { en: 'Pricing Calculator estimates future architecture costs prior to deployment, not actual hourly line-item billing exports.', id: 'Pricing Calculator untuk estimasi sebelum deploy, bukan laporan tagihan aktual per jam.' },
      { en: 'CloudWatch Logs and AWS Config do not produce granular AWS billing line-item exports or monthly spend budget forecasts.', id: 'CloudWatch Logs dan AWS Config tidak menghasilkan ekspor tagihan rinci maupun alert anggaran bulanan.' },
      { en: '', id: '' },
      { en: 'Cost Explorer visualizes trends in the console/API, but CUR is the most granular S3 export and AWS Budgets handles threshold alerting.', id: 'Cost Explorer untuk visualisasi tren di konsol, sedangkan ekspor paling rinci ke S3 adalah CUR dan alert batas anggaran adalah AWS Budgets.' }
    ],
    keywords: [
      ['MOST granular, line-item hourly cost and usage data exported automatically to Amazon S3', 'data tagihan paling rinci ke S3', 'AWS Cost and Usage Report (CUR)'],
      ['automated email alerts whenever any department forecast exceeds $5,000/month', 'alert saat prediksi biaya lewat batas', 'AWS Budgets']
    ],
    tip: {
      en: 'Most granular S3 billing export → CUR; Spend/forecast threshold alerts → AWS Budgets; Visual trends → Cost Explorer.',
      id: 'Ekspor tagihan paling rinci ke S3 → CUR; Alert batas biaya/prediksi → AWS Budgets; Tren visual → Cost Explorer.'
    }
  },
  {
    id: 'saa-d4-08',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An animation studio renders thousands of independent 3D video frames overnight on Amazon EC2. Each rendering job checkpoints its progress every 60 seconds to Amazon S3 and can safely resume on another server if an instance is reclaimed with 2 minutes notice. Which EC2 purchasing option delivers the LOWEST compute cost?',
      id: 'Sebuah studio animasi merender ribuan frame video 3D independen di malam hari pada Amazon EC2. Setiap job rendering menyimpan checkpoint ke Amazon S3 tiap 60 detik dan aman dilanjutkan di server lain jika instance ditarik kembali dengan pemberitahuan 2 menit. Opsi pembelian EC2 mana yang memberikan biaya compute PALING rendah?'
    },
    options: [
      { en: 'On-Demand Instances', id: 'On-Demand Instances' },
      { en: 'EC2 Dedicated Hosts', id: 'EC2 Dedicated Hosts' },
      { en: '3-Year All Upfront Standard Reserved Instances', id: 'Standard Reserved Instances 3 Tahun All Upfront' },
      { en: 'Amazon EC2 Spot Instances (diversified across multiple instance types and AZs via an Auto Scaling group / Spot Fleet)', id: 'Amazon EC2 Spot Instances (didiversifikasi lintas beberapa tipe instance dan AZ lewat Auto Scaling group / Spot Fleet)' }
    ],
    answer: 3,
    why: {
      en: 'EC2 Spot Instances offer up to ~90% discount off On-Demand pricing for stateless, fault-tolerant, interruptible workloads like 3D rendering and batch jobs that checkpoint to S3 and tolerate a 2-minute interruption notice.',
      id: 'EC2 Spot Instances memberi diskon hingga ~90% dari harga On-Demand untuk workload stateless, fault-tolerant, dan tahan interupsi seperti rendering 3D/batch yang menyimpan checkpoint ke S3 dan siap dengan notifikasi 2 menit.'
    },
    wrong: [
      { en: 'On-Demand pays full undiscounted rates.', id: 'On-Demand membayar tarif penuh tanpa diskon.' },
      { en: 'Dedicated Hosts are expensive physical servers meant for BYOL licensing or compliance isolation.', id: 'Dedicated Hosts adalah server fisik mahal untuk lisensi BYOL atau isolasi kepatuhan.' },
      { en: '3-year RIs require paying 24/7 even when the studio only renders overnight and still cost far more per hour than Spot.', id: 'RI 3 tahun mewajibkan komitmen 24/7 walau studio hanya merender malam hari dan tetap lebih mahal dari Spot.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['checkpoints its progress every 60 seconds to Amazon S3 and can safely resume', 'stateless & tahan interupsi', 'Sangat cocok dengan EC2 Spot Instances'],
      ['LOWEST compute cost', 'diskon hingga ~90%', 'Amazon EC2 Spot Instances']
    ],
    tip: {
      en: 'Stateless, fault-tolerant, checkpointed batch/rendering/CI jobs at lowest cost → EC2 Spot Instances.',
      id: 'Job batch/rendering/CI stateless & tahan interupsi termurah → EC2 Spot Instances.'
    }
  },
  {
    id: 'saa-d4-09',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A SaaS company currently runs a steady 24/7 baseline of 60 m6i.xlarge EC2 instances in us-east-1, but plans to modernize those services onto AWS Fargate and AWS Lambda across multiple AWS Regions over the next 18 months. Which purchasing option provides significant savings while automatically following their shift from EC2 to Fargate and Lambda?',
      id: 'Sebuah perusahaan SaaS saat ini menjalankan baseline stabil 24/7 sebanyak 60 instance EC2 m6i.xlarge di us-east-1, tetapi berencana memodernisasi layanan tersebut ke AWS Fargate dan AWS Lambda di beberapa AWS Region selama 18 bulan ke depan. Opsi pembelian mana yang memberi penghematan besar sambil otomatis mengikuti peralihan dari EC2 ke Fargate dan Lambda?'
    },
    options: [
      { en: 'Compute Savings Plans (1-year or 3-year commitment)', id: 'Compute Savings Plans (komitmen 1 tahun atau 3 tahun)' },
      { en: 'EC2 Instance Savings Plans', id: 'EC2 Instance Savings Plans' },
      { en: 'Standard Reserved Instances for m6i.xlarge in us-east-1', id: 'Standard Reserved Instances untuk m6i.xlarge di us-east-1' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' }
    ],
    answer: 0,
    why: {
      en: 'Compute Savings Plans automatically apply discounts across EC2 (any instance family, size, OS, tenancy, and AWS Region), AWS Fargate, AND AWS Lambda—making them the ideal choice when modernizing architectures.',
      id: 'Compute Savings Plans otomatis menerapkan diskon ke EC2 (bebas famili, ukuran, OS, tenancy, dan Region), AWS Fargate, DAN AWS Lambda—pilihan ideal saat arsitektur akan berevolusi ke container/serverless.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EC2 Instance Savings Plans lock you into one EC2 instance family in one Region and do NOT apply to Fargate or Lambda.', id: 'EC2 Instance Savings Plans mengikat ke satu famili EC2 di satu Region dan TIDAK berlaku untuk Fargate atau Lambda.' },
      { en: 'Standard RIs lock you into m6i in us-east-1 and cannot apply to Fargate or Lambda.', id: 'Standard RI mengikat ke famili m6i di us-east-1 dan tidak berlaku untuk Fargate atau Lambda.' },
      { en: 'On-Demand Capacity Reservations guarantee AZ capacity at full On-Demand rates and provide zero discount.', id: 'On-Demand Capacity Reservations hanya menjamin kapasitas AZ dengan tarif On-Demand penuh tanpa diskon.' }
    ],
    keywords: [
      ['steady 24/7 baseline', 'komitmen 1/3 tahun', 'Savings Plans'],
      ['modernize those services onto AWS Fargate and AWS Lambda across multiple AWS Regions', 'fleksibel EC2 → Fargate & Lambda lintas Region', 'Pilih Compute Savings Plans']
    ],
    tip: {
      en: 'Compute discount covering EC2 + Fargate + Lambda across families & Regions → Compute Savings Plans.',
      id: 'Diskon compute lintas EC2 + Fargate + Lambda, bebas famili & Region → Compute Savings Plans.'
    }
  },
  {
    id: 'saa-d4-10',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An enterprise runs a stable, unchanging core ERP fleet of 40 r7i.2xlarge Linux EC2 instances 24/7 in us-east-1 and has confirmed it will remain on the r7i family in us-east-1 for the next 3 years. They want a higher discount than Compute Savings Plans while still allowing flexible resizing within the r7i family (for example, changing from r7i.2xlarge to r7i.4xlarge). Which option fits best?',
      id: 'Sebuah perusahaan menjalankan armada ERP inti stabil dan tak berubah sebanyak 40 instance EC2 Linux r7i.2xlarge 24/7 di us-east-1 dan memastikan akan tetap memakai famili r7i di us-east-1 selama 3 tahun ke depan. Mereka menginginkan diskon lebih besar daripada Compute Savings Plans sambil tetap bisa mengubah ukuran di dalam famili r7i (misalnya dari r7i.2xlarge ke r7i.4xlarge). Opsi mana yang paling pas?'
    },
    options: [
      { en: 'EC2 Spot Instances', id: 'EC2 Spot Instances' },
      { en: '3-Year EC2 Instance Savings Plans for the r7i family in us-east-1', id: 'EC2 Instance Savings Plans 3 Tahun untuk famili r7i di us-east-1' },
      { en: '1-Year Convertible Reserved Instances', id: 'Convertible Reserved Instances 1 Tahun' },
      { en: 'On-Demand Instances with AWS Budgets', id: 'On-Demand Instances dengan AWS Budgets' }
    ],
    answer: 1,
    why: {
      en: 'EC2 Instance Savings Plans offer the deepest Savings Plans discount (comparable to Standard RIs) in exchange for committing to a specific EC2 family (r7i) and Region (us-east-1), while automatically allowing size, OS, and tenancy flexibility within that family.',
      id: 'EC2 Instance Savings Plans memberi diskon Savings Plans terbesar (setara Standard RI) dengan komitmen pada satu famili EC2 (r7i) dan satu Region (us-east-1), sembari tetap fleksibel berganti ukuran, OS, dan tenancy dalam famili tersebut.'
    },
    wrong: [
      { en: 'Spot Instances can be interrupted with 2 minutes notice and are unsuitable for a 24/7 core ERP fleet.', id: 'Spot Instances bisa diinterupsi dengan pemberitahuan 2 menit dan tidak cocok untuk ERP inti 24/7.' },
      { en: '', id: '' },
      { en: '1-Year Convertible RIs provide a significantly smaller discount than a 3-year EC2 Instance Savings Plan.', id: 'Convertible RI 1 tahun memberi diskon jauh lebih kecil daripada EC2 Instance Savings Plan 3 tahun.' },
      { en: 'AWS Budgets sends alerts but does not provide EC2 pricing discounts.', id: 'AWS Budgets hanya mengirim peringatan dan tidak memberi diskon harga EC2.' }
    ],
    keywords: [
      ['remain on the r7i family in us-east-1 for the next 3 years', 'terikat 1 famili EC2 & 1 Region', 'EC2 Instance Savings Plans'],
      ['higher discount than Compute Savings Plans while still allowing flexible resizing within the r7i family', 'diskon lebih tinggi + fleksibel ukuran dalam famili', '3-Year EC2 Instance Savings Plans']
    ],
    tip: {
      en: 'Deeper discount locked to 1 EC2 family & 1 Region (flexible size/OS/tenancy) → EC2 Instance Savings Plans.',
      id: 'Diskon lebih besar terikat 1 famili EC2 & 1 Region (fleksibel ukuran/OS/tenancy) → EC2 Instance Savings Plans.'
    }
  },
  {
    id: 'saa-d4-11',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A corporation must run legacy enterprise database software on Amazon EC2 using its existing Bring Your Own License (BYOL) contract, which is strictly licensed per physical CPU socket and core and requires visibility into underlying host sockets/cores plus tracking license limits automatically. Which EC2 tenancy and governance service should be used?',
      id: 'Sebuah korporasi harus menjalankan software database enterprise legacy di Amazon EC2 memakai kontrak Bring Your Own License (BYOL) yang lisensinya dihitung ketat per socket dan core CPU fisik, serta butuh visibilitas ke socket/core host fisik dan pelacakan batas lisensi otomatis. Tenancy EC2 dan layanan tata kelola mana yang harus dipakai?'
    },
    options: [
      { en: 'Shared Tenancy EC2 instances with AWS Trusted Advisor.', id: 'EC2 Shared Tenancy dengan AWS Trusted Advisor.' },
      { en: 'EC2 Dedicated Instances with AWS Compute Optimizer.', id: 'EC2 Dedicated Instances dengan AWS Compute Optimizer.' },
      { en: 'Amazon EC2 Dedicated Hosts paired with AWS License Manager.', id: 'Amazon EC2 Dedicated Hosts dipadukan dengan AWS License Manager.' },
      { en: 'AWS Fargate Spot with AWS Budgets.', id: 'AWS Fargate Spot dengan AWS Budgets.' }
    ],
    answer: 2,
    why: {
      en: 'EC2 Dedicated Hosts give you an entire physical server with visibility and control over physical sockets and cores (required for BYOL per-socket/per-core software agreements), and AWS License Manager tracks and enforces those license rules automatically.',
      id: 'EC2 Dedicated Hosts memberikan satu server fisik utuh dengan visibilitas penuh ke jumlah socket dan core fisik (syarat kontrak BYOL per-socket/per-core), sementara AWS License Manager melacak dan menegakkan aturan lisensi secara otomatis.'
    },
    wrong: [
      { en: 'Shared tenancy runs on multi-tenant hardware and does not satisfy per-socket/per-core BYOL licensing.', id: 'Shared tenancy berbagi server fisik dengan pelanggan lain dan tidak memenuhi syarat lisensi BYOL per-socket/core.' },
      { en: 'Dedicated Instances isolate your VM on single-tenant hardware, but do NOT expose physical socket/core counts or bind instances to a specific physical host like Dedicated Hosts.', id: 'Dedicated Instances tidak memberikan visibilitas jumlah socket/core fisik atau kontrol penempatan host seperti Dedicated Hosts.' },
      { en: '', id: '' },
      { en: 'Fargate Spot is serverless container compute and cannot host per-socket BYOL VM software.', id: 'Fargate Spot adalah container serverless, bukan host fisik untuk lisensi VM BYOL.' }
    ],
    keywords: [
      ['Bring Your Own License (BYOL) contract, which is strictly licensed per physical CPU socket and core', 'BYOL per-socket / per-core fisik', 'Wajib EC2 Dedicated Hosts (bukan Dedicated Instances)'],
      ['tracking license limits automatically', 'lacak & tegakkan batas lisensi', 'AWS License Manager']
    ],
    tip: {
      en: 'BYOL per-socket / per-core physical visibility → EC2 Dedicated Hosts + AWS License Manager.',
      id: 'BYOL per-socket / per-core butuh visibilitas fisik → EC2 Dedicated Hosts + AWS License Manager.'
    }
  },
  {
    id: 'saa-d4-12',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A retail company expects a critical 10-day Black Friday event in a specific Availability Zone (us-east-1a) and wants to guarantee that 30 c7g.4xlarge EC2 instances will definitely be available in that AZ when the event starts, without committing to a 1-year or 3-year contract. Which EC2 capacity option should they reserve?',
      id: 'Sebuah perusahaan ritel menghadapi acara Black Friday kritis selama 10 hari di Availability Zone tertentu (us-east-1a) dan ingin menjamin 30 instance EC2 c7g.4xlarge pasti tersedia di AZ tersebut saat acara dimulai, tanpa terikat kontrak 1 tahun atau 3 tahun. Opsi kapasitas EC2 mana yang harus dipesan?'
    },
    options: [
      { en: 'Regional Standard Reserved Instances', id: 'Regional Standard Reserved Instances' },
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' },
      { en: 'EC2 Spot Fleet', id: 'EC2 Spot Fleet' },
      { en: 'On-Demand Capacity Reservations in us-east-1a (canceled immediately after the 10-day event)', id: 'On-Demand Capacity Reservations di us-east-1a (dibatalkan segera setelah acara 10 hari selesai)' }
    ],
    answer: 3,
    why: {
      en: 'On-Demand Capacity Reservations reserve guaranteed compute capacity in a specific Availability Zone for any duration (even 10 days) with no 1- or 3-year commitment—you pay On-Demand rates only while the reservation is active and cancel when done.',
      id: 'On-Demand Capacity Reservations menjamin ketersediaan kapasitas compute di Availability Zone tertentu untuk durasi bebas (bahkan 10 hari) tanpa komitmen 1/3 tahun—cukup bayar tarif On-Demand selama aktif lalu batalkan setelah selesai.'
    },
    wrong: [
      { en: 'Regional Reserved Instances do NOT provide a capacity reservation in a specific AZ and require a 1- or 3-year term.', id: 'Regional Reserved Instances TIDAK menjamin reservasi kapasitas di AZ tertentu dan butuh kontrak 1/3 tahun.' },
      { en: 'Savings Plans provide billing discounts only; they never reserve AZ capacity and require a 1- or 3-year term.', id: 'Savings Plans hanya memberi diskon tagihan, tidak pernah memesan kapasitas AZ, dan mewajibkan kontrak 1/3 tahun.' },
      { en: 'Spot instances offer zero capacity guarantee and can be reclaimed during peak events.', id: 'Spot instances tidak menjamin ketersediaan kapasitas dan justru rawan ditarik saat puncak permintaan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['guarantee that 30 c7g.4xlarge EC2 instances will definitely be available in that AZ', 'jaminan kapasitas di AZ spesifik', 'On-Demand Capacity Reservations'],
      ['10-day Black Friday event', 'durasi singkat tanpa kontrak 1/3 tahun', 'On-Demand Capacity Reservations']
    ],
    tip: {
      en: 'Short-term guaranteed AZ capacity with no 1/3-year commitment → On-Demand Capacity Reservations.',
      id: 'Jaminan kapasitas AZ jangka pendek tanpa komitmen 1/3 tahun → On-Demand Capacity Reservations.'
    }
  },
  {
    id: 'saa-d4-13',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A quantitative finance application runs on memory-optimized EC2 instances only during weekday market hours (8 hours/day). Starting the application from scratch takes 25 minutes to load massive financial models into RAM, which is unacceptable each morning. The company wants to stop paying EC2 compute charges overnight and on weekends while resuming in seconds with RAM state preserved. Which EC2 feature meets this requirement?',
      id: 'Sebuah aplikasi keuangan kuantitatif berjalan di instance EC2 memory-optimized hanya selama jam bursa hari kerja (8 jam/hari). Menyalakan aplikasi dari nol butuh 25 menit untuk memuat model keuangan besar ke RAM, yang tidak bisa diterima tiap pagi. Perusahaan ingin berhenti membayar biaya compute EC2 di malam hari dan akhir pekan sambil menyala kembali dalam hitungan detik dengan state RAM tetap utuh. Fitur EC2 mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'EC2 Hibernation (saving RAM state to the encrypted EBS root volume when hibernated).', id: 'EC2 Hibernation (menyimpan isi RAM ke root volume EBS terenkripsi saat hibernasi).' },
      { en: 'Standard EC2 Stop/Start scheduled with EventBridge.', id: 'Stop/Start EC2 standar terjadwal dengan EventBridge.' },
      { en: 'EC2 Spot Instances with a 1-hour block.', id: 'EC2 Spot Instances dengan blok 1 jam.' },
      { en: 'Auto Scaling Predictive Scaling.', id: 'Auto Scaling Predictive Scaling.' }
    ],
    answer: 0,
    why: {
      en: 'EC2 Hibernation persists the in-memory RAM state to an encrypted EBS root volume when paused; you stop paying for EC2 compute hours while hibernated (paying only for EBS storage), and upon resume the application continues right where it left off without the 25-minute reload.',
      id: 'EC2 Hibernation menyimpan isi memori RAM ke root volume EBS terenkripsi saat dijeda; biaya compute EC2 berhenti selama hibernasi (hanya bayar storage EBS), dan saat dinyalakan lagi aplikasi langsung lanjut tanpa menunggu 25 menit muat ulang.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A standard EC2 Stop wipes RAM, forcing the full 25-minute model reload every morning.', id: 'Stop EC2 standar menghapus seluruh isi RAM sehingga memaksa muat ulang 25 menit setiap pagi.' },
      { en: 'Spot Instances do not preserve RAM state overnight or guarantee morning availability.', id: 'Spot Instances tidak mempertahankan state RAM semalaman dan tidak menjamin ketersediaan pagi hari.' },
      { en: 'Predictive Scaling launches fresh instances from scratch, which still incur the 25-minute bootstrap delay unless pre-warmed.', id: 'Predictive Scaling meluncurkan instance baru dari awal yang tetap mengalami waktu muat model.' }
    ],
    keywords: [
      ['takes 25 minutes to load massive financial models into RAM', 'waktu preload RAM lama', 'Gunakan EC2 Hibernation'],
      ['stop paying EC2 compute charges overnight and on weekends while resuming in seconds with RAM state preserved', 'hemat biaya compute + RAM utuh saat bangun', 'EC2 Hibernation (root EBS wajib terenkripsi)']
    ],
    tip: {
      en: 'Stop paying EC2 compute off-hours + preserve RAM state for fast resume → EC2 Hibernation (requires encrypted EBS root).',
      id: 'Hentikan biaya compute di luar jam kerja + jaga isi RAM agar langsung siap → EC2 Hibernation (wajib root EBS terenkripsi).'
    }
  },
  {
    id: 'saa-d4-14',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A company hosts 15 separate internal web microservices on Amazon ECS, each currently fronted by its own dedicated Application Load Balancer—resulting in 15 separate hourly ALB charges. Meanwhile, EC2 hosts running other services are heavily over-provisioned on x86 instances. Which two changes will significantly cut compute and load balancing costs with minimal disruption?',
      id: 'Sebuah perusahaan menghosting 15 microservice web internal terpisah di Amazon ECS, masing-masing saat ini dipasangi Application Load Balancer sendiri—menghasilkan 15 tagihan ALB per jam terpisah. Sementara itu, host EC2 untuk layanan lain jauh over-provisioned di instance x86. Dua perubahan mana yang secara signifikan memangkas biaya compute dan load balancing dengan gangguan minimal?'
    },
    options: [
      { en: 'Replace all 15 ALBs with 15 Network Load Balancers and migrate EC2 instances to Dedicated Hosts.', id: 'Ganti seluruh 15 ALB dengan 15 Network Load Balancer dan migrasikan EC2 ke Dedicated Hosts.' },
      { en: 'Consolidate all 15 microservices behind a SINGLE Application Load Balancer using host-based or path-based listener routing rules, and use AWS Compute Optimizer recommendations (including right-sizing and AWS Graviton ARM instances where compatible).', id: 'Konsolidasikan seluruh 15 microservice di belakang SATU Application Load Balancer memakai aturan host-based atau path-based routing, serta ikuti rekomendasi AWS Compute Optimizer (termasuk rightsizing dan instance AWS Graviton ARM bila kompatibel).' },
      { en: 'Expose all 15 ECS tasks directly with public Elastic IPs and remove load balancing entirely.', id: 'Ekspos seluruh 15 task ECS langsung memakai Elastic IP publik dan hapus load balancing sepenuhnya.' },
      { en: 'Keep all 15 ALBs and enable AWS Shield Advanced on each ALB.', id: 'Pertahankan seluruh 15 ALB dan aktifkan AWS Shield Advanced pada setiap ALB.' }
    ],
    answer: 1,
    why: {
      en: 'One ALB can route to up to 100+ target groups using host-based or path-based rules, eliminating 14 unnecessary hourly ALB bills. AWS Compute Optimizer analyzes CloudWatch utilization to recommend right-sized instances and cost-effective AWS Graviton (ARM) migrations.',
      id: 'Satu ALB mampu merutekan ke puluhan target group lewat host-based atau path-based routing, langsung memangkas 14 tagihan ALB per jam. AWS Compute Optimizer menganalisis pemakaian nyata untuk merekomendasikan rightsizing serta migrasi ke AWS Graviton (ARM) yang lebih hemat.'
    },
    wrong: [
      { en: '15 NLBs still incur 15 hourly LB charges and Dedicated Hosts dramatically increase EC2 costs.', id: '15 NLB tetap memakan 15 biaya per jam dan Dedicated Hosts justru menaikkan biaya EC2 drastis.' },
      { en: '', id: '' },
      { en: 'Exposing ECS tasks directly via public IPs breaks high availability, TLS termination, and security.', id: 'Mengekspos task ECS langsung dengan IP publik merusak High Availability, TLS, dan keamanan.' },
      { en: 'Shield Advanced adds a large monthly fee and does nothing to reduce ALB or EC2 over-provisioning costs.', id: 'Shield Advanced menambah biaya bulanan besar dan tidak mengatasi pemborosan ALB maupun EC2.' }
    ],
    keywords: [
      ['15 separate hourly ALB charges', 'terlalu banyak ALB terpisah', 'Konsolidasi ke 1 ALB dengan host/path-based routing'],
      ['heavily over-provisioned on x86 instances', 'rightsizing EC2 & harga-performa lebih baik', 'AWS Compute Optimizer + AWS Graviton']
    ],
    tip: {
      en: 'Cut LB bills → Consolidate HTTP microservices behind 1 ALB (host/path rules); Rightsizing → Compute Optimizer + Graviton.',
      id: 'Pangkas biaya LB → Gabung microservice HTTP di 1 ALB (host/path rules); Rightsizing → Compute Optimizer + Graviton.'
    }
  },
  {
    id: 'saa-d4-15',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A development team runs 10 staging and QA PostgreSQL databases that are actively used for only 2–3 hours per day during automated test runs and sit completely idle for the remaining 21 hours. Currently, each runs on a provisioned Multi-AZ RDS instance 24/7. Which database option MOST cost-effectively supports this intermittent workload with minimal administrative work?',
      id: 'Sebuah tim development menjalankan 10 database PostgreSQL staging dan QA yang hanya aktif dipakai 2–3 jam per hari saat uji otomatis dan menganggur total selama 21 jam sisanya. Saat ini semuanya berjalan di instance RDS Multi-AZ provisioned 24/7. Opsi database mana yang PALING hemat biaya untuk beban sporadis ini dengan kerja administrasi minimal?'
    },
    options: [
      { en: 'Purchase 3-Year All Upfront RDS Reserved Instances for all 10 Multi-AZ databases.', id: 'Beli RDS Reserved Instances 3 Tahun All Upfront untuk seluruh 10 database Multi-AZ.' },
      { en: 'Migrate the databases to Amazon Redshift Provisioned clusters.', id: 'Migrasikan database ke cluster Amazon Redshift Provisioned.' },
      { en: 'Use Amazon Aurora PostgreSQL Serverless v2 (single-AZ for non-prod, with auto-pause / scale to minimum ACUs when idle) so you pay only for capacity consumed during active test windows.', id: 'Gunakan Amazon Aurora PostgreSQL Serverless v2 (single-AZ untuk non-prod, dengan auto-pause / skala ke ACU minimum saat menganggur) agar hanya membayar kapasitas saat jam tes aktif.' },
      { en: 'Add Read Replicas to each of the 10 staging RDS instances.', id: 'Tambahkan Read Replica pada masing-masing dari 10 instance RDS staging.' }
    ],
    answer: 2,
    why: {
      en: 'Aurora Serverless v2 automatically scales down to minimal capacity (or pauses to 0 ACUs when configured) during the 21 idle hours each day and scales up instantly when tests run—eliminating 24/7 idle provisioned DB spend, and non-prod QA does not need costly Multi-AZ.',
      id: 'Aurora Serverless v2 otomatis menurunkan kapasitas ke minimum (atau auto-pause ke 0 ACU bila dikonfigurasi) selama 21 jam menganggur dan langsung naik saat tes berjalan—menghapus biaya DB menganggur 24/7, dan QA non-prod tidak butuh Multi-AZ mahal.'
    },
    wrong: [
      { en: 'Paying 24/7 for 3-year Multi-AZ RIs on databases used only 10% of the day wastes money.', id: 'Membayar RI Multi-AZ 24/7 untuk database yang hanya dipakai 10% waktu tetap memboroskan anggaran.' },
      { en: 'Redshift is an expensive OLAP analytics warehouse, not a staging PostgreSQL OLTP database.', id: 'Redshift adalah data warehouse OLAP mahal, bukan database PostgreSQL OLTP staging.' },
      { en: '', id: '' },
      { en: 'Adding Read Replicas doubles database costs rather than reducing them.', id: 'Menambah Read Replica justru menggandakan biaya database.' }
    ],
    keywords: [
      ['staging and QA PostgreSQL databases that are actively used for only 2–3 hours per day', 'DB non-prod sporadis / banyak menganggur', 'Pilih Aurora Serverless v2 (single-AZ)'],
      ['MOST cost-effectively supports this intermittent workload', 'bayar saat dipakai saja', 'Amazon Aurora Serverless v2']
    ],
    tip: {
      en: 'Intermittent / dev-test / QA SQL databases → Amazon Aurora Serverless v2 (avoid paying 24/7 Multi-AZ).',
      id: 'Database SQL sporadis / dev-test / QA → Amazon Aurora Serverless v2 (hindari bayar Multi-AZ 24/7).'
    }
  },
  {
    id: 'saa-d4-16',
    domain: 4,
    task: '4.3',
    q: {
      en: 'When a startup launched its mobile app 6 months ago, traffic was unpredictable, so it chose Amazon DynamoDB On-Demand capacity mode. Now the app serves a steady, highly predictable baseline of 10,000 reads/sec and 4,000 writes/sec 24/7 with gentle daytime peaks, and the monthly DynamoDB bill has grown large. What is the MOST cost-effective DynamoDB capacity change?',
      id: 'Saat sebuah startup meluncurkan aplikasi mobile 6 bulan lalu, trafiknya tak terduga sehingga memilih mode kapasitas Amazon DynamoDB On-Demand. Kini aplikasi melayani baseline stabil yang sangat terprediksi sebesar 10.000 baca/detik dan 4.000 tulis/detik 24/7 dengan puncak siang yang landai, dan tagihan DynamoDB bulanan membengkak. Perubahan kapasitas DynamoDB mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'Keep DynamoDB On-Demand mode and enable DynamoDB Global Tables across 3 Regions.', id: 'Pertahankan mode DynamoDB On-Demand dan aktifkan DynamoDB Global Tables di 3 Region.' },
      { en: 'Migrate all items from DynamoDB to Amazon S3 Standard and query them with Amazon Athena.', id: 'Migrasikan semua item dari DynamoDB ke Amazon S3 Standard lalu query dengan Amazon Athena.' },
      { en: 'Keep On-Demand mode and disable Point-in-Time Recovery (PITR).', id: 'Pertahankan mode On-Demand dan matikan Point-in-Time Recovery (PITR).' },
      { en: 'Switch the table to DynamoDB Provisioned capacity mode with DynamoDB Auto Scaling enabled, and purchase DynamoDB Reserved Capacity for the steady 24/7 baseline.', id: 'Ubah tabel ke mode DynamoDB Provisioned capacity dengan DynamoDB Auto Scaling aktif, lalu beli DynamoDB Reserved Capacity untuk baseline stabil 24/7.' }
    ],
    answer: 3,
    why: {
      en: 'While On-Demand is ideal for unknown/spiky traffic, Provisioned capacity mode with Auto Scaling is significantly cheaper once traffic becomes steady and predictable—and DynamoDB Reserved Capacity adds up to ~50–75% further discount on the steady baseline.',
      id: 'Walau On-Demand cocok untuk trafik tak terduga, mode Provisioned + Auto Scaling jauh lebih murah saat trafik sudah stabil dan terprediksi—dan DynamoDB Reserved Capacity menambah diskon besar lagi untuk baseline 24/7.'
    },
    wrong: [
      { en: 'Enabling Global Tables across 3 Regions triples write/storage costs rather than cutting them.', id: 'Mengaktifkan Global Tables di 3 Region justru melipatgandakan biaya tulis dan storage.' },
      { en: 'S3 + Athena cannot serve real-time transactional mobile app reads/writes at 14,000 ops/sec.', id: 'S3 + Athena tidak bisa melayani transaksi aplikasi mobile real-time 14.000 ops/detik.' },
      { en: 'Disabling PITR sacrifices backup protection while keeping expensive On-Demand per-request pricing on steady 24/7 load.', id: 'Mematikan PITR mengorbankan backup tanpa mengatasi mahalnya tarif On-Demand di beban stabil.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['steady, highly predictable baseline of 10,000 reads/sec and 4,000 writes/sec 24/7', 'trafik DynamoDB stabil & terprediksi', 'Pindah dari On-Demand ke Provisioned + Auto Scaling'],
      ['MOST cost-effective DynamoDB capacity change', 'diskon tambahan baseline 24/7', 'Provisioned + Auto Scaling + DynamoDB Reserved Capacity']
    ],
    tip: {
      en: 'DynamoDB: Unpredictable spikes → On-Demand; Steady predictable traffic → Provisioned + Auto Scaling (+ Reserved Capacity).',
      id: 'DynamoDB: Lonjakan tak terduga → On-Demand; Trafik stabil terprediksi → Provisioned + Auto Scaling (+ Reserved Capacity).'
    }
  },
  {
    id: 'saa-d4-17',
    domain: 4,
    task: '4.3',
    q: {
      en: 'An enterprise spends over $400,000 per year on commercial Oracle Database Enterprise Edition licenses running on Amazon RDS for Oracle. Leadership wants to eliminate commercial database licensing costs while maintaining enterprise-grade availability, high performance, and managed SQL operations. Which strategy is MOST cost-effective long term?',
      id: 'Sebuah perusahaan menghabiskan lebih dari $400.000 per tahun untuk lisensi komersial Oracle Database Enterprise Edition di Amazon RDS for Oracle. Pimpinan ingin menghilangkan biaya lisensi database komersial sambil mempertahankan ketersediaan tingkat enterprise, performa tinggi, dan operasi SQL terkelola. Strategi mana yang PALING hemat biaya jangka panjang?'
    },
    options: [
      { en: 'Perform a heterogeneous migration from Oracle to Amazon Aurora PostgreSQL (or RDS PostgreSQL/MySQL) using AWS Schema Conversion Tool (AWS SCT) and AWS DMS.', id: 'Lakukan migrasi heterogen dari Oracle ke Amazon Aurora PostgreSQL (atau RDS PostgreSQL/MySQL) memakai AWS Schema Conversion Tool (AWS SCT) dan AWS DMS.' },
      { en: 'Keep Oracle Enterprise Edition on RDS and simply increase the EBS volume size.', id: 'Pertahankan Oracle Enterprise Edition di RDS dan cukup perbesar ukuran volume EBS.' },
      { en: 'Move Oracle Enterprise Edition to EC2 On-Demand instances and buy additional Oracle licenses.', id: 'Pindahkan Oracle Enterprise Edition ke instance EC2 On-Demand lalu beli lisensi Oracle tambahan.' },
      { en: 'Switch RDS for Oracle to Multi-AZ with 5 Read Replicas.', id: 'Ubah RDS for Oracle ke Multi-AZ dengan 5 Read Replica.' }
    ],
    answer: 0,
    why: {
      en: 'Migrating off commercial engines (Oracle / SQL Server) to open-source-compatible Amazon Aurora PostgreSQL or MySQL via AWS SCT + AWS DMS permanently eliminates expensive commercial database license fees while preserving managed enterprise HA and performance.',
      id: 'Migrasi dari engine komersial (Oracle / SQL Server) ke Amazon Aurora PostgreSQL/MySQL lewat AWS SCT + AWS DMS menghapus biaya lisensi komersial mahal secara permanen sambil tetap mempertahankan HA dan performa tinggi terkelola.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Increasing EBS volume size adds storage cost without reducing Oracle licensing fees.', id: 'Memperbesar EBS menambah biaya storage tanpa mengurangi biaya lisensi Oracle.' },
      { en: 'Buying more Oracle licenses on EC2 increases both licensing costs and operational management burden.', id: 'Membeli lisensi Oracle tambahan di EC2 justru menaikkan biaya lisensi dan beban operasional.' },
      { en: 'Adding Multi-AZ and 5 Read Replicas multiplies Oracle Enterprise license and compute charges.', id: 'Menambah Multi-AZ dan 5 Read Replica melipatgandakan biaya lisensi Oracle dan compute.' }
    ],
    keywords: [
      ['eliminate commercial database licensing costs', 'hapus biaya lisensi Oracle/SQL Server', 'Migrasi heterogen ke Aurora/RDS PostgreSQL atau MySQL'],
      ['Oracle Database Enterprise Edition', 'konversi skema + data', 'AWS SCT + AWS DMS → Amazon Aurora PostgreSQL']
    ],
    tip: {
      en: 'Eliminate commercial Oracle/SQL Server DB license costs → Migrate to Aurora/RDS PostgreSQL or MySQL (SCT + DMS).',
      id: 'Hapus biaya lisensi komersial Oracle/SQL Server → Migrasi ke Aurora/RDS PostgreSQL atau MySQL (SCT + DMS).'
    }
  },
  {
    id: 'saa-d4-18',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A company runs a steady 24/7 production Amazon RDS for MySQL Multi-AZ database on db.r6g.2xlarge with consistent utilization all year, plus a separate development RDS database used only Monday through Friday during business hours. What is the MOST cost-effective way to lower RDS compute expenses for both?',
      id: 'Sebuah perusahaan menjalankan database produksi Amazon RDS for MySQL Multi-AZ db.r6g.2xlarge 24/7 dengan pemakaian konsisten sepanjang tahun, plus satu database RDS development terpisah yang hanya dipakai Senin sampai Jumat di jam kerja. Cara PALING hemat biaya untuk menurunkan biaya compute RDS pada keduanya adalah?'
    },
    options: [
      { en: 'Move the production database to EC2 Spot Instances and keep the dev database running 24/7.', id: 'Pindahkan database produksi ke EC2 Spot Instances dan biarkan database dev menyala 24/7.' },
      { en: 'Purchase RDS Reserved Instances for the steady 24/7 production database, and automate stopping the dev RDS instance outside business hours (using EventBridge + Lambda or AWS Instance Scheduler).', id: 'Beli RDS Reserved Instances untuk database produksi stabil 24/7, dan otomatiskan penghentian (stop) instance RDS dev di luar jam kerja (memakai EventBridge + Lambda atau AWS Instance Scheduler).' },
      { en: 'Purchase a Compute Savings Plan, because Compute Savings Plans cover Amazon RDS instances.', id: 'Beli Compute Savings Plan, karena Compute Savings Plans mencakup instance Amazon RDS.' },
      { en: 'Disable automated backups on the production database to cut compute fees.', id: 'Matikan backup otomatis pada database produksi untuk memangkas biaya compute.' }
    ],
    answer: 1,
    why: {
      en: 'RDS Reserved Instances discount steady 24/7 RDS DB compute by up to ~60%+, while automatically stopping non-production RDS instances nights and weekends avoids paying compute charges when idle (note: RDS auto-restarts after 7 days stopped, so scheduled stop/start handles it cleanly).',
      id: 'RDS Reserved Instances memberi diskon besar untuk compute RDS produksi 24/7, sedangkan otomatisasi stop instance RDS dev di luar jam kerja menghindari pembayaran compute saat kosong.'
    },
    wrong: [
      { en: 'Spot Instances can be terminated anytime and should never host a 24/7 production relational database.', id: 'Spot Instances bisa dihentikan sewaktu-waktu dan tidak boleh menghosting database produksi 24/7.' },
      { en: '', id: '' },
      { en: 'Compute Savings Plans apply ONLY to EC2, AWS Fargate, and AWS Lambda—they do NOT cover Amazon RDS.', id: 'Compute Savings Plans HANYA berlaku untuk EC2, Fargate, dan Lambda—TIDAK mencakup Amazon RDS.' },
      { en: 'Automated backups equal to provisioned DB storage size are free in RDS, and disabling backups risks catastrophic data loss.', id: 'Backup otomatis RDS hingga sebesar kapasitas DB adalah gratis, dan mematikannya sangat berbahaya.' }
    ],
    keywords: [
      ['steady 24/7 production Amazon RDS', 'DB RDS produksi stabil 24/7', 'Beli RDS Reserved Instances (Savings Plans TIDAK mencakup RDS)'],
      ['development RDS database used only Monday through Friday', 'DB dev hanya jam kerja', 'Otomatiskan stop/start di luar jam kerja']
    ],
    tip: {
      en: 'Remember: Savings Plans do NOT cover RDS (use RDS Reserved Instances for steady 24/7 RDS; stop dev RDS off-hours).',
      id: 'Ingat: Savings Plans TIDAK mencakup RDS (pakai RDS Reserved Instances untuk RDS stabil 24/7; stop RDS dev di luar jam kerja).'
    }
  },
  {
    id: 'saa-d4-19',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A FinOps review using AWS Cost Explorer shows that Amazon RDS backup storage charges have doubled over the past year even though the active database size has not changed. Investigation reveals developers created hundreds of manual RDS snapshots before deployments and never cleaned them up—including snapshots from deleted staging databases. Why are those snapshots still billing, and what should the architect implement?',
      id: 'Tinjauan FinOps di AWS Cost Explorer menunjukkan biaya penyimpanan backup Amazon RDS berlipat ganda dalam setahun terakhir padahal ukuran database aktif tidak berubah. Investigasi menemukan developer membuat ratusan snapshot manual RDS sebelum deploy dan tidak pernah menghapusnya—termasuk snapshot dari database staging yang sudah dihapus. Mengapa snapshot tersebut masih menagih biaya dan apa yang harus diterapkan?'
    },
    options: [
      { en: 'Manual RDS snapshots are automatically deleted after 35 days; the bill increase must be from RDS Proxy.', id: 'Snapshot manual RDS otomatis terhapus setelah 35 hari; kenaikan tagihan pasti berasal dari RDS Proxy.' },
      { en: 'Disable RDS automated backups completely and keep only manual snapshots.', id: 'Matikan backup otomatis RDS sepenuhnya dan simpan hanya snapshot manual.' },
      { en: 'Manual RDS snapshots are never automatically expired—even after the parent DB instance is deleted—and count toward billable backup storage; audit and delete obsolete manual snapshots, enforce retention lifecycles via AWS Backup, and rely on automated backups with appropriate retention windows.', id: 'Snapshot manual RDS tidak pernah kedaluwarsa otomatis—bahkan setelah DB induk dihapus—dan masuk ke penyimpanan backup berbayar; audit dan hapus snapshot manual usang, terapkan retensi otomatis via AWS Backup, dan andalkan backup otomatis dengan jendela retensi tepat.' },
      { en: 'Move the RDS instances to Single-AZ to stop manual snapshot billing.', id: 'Pindahkan instance RDS ke Single-AZ untuk menghentikan tagihan snapshot manual.' }
    ],
    answer: 2,
    why: {
      en: 'Unlike RDS automated backups (which expire per the configured retention period of 1–35 days), manual RDS snapshots persist indefinitely—even after the DB is deleted—and accumulate S3 backup storage charges. Cleaning them up and managing retention via AWS Backup / automated backup windows controls costs.',
      id: 'Berbeda dari backup otomatis RDS (yang kedaluwarsa sesuai retensi 1–35 hari), snapshot manual RDS bertahan selamanya—bahkan setelah DB dihapus—dan terus menagih biaya backup. Membersihkan snapshot usang dan mengatur retensi lewat AWS Backup langsung menekan biaya.'
    },
    wrong: [
      { en: 'Automated backups have a 35-day max retention, NOT manual snapshots—manual snapshots live until explicitly deleted.', id: 'Batas retensi 35 hari hanya berlaku untuk backup otomatis, BUKAN snapshot manual yang hidup selamanya sampai dihapus.' },
      { en: 'Disabling automated backups removes PITR recovery and worsens manual snapshot sprawl.', id: 'Mematikan backup otomatis menghilangkan PITR dan memperparah penumpukan snapshot manual.' },
      { en: '', id: '' },
      { en: 'Single-AZ vs Multi-AZ affects DB instance availability, not orphaned manual snapshot storage charges.', id: 'Single-AZ vs Multi-AZ tidak menghapus tagihan snapshot manual yang sudah menumpuk.' }
    ],
    keywords: [
      ['hundreds of manual RDS snapshots before deployments and never cleaned them up', 'snapshot manual tidak pernah expired otomatis', 'Audit & hapus snapshot manual usang + atur retensi AWS Backup'],
      ['Amazon RDS backup storage charges have doubled', 'biaya backup RDS membengkak', 'Snapshot manual tetap menagih walau DB sudah dihapus']
    ],
    tip: {
      en: 'RDS manual snapshots NEVER auto-expire (even after DB deletion) → Audit/clean old manual snapshots & use AWS Backup lifecycle.',
      id: 'Snapshot manual RDS TIDAK PERNAH kedaluwarsa otomatis (walau DB dihapus) → Audit/hapus & atur retensi via AWS Backup.'
    }
  },
  {
    id: 'saa-d4-20',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A popular travel portal runs on Amazon RDS for PostgreSQL. Every minute, thousands of users run the exact same homepage query fetching featured destinations and flight deals, forcing the team to scale the RDS Multi-AZ primary to an expensive db.r6i.8xlarge instance. The featured data only changes every 15 minutes. What is the MOST cost-effective way to downsize the RDS instance?',
      id: 'Sebuah portal wisata populer berjalan di Amazon RDS for PostgreSQL. Setiap menit ribuan pengguna menjalankan query halaman utama yang persis sama untuk mengambil destinasi unggulan dan promo penerbangan, memaksa tim membesarkan RDS Multi-AZ utama ke instance mahal db.r6i.8xlarge. Data unggulan tersebut hanya berubah setiap 15 menit. Cara PALING hemat biaya untuk mengecilkan instance RDS adalah?'
    },
    options: [
      { en: 'Scale the RDS primary vertically to db.r6i.16xlarge and enable Provisioned IOPS io2.', id: 'Scale vertikal RDS utama ke db.r6i.16xlarge dan aktifkan Provisioned IOPS io2.' },
      { en: 'Add 5 large RDS Read Replicas of size db.r6i.8xlarge.', id: 'Tambahkan 5 RDS Read Replica besar berukuran db.r6i.8xlarge.' },
      { en: 'Export the homepage table to Amazon S3 Glacier Flexible Retrieval every 15 minutes.', id: 'Ekspor tabel halaman utama ke Amazon S3 Glacier Flexible Retrieval setiap 15 menit.' },
      { en: 'Place a small Amazon ElastiCache cluster in front of RDS to cache the repeated homepage query results with a 15-minute TTL, then right-size the RDS primary down to a much smaller instance class.', id: 'Pasang cluster Amazon ElastiCache berukuran kecil di depan RDS untuk meng-cache hasil query halaman utama berulang dengan TTL 15 menit, lalu kecilkan (right-size) ukuran instance RDS utama jauh lebih rendah.' }
    ],
    answer: 3,
    why: {
      en: 'Caching identical, frequently read, slowly changing query results in a small Amazon ElastiCache cluster absorbs the vast majority of read load at a fraction of the cost of running an oversized Multi-AZ relational DB instance.',
      id: 'Meng-cache hasil query yang identik, sangat sering dibaca, dan jarang berubah di cluster Amazon ElastiCache kecil menyerap mayoritas beban baca dengan biaya jauh lebih murah daripada menyewa instance RDS Multi-AZ raksasa.'
    },
    wrong: [
      { en: 'Scaling up to db.r6i.16xlarge with io2 drastically increases costs instead of reducing them.', id: 'Membesarkan ke db.r6i.16xlarge dengan io2 justru melipatgandakan biaya.' },
      { en: 'Adding 5 massive Read Replicas is far more expensive than a small in-memory cache for identical homepage queries.', id: 'Menambah 5 Read Replica besar jauh lebih mahal daripada cache in-memory kecil untuk query halaman utama yang identik.' },
      { en: 'Glacier Flexible Retrieval has minutes-to-hours restore latency and cannot serve live homepage traffic.', id: 'Glacier Flexible Retrieval butuh menit–jam untuk diambil, tidak bisa melayani halaman utama situs.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['thousands of users run the exact same homepage query', 'query baca identik berulang kali', 'Cache di Amazon ElastiCache (TTL 15 mnt)'],
      ['downsize the RDS instance', 'hindari scale-up DB utama mahal', 'ElastiCache + right-size RDS primary']
    ],
    tip: {
      en: 'Avoid scaling up an expensive RDS primary for repetitive identical reads → Add ElastiCache with TTL + right-size RDS.',
      id: 'Hindari membesarkan RDS utama mahal demi query baca berulang → Tambah ElastiCache + TTL lalu kecilkan RDS.'
    }
  },
  {
    id: 'saa-d4-21',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A retail chain keeps 10 years of historical point-of-sale receipts (40 TB) inside its live Amazon RDS database even though only the last 90 days are needed by the transactional application. Analysts only query older historical receipts a few times a month. How can the architect cut database storage and compute costs MOST effectively while keeping historical data SQL-queryable?',
      id: 'Sebuah jaringan ritel menyimpan 10 tahun riwayat struk kasir (40 TB) di dalam database Amazon RDS aktifnya walau hanya 90 hari terakhir yang dibutuhkan aplikasi transaksi. Analis hanya meng-query struk historis lama beberapa kali per bulan. Bagaimana cara memangkas biaya storage dan compute database PALING efektif sambil menjaga data historis tetap bisa di-query SQL?'
    },
    options: [
      { en: 'Archive records older than 90 days out of RDS into compressed Apache Parquet files in Amazon S3 (with S3 Lifecycle tiering) and let analysts run ad-hoc SQL queries directly via Amazon Athena.', id: 'Arsipkan data yang lebih tua dari 90 hari keluar dari RDS menjadi file Apache Parquet terkompresi di Amazon S3 (dengan tiering S3 Lifecycle) lalu biarkan analis menjalankan query SQL ad-hoc langsung memakai Amazon Athena.' },
      { en: 'Move all 40 TB of historical receipts into Amazon DynamoDB Global Tables.', id: 'Pindahkan seluruh 40 TB struk historis ke Amazon DynamoDB Global Tables.' },
      { en: 'Keep all 40 TB in RDS and add an Amazon ElastiCache cluster.', id: 'Biarkan seluruh 40 TB di RDS lalu tambahkan cluster Amazon ElastiCache.' },
      { en: 'Replicate all 40 TB to an always-on 16-node Amazon Redshift Provisioned cluster.', id: 'Replikasikan seluruh 40 TB ke cluster Amazon Redshift Provisioned 16-node yang menyala terus.' }
    ],
    answer: 0,
    why: {
      en: 'Offloading cold historical data from expensive RDS block storage to compressed columnar Parquet files on Amazon S3 slashes storage costs dramatically, and serverless Amazon Athena charges only per TB scanned for occasional monthly SQL queries.',
      id: 'Memindahkan data historis dingin dari block storage RDS yang mahal ke file kolumnar Parquet terkompresi di Amazon S3 memangkas biaya storage drastis, dan Amazon Athena serverless hanya menagih per TB yang dipindai saat di-query beberapa kali sebulan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DynamoDB Global Tables is expensive for 40 TB of cold analytical data and does not natively support ad-hoc SQL analytics.', id: 'DynamoDB Global Tables mahal untuk 40 TB data analitik dingin dan bukan mesin query SQL ad-hoc.' },
      { en: 'Keeping 40 TB in RDS continues incurring high EBS/RDS storage and backup costs.', id: 'Menyimpan 40 TB di RDS tetap mempertahankan biaya storage dan backup RDS yang tinggi.' },
      { en: 'An always-on 16-node Redshift cluster costs tens of thousands per month for just a few monthly queries.', id: 'Cluster Redshift 16-node yang menyala 24/7 sangat mahal hanya untuk beberapa query per bulan.' }
    ],
    keywords: [
      ['only the last 90 days are needed by the transactional application', 'keluarkan data historis dingin dari RDS', 'Arsipkan ke Parquet di Amazon S3'],
      ['query older historical receipts a few times a month', 'query SQL sesekali (ad-hoc)', 'Amazon Athena (pay per TB scanned)']
    ],
    tip: {
      en: 'Cold historical DB data queried via SQL only a few times/month → Archive as Parquet in S3 + query with Amazon Athena.',
      id: 'Data historis dingin dari DB yang jarang di-query SQL → Arsipkan sebagai Parquet di S3 + query dengan Amazon Athena.'
    }
  },
  {
    id: 'saa-d4-22',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A data-processing fleet in private subnets transfers 120 TB per month to and from Amazon S3 buckets in the same AWS Region. AWS Cost Explorer reveals unexpectedly high NAT Gateway data processing charges ($0.045/GB) every month. What is the MOST cost-effective way to eliminate those NAT Gateway charges immediately?',
      id: 'Sebuah armada pemrosesan data di private subnet mentransfer 120 TB per bulan ke dan dari bucket Amazon S3 di AWS Region yang sama. AWS Cost Explorer menunjukkan biaya pemrosesan data NAT Gateway ($0,045/GB) yang membengkak setiap bulan. Cara PALING hemat biaya untuk langsung menghilangkan biaya NAT Gateway tersebut adalah?'
    },
    options: [
      { en: 'Create an Interface VPC Endpoint for Amazon S3 in every Availability Zone.', id: 'Buat Interface VPC Endpoint untuk Amazon S3 di setiap Availability Zone.' },
      { en: 'Create a Gateway VPC Endpoint for Amazon S3 and associate it with the private subnet route tables.', id: 'Buat Gateway VPC Endpoint untuk Amazon S3 dan asosiasikan ke route table private subnet.' },
      { en: 'Add two more NAT Gateways to split the S3 traffic across multiple gateways.', id: 'Tambahkan dua NAT Gateway lagi untuk membagi trafik S3 ke beberapa gateway.' },
      { en: 'Enable S3 Transfer Acceleration on the destination buckets.', id: 'Aktifkan S3 Transfer Acceleration pada bucket tujuan.' }
    ],
    answer: 1,
    why: {
      en: 'Gateway VPC Endpoints for Amazon S3 (and DynamoDB) have ZERO hourly and ZERO per-GB data processing fees, routing private subnet S3 traffic directly inside AWS and immediately eliminating the 120 TB/month NAT Gateway processing bill.',
      id: 'Gateway VPC Endpoint untuk Amazon S3 (dan DynamoDB) GRATIS tanpa biaya per jam maupun per GB, sehingga trafik S3 dari private subnet langsung melewati jaringan internal AWS dan seketika menghapus tagihan NAT Gateway 120 TB/bulan.'
    },
    wrong: [
      { en: 'Interface VPC Endpoints for S3 incur both hourly and per-GB charges; Gateway Endpoints are completely free for in-Region VPC access.', id: 'Interface VPC Endpoint untuk S3 tetap berbayar per jam dan per GB, sedangkan Gateway Endpoint 100% gratis untuk akses dalam VPC.' },
      { en: '', id: '' },
      { en: 'Adding more NAT Gateways increases hourly costs while still paying the exact same $0.045/GB processing fee on 120 TB.', id: 'Menambah NAT Gateway justru menambah biaya per jam sementara biaya pemrosesan $0,045/GB pada 120 TB tetap sama.' },
      { en: 'S3 Transfer Acceleration adds extra fees and routes over CloudFront edges rather than bypassing the NAT Gateway.', id: 'S3 Transfer Acceleration menambah biaya dan tidak membebaskan trafik dari NAT Gateway.' }
    ],
    keywords: [
      ['120 TB per month to and from Amazon S3 buckets in the same AWS Region', 'trafik S3 besar dari private subnet', 'Gunakan Gateway VPC Endpoint (GRATIS)'],
      ['high NAT Gateway data processing charges', 'hapus biaya proses data NAT Gateway', 'Gateway VPC Endpoint untuk S3']
    ],
    tip: {
      en: 'Eliminate high NAT Gateway charges for S3 or DynamoDB → Add a FREE Gateway VPC Endpoint.',
      id: 'Hilangkan tagihan NAT Gateway tinggi untuk S3 atau DynamoDB → Pasang Gateway VPC Endpoint (GRATIS).'
    }
  },
  {
    id: 'saa-d4-23',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A company maintains two VPCs: a high-volume multi-AZ production VPC transferring 30 TB/month of external API traffic from private subnets across 3 AZs, and a tiny non-production sandbox VPC used occasionally by 3 developers transferring under 5 GB/month where brief downtime is acceptable. Which NAT Gateway strategy is MOST cost-effective for each VPC?',
      id: 'Sebuah perusahaan mengelola dua VPC: satu VPC produksi multi-AZ bervolume tinggi yang mentransfer 30 TB/bulan trafik API eksternal dari private subnet di 3 AZ, serta satu VPC sandbox non-produksi kecil yang sesekali dipakai 3 developer (<5 GB/bulan) dan boleh mengalami downtime singkat. Strategi NAT Gateway mana yang PALING hemat biaya untuk masing-masing VPC?'
    },
    options: [
      { en: 'Use a single shared NAT Gateway in the production VPC and 3 NAT Gateways in the sandbox VPC.', id: 'Pakai satu NAT Gateway bersama di VPC produksi dan 3 NAT Gateway di VPC sandbox.' },
      { en: 'Deploy 3 NAT Gateways in both the production VPC and the sandbox VPC.', id: 'Deploy 3 NAT Gateway baik di VPC produksi maupun di VPC sandbox.' },
      { en: 'Deploy one NAT Gateway per AZ (3 total) in the production VPC to maintain HA and avoid cross-AZ data transfer fees on 30 TB/month, and use a single shared NAT Gateway (or small self-managed NAT instance) in the low-volume sandbox VPC to save hourly NAT charges.', id: 'Deploy satu NAT Gateway per AZ (total 3) di VPC produksi demi HA dan menghindari biaya cross-AZ transfer pada 30 TB/bulan, serta pakai satu NAT Gateway bersama (atau NAT instance kecil) di VPC sandbox bervolume rendah untuk menghemat biaya per jam.' },
      { en: 'Remove all NAT Gateways from production and assign public Elastic IPs to every private database server.', id: 'Hapus semua NAT Gateway di produksi dan beri Elastic IP publik ke setiap server database privat.' }
    ],
    answer: 2,
    why: {
      en: 'In high-volume production across 3 AZs, a single NAT Gateway forces ~20 TB/month across AZ boundaries ($0.02/GB round-trip cross-AZ transfer), which costs far more than two extra NAT Gateways while creating a single point of failure. In a tiny sandbox (<5 GB/month), avoiding 2 unnecessary hourly NAT Gateways saves money cleanly.',
      id: 'Di produksi 3 AZ bervolume 30 TB/bulan, satu NAT bersama memaksa ~20 TB lewat lintas AZ (biaya cross-AZ jauh lebih mahal daripada 2 NAT tambahan sekaligus jadi SPOF). Di sandbox kecil (<5 GB/bulan), cukup 1 NAT bersama (atau NAT instance) agar hemat biaya per jam.'
    },
    wrong: [
      { en: 'Putting a single NAT in production causes cross-AZ fees and a single point of failure, while 3 NATs in sandbox wastes hourly fees.', id: 'Satu NAT di produksi memicu biaya cross-AZ dan SPOF, sementara 3 NAT di sandbox memboroskan biaya per jam.' },
      { en: 'Running 3 NAT Gateways in a tiny 5 GB/month sandbox wastes ~$65+/month on unneeded hourly fees.', id: 'Menjalankan 3 NAT Gateway di sandbox kecil (<5 GB/bln) memboroskan biaya per jam tanpa manfaat berarti.' },
      { en: '', id: '' },
      { en: 'Assigning public IPs to private database servers severely compromises security.', id: 'Memberi IP publik ke server database privat melanggar keamanan secara fatal.' }
    ],
    keywords: [
      ['production VPC transferring 30 TB/month', 'produksi volume besar multi-AZ', 'NAT GW per AZ (HA + hindari biaya cross-AZ)'],
      ['tiny non-production sandbox VPC', 'non-prod volume kecil (<5 GB/bln)', 'Single shared NAT GW (atau NAT instance) untuk hemat biaya per jam']
    ],
    tip: {
      en: 'NAT cost trade-off: High-volume prod → NAT GW per AZ (HA + zero cross-AZ fee); Tiny dev/sandbox → 1 shared NAT GW (or NAT instance).',
      id: 'Trade-off biaya NAT: Produksi volume besar → NAT GW per AZ (HA + nol cross-AZ); Dev kecil → 1 NAT GW bersama (atau NAT instance).'
    }
  },
  {
    id: 'saa-d4-24',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A scientific computing team runs a nightly Apache Spark data-crunching job across 20 EC2 instances that exchanges 50 TB of intermediate shuffle data between nodes every night. If the job fails due to an AZ issue, it can simply be restarted the next hour. Currently, instances are spread across 3 Availability Zones, generating high Regional Data Transfer charges. How can the architect eliminate these data transfer costs?',
      id: 'Sebuah tim komputasi ilmiah menjalankan job Apache Spark malam hari di 20 instance EC2 yang saling bertukar 50 TB data shuffle antar-node setiap malam. Jika job gagal karena gangguan AZ, job cukup dijalankan ulang satu jam kemudian. Saat ini instance tersebar di 3 Availability Zone hingga memunculkan tagihan Regional Data Transfer yang besar. Bagaimana cara menghilangkan biaya transfer data ini?'
    },
    options: [
      { en: 'Move the 20 EC2 instances into three different AWS Regions.', id: 'Pindahkan 20 instance EC2 ke tiga AWS Region berbeda.' },
      { en: 'Route all Spark shuffle traffic through a NAT Gateway in each Availability Zone.', id: 'Rutekan seluruh trafik shuffle Spark melewati NAT Gateway di setiap Availability Zone.' },
      { en: 'Have Spark nodes communicate using their public IPv4 addresses across the 3 AZs.', id: 'Buat node Spark berkomunikasi memakai alamat IPv4 publik lintas 3 AZ.' },
      { en: 'Launch the Spark cluster inside a single Availability Zone (using private IPv4 addresses and optionally a Cluster Placement Group), since same-AZ private IP data transfer is free while cross-AZ transfer is charged.', id: 'Jalankan cluster Spark di dalam satu Availability Zone saja (memakai alamat IPv4 privat dan opsional Cluster Placement Group), karena transfer data IP privat dalam 1 AZ gratis sedangkan lintas AZ berbayar.' }
    ],
    answer: 3,
    why: {
      en: 'AWS charges for cross-AZ data transfer ($0.01/GB each direction) and inter-Region data transfer, whereas private IP traffic within the SAME Availability Zone is FREE. Because this nightly batch job tolerates restarting in another AZ if needed, co-locating it in a single AZ eliminates 50 TB/night of cross-AZ charges.',
      id: 'AWS menagih transfer data lintas AZ (cross-AZ) dan lintas Region (inter-Region), sedangkan trafik IP privat di dalam AZ YANG SAMA adalah GRATIS. Karena job batch malam ini boleh diulang bila perlu, menaruhnya dalam satu AZ langsung menghapus biaya transfer 50 TB/malam.'
    },
    wrong: [
      { en: 'Inter-Region data transfer is even more expensive than cross-AZ transfer and adds huge latency.', id: 'Transfer lintas Region jauh lebih mahal dari lintas AZ dan menambah latensi besar.' },
      { en: 'Routing through NAT Gateways adds $0.045/GB processing charges on top of transfer charges.', id: 'Melewati NAT Gateway justru menambah biaya pemrosesan $0,045/GB.' },
      { en: 'Using public IPv4 addresses incurs regional data transfer fees even inside the same AZ.', id: 'Memakai alamat IPv4 publik tetap dikenakan biaya transfer regional walau di AZ yang sama.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['exchanges 50 TB of intermediate shuffle data between nodes', 'trafik chatty antar-node sangat besar', 'Transfer lintas AZ berbayar; dalam 1 AZ (IP privat) GRATIS'],
      ['can simply be restarted the next hour', 'toleran single-AZ untuk batch', 'Jalankan cluster di 1 AZ yang sama']
    ],
    tip: {
      en: 'AWS Data Transfer rules: Inbound = FREE; Same-AZ private IP = FREE; Cross-AZ & Inter-Region = CHARGED.',
      id: 'Aturan Data Transfer AWS: Inbound = GRATIS; IP privat di AZ sama = GRATIS; Cross-AZ & Inter-Region = BERBAYAR.'
    }
  },
  {
    id: 'saa-d4-25',
    domain: 4,
    task: '4.4',
    q: {
      en: 'An online learning platform serves 80 TB per month of static course PDFs and video lectures directly from an Amazon S3 bucket to students around the world. Monthly S3 internet data transfer outbound bills and S3 GET request costs are climbing rapidly. Which architecture change reduces monthly data transfer costs while ALSO improving global download speed?',
      id: 'Sebuah platform belajar online menyajikan 80 TB per bulan PDF kursus dan video kuliah statis langsung dari bucket Amazon S3 ke siswa di seluruh dunia. Tagihan data transfer keluar internet S3 dan biaya request GET S3 meningkat pesat setiap bulan. Perubahan arsitektur mana yang menurunkan biaya data transfer bulanan SEKALIGUS mempercepat unduhan global?'
    },
    options: [
      { en: 'Place an Amazon CloudFront distribution in front of the Amazon S3 bucket (with OAC), taking advantage of edge caching, free S3-to-CloudFront origin fetch transfer, and lower CloudFront internet egress pricing (plus free tier).', id: 'Pasang distribusi Amazon CloudFront di depan bucket Amazon S3 (dengan OAC), memanfaatkan edge caching, transfer origin fetch S3-ke-CloudFront yang gratis, serta tarif egress internet CloudFront yang lebih murah (plus free tier).' },
      { en: 'Enable Amazon S3 Transfer Acceleration on the bucket for all student downloads.', id: 'Aktifkan Amazon S3 Transfer Acceleration pada bucket untuk semua unduhan siswa.' },
      { en: 'Replicate the S3 bucket to 10 AWS Regions using S3 Cross-Region Replication (CRR) and let students download directly from S3.', id: 'Replikasikan bucket S3 ke 10 AWS Region memakai S3 Cross-Region Replication (CRR) lalu biarkan siswa mengunduh langsung dari S3.' },
      { en: 'Serve the PDFs and videos through an EC2 Auto Scaling group behind a Network Load Balancer.', id: 'Sajikan PDF dan video lewat EC2 Auto Scaling group di belakang Network Load Balancer.' }
    ],
    answer: 0,
    why: {
      en: 'Data transfer from Amazon S3 to Amazon CloudFront is FREE, CloudFront edge caching drastically cuts S3 GET request fees, and CloudFront internet egress rates (plus its 1 TB/month always-free transfer tier) are cheaper than direct S3 internet egress while delivering faster global downloads.',
      id: 'Transfer data dari Amazon S3 ke Amazon CloudFront adalah GRATIS, edge caching CloudFront memangkas biaya request GET S3, dan tarif egress internet CloudFront (plus free tier bulanan) lebih hemat daripada keluar langsung dari S3 sekaligus jauh lebih cepat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Transfer Acceleration adds an extra per-GB charge on top of standard S3 egress costs and does not cache objects.', id: 'S3 Transfer Acceleration menambah biaya ekstra per GB di atas egress S3 dan tidak melakukan caching.' },
      { en: 'Replicating 80 TB to 10 Regions multiplies storage costs 10x plus incurs cross-Region replication transfer fees.', id: 'Mereplikasi ke 10 Region melipatgandakan biaya storage 10x ditambah biaya transfer replikasi lintas Region.' },
      { en: 'Proxying static files through EC2 + NLB adds compute and load balancer charges without lowering egress fees.', id: 'Menyajikan file statis lewat EC2 + NLB menambah biaya compute dan LB tanpa menurunkan biaya egress.' }
    ],
    keywords: [
      ['80 TB per month of static course PDFs and video lectures directly from an Amazon S3 bucket', 'egress internet S3 & GET tinggi', 'Pasang Amazon CloudFront di depan S3'],
      ['reduces monthly data transfer costs while ALSO improving global download speed', 'hemat biaya egress + lebih cepat global', 'CloudFront (S3→CF gratis + edge cache)']
    ],
    tip: {
      en: 'High direct S3/EC2 internet egress for static media → Put Amazon CloudFront in front (free S3→CF fetch + lower egress + edge cache).',
      id: 'Egress internet S3/EC2 tinggi untuk aset statis → Pasang Amazon CloudFront di depan (fetch S3→CF gratis + egress lebih hemat + cache).'
    }
  },
  {
    id: 'saa-d4-26',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A small startup has exactly TWO VPCs in us-east-1 (an Application VPC with 10.1.0.0/16 and a Shared Database VPC with 10.2.0.0/16) that exchange 25 TB of private traffic per month and has no plans to add more VPCs or hybrid VPNs. Which private VPC interconnection option is the MOST cost-effective?',
      id: 'Sebuah startup kecil memiliki tepat DUA VPC di us-east-1 (Application VPC 10.1.0.0/16 dan Shared Database VPC 10.2.0.0/16) yang saling bertukar 25 TB trafik privat per bulan dan tidak berencana menambah VPC lain maupun VPN hybrid. Opsi interkoneksi privat antar-VPC mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'AWS Transit Gateway attaching both VPCs.', id: 'AWS Transit Gateway yang menautkan kedua VPC.' },
      { en: 'VPC Peering between the two VPCs (no hourly connection fee and no per-GB gateway processing fee; same-AZ peered traffic is free).', id: 'VPC Peering antara kedua VPC (tanpa biaya koneksi per jam dan tanpa biaya pemrosesan gateway per GB; trafik peering di AZ yang sama gratis).' },
      { en: 'AWS Site-to-Site VPN connecting the two VPCs over the internet.', id: 'AWS Site-to-Site VPN yang menyambungkan kedua VPC lewat internet.' },
      { en: 'AWS Direct Connect between the two VPCs.', id: 'AWS Direct Connect antara kedua VPC.' }
    ],
    answer: 1,
    why: {
      en: 'For just two non-overlapping VPCs, VPC Peering has NO hourly attachment charge and NO per-GB gateway data processing fee (and traffic staying in the same AZ is completely free), whereas Transit Gateway charges per VPC attachment per hour PLUS $0.02/GB processed.',
      id: 'Untuk tepat dua VPC dengan CIDR tidak bertabrakan, VPC Peering tidak punya biaya attachment per jam maupun biaya pemrosesan data per GB (dan trafik dalam AZ yang sama gratis), sedangkan Transit Gateway menagih per attachment per jam PLUS $0,02/GB.'
    },
    wrong: [
      { en: 'Transit Gateway adds hourly attachment charges plus $0.02/GB data processing ($500/month on 25 TB), unnecessary for just two VPCs.', id: 'Transit Gateway menambah biaya attachment per jam plus biaya proses $0,02/GB ($500/bulan pada 25 TB), mubazir untuk hanya dua VPC.' },
      { en: '', id: '' },
      { en: 'Site-to-Site VPN incurs hourly VPN charges, adds encryption latency, and has low tunnel bandwidth.', id: 'Site-to-Site VPN menagih biaya per jam, menambah latensi, dan bandwidth tunnel-nya terbatas.' },
      { en: 'Direct Connect connects on-premises data centers to AWS, not two VPCs inside the same Region.', id: 'Direct Connect untuk menghubungkan data center on-premises ke AWS, bukan antar dua VPC di Region yang sama.' }
    ],
    keywords: [
      ['exactly TWO VPCs in us-east-1', 'hanya 2 VPC tanpa overlap CIDR', 'Pilih VPC Peering (bukan Transit Gateway)'],
      ['exchange 25 TB of private traffic per month', 'hindari biaya $0,02/GB & per-jam Transit Gateway', 'VPC Peering paling hemat']
    ],
    tip: {
      en: 'Only 2 non-overlapping VPCs + lowest cost → VPC Peering (avoids Transit Gateway hourly & per-GB processing fees).',
      id: 'Hanya 2 VPC tanpa overlap + biaya termurah → VPC Peering (hindari biaya per-jam & per-GB Transit Gateway).'
    }
  },
  {
    id: 'saa-d4-27',
    domain: 4,
    task: '4.4',
    q: {
      en: 'An industrial manufacturer transfers 150 TB per month of processed simulation outputs OUT of AWS back to its on-premises engineering data center over a Site-to-Site VPN running on the public internet. Because standard AWS internet egress pricing is high at 150 TB/month, the company wants a lower per-GB outbound transfer cost AND more consistent network performance. Which connectivity change should the architect recommend?',
      id: 'Sebuah perusahaan manufaktur industri mentransfer 150 TB per bulan hasil simulasi KELUAR dari AWS kembali ke data center engineering on-premises melalui Site-to-Site VPN di internet publik. Karena tarif egress internet standar AWS sangat tinggi pada 150 TB/bulan, perusahaan menginginkan biaya transfer keluar per GB yang lebih rendah SEKALIGUS performa jaringan lebih konsisten. Perubahan konektivitas mana yang harus direkomendasikan?'
    },
    options: [
      { en: 'Add four more Site-to-Site VPN tunnels over the public internet.', id: 'Tambahkan empat terowongan Site-to-Site VPN lagi di internet publik.' },
      { en: 'Route the 150 TB outbound traffic through a NAT Gateway.', id: 'Rutekan trafik keluar 150 TB melalui NAT Gateway.' },
      { en: 'Provision AWS Direct Connect, which offers significantly lower outbound data transfer rates per GB than standard internet egress alongside consistent dedicated bandwidth.', id: 'Sediakan AWS Direct Connect, yang menawarkan tarif data transfer keluar per GB jauh lebih rendah dibanding egress internet standar sekaligus bandwidth dedicated yang konsisten.' },
      { en: 'Route the outbound data transfer through AWS Global Accelerator.', id: 'Rutekan transfer data keluar melalui AWS Global Accelerator.' }
    ],
    answer: 2,
    why: {
      en: 'While Site-to-Site VPN is cheaper for small/occasional hybrid links, AWS Direct Connect outbound data transfer per GB is drastically cheaper (~$0.02/GB vs ~$0.09/GB internet egress), saving thousands per month at 150 TB/month while providing consistent dedicated fiber performance.',
      id: 'Walau Site-to-Site VPN lebih murah untuk volume kecil, tarif data transfer keluar per GB AWS Direct Connect jauh lebih rendah (~$0,02/GB vs ~$0,09/GB internet egress), menghemat ribuan dolar per bulan pada 150 TB/bulan sekaligus memberi performa fiber yang konsisten.'
    },
    wrong: [
      { en: 'Adding more internet VPN tunnels still pays expensive public internet egress rates per GB.', id: 'Menambah tunnel VPN internet tetap membayar tarif egress internet publik yang mahal per GB.' },
      { en: 'Routing through a NAT Gateway adds $0.045/GB processing fees ON TOP of public internet egress charges.', id: 'Melewati NAT Gateway justru menambah biaya pemrosesan $0,045/GB di atas tarif egress internet.' },
      { en: '', id: '' },
      { en: 'Global Accelerator adds extra hourly and data-transfer premium charges rather than lowering hybrid egress costs.', id: 'Global Accelerator menambah biaya premium per jam dan transfer, bukan menurunkan biaya egress hybrid.' }
    ],
    keywords: [
      ['150 TB per month of processed simulation outputs OUT of AWS back to its on-premises', 'egress hybrid volume sangat besar', 'Tarif egress per GB Direct Connect jauh lebih murah dari internet'],
      ['lower per-GB outbound transfer cost AND more consistent network performance', 'hemat egress + bandwidth konsisten', 'AWS Direct Connect']
    ],
    tip: {
      en: 'High-volume steady outbound transfer AWS → on-premises → AWS Direct Connect (much cheaper per-GB egress than internet/VPN).',
      id: 'Transfer keluar rutin volume besar AWS → on-premises → AWS Direct Connect (tarif egress per GB jauh lebih murah dari internet/VPN).'
    }
  },
  {
    id: 'saa-d4-28',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A serverless public API built on Amazon API Gateway and AWS Lambda experienced a surprise $18,000 monthly bill after a misconfigured partner script entered an infinite retry loop, firing 50,000 requests per second for several hours. Which combination of architectural controls prevents runaway compute and transfer costs from abusive or misbehaving clients?',
      id: 'Sebuah API publik serverless di atas Amazon API Gateway dan AWS Lambda mengalami tagihan bulanan mengejutkan sebesar $18.000 setelah skrip mitra yang salah konfigurasi masuk ke infinite retry loop dan menembakkan 50.000 request per detik selama beberapa jam. Kombinasi kontrol arsitektur mana yang mencegah pembengkakan biaya compute dan transfer akibat klien yang bermasalah atau abusif?'
    },
    options: [
      { en: 'Disable Amazon CloudWatch Logs on API Gateway to save logging costs.', id: 'Matikan Amazon CloudWatch Logs pada API Gateway untuk menghemat biaya logging.' },
      { en: 'Increase the Lambda memory to 10,240 MB and enable Lambda Provisioned Concurrency.', id: 'Naikkan memori Lambda ke 10.240 MB dan aktifkan Lambda Provisioned Concurrency.' },
      { en: 'Enable S3 Requester Pays on the API Gateway deployment bucket.', id: 'Aktifkan S3 Requester Pays pada bucket deployment API Gateway.' },
      { en: 'Configure Amazon API Gateway throttling (Usage Plans with per-partner rate/burst limits and quotas), attach an AWS WAF rate-based rule to block abusive IPs, and set AWS Budgets spend alerts.', id: 'Konfigurasikan throttling Amazon API Gateway (Usage Plans dengan batas rate/burst dan kuota per mitra), pasang AWS WAF rate-based rule untuk memblokir IP agresif, serta atur alert pengeluaran di AWS Budgets.' }
    ],
    answer: 3,
    why: {
      en: 'API Gateway Usage Plans enforce per-client rate limits and daily/monthly quotas before requests ever invoke Lambda, AWS WAF rate-based rules block flooding IPs at the edge, and AWS Budgets alerts teams early if spend spikes anomalously.',
      id: 'API Gateway Usage Plans membatasi laju request dan kuota per klien sebelum request memanggil Lambda, AWS WAF rate-based rule memblokir IP pembanjir di edge, dan AWS Budgets memberi peringatan dini bila biaya melonjak tak wajar.'
    },
    wrong: [
      { en: 'Disabling logs hides visibility without stopping the 50,000 req/s Lambda execution bill.', id: 'Mematikan log menghilangkan visibilitas tanpa menghentikan tagihan eksekusi Lambda 50.000 req/detik.' },
      { en: 'Raising Lambda memory and adding Provisioned Concurrency increases costs further during an unthrottled flood.', id: 'Menaikkan memori Lambda dan menambah Provisioned Concurrency justru makin membesarkan tagihan saat banjir request.' },
      { en: 'S3 Requester Pays applies to S3 bucket downloads, not API Gateway/Lambda request floods.', id: 'S3 Requester Pays hanya berlaku untuk unduhan bucket S3, bukan banjir request API Gateway/Lambda.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['infinite retry loop, firing 50,000 requests per second', 'lonjakan klien bermasalah/bot', 'Pasang API Gateway throttling/Usage Plans + WAF rate-based rule'],
      ['prevents runaway compute and transfer costs', 'kendalikan biaya API & alert dini', 'API Gateway Usage Plans + AWS WAF + AWS Budgets']
    ],
    tip: {
      en: 'Stop runaway API/Lambda bills from retry loops or bots → API Gateway Throttling/Usage Plans + WAF rate-based rules + AWS Budgets.',
      id: 'Cegah tagihan API/Lambda meledak akibat retry loop/bot → API Gateway Throttling/Usage Plans + WAF rate-based rules + AWS Budgets.'
    }
  }
];
