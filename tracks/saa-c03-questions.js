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
  }
];
