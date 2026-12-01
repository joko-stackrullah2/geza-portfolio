import kiteCoffeeImg from '../assets/images/project-kitecoffee.jpg';
import tokoMayakayImg from '../assets/images/project-tokomayakay.jpg';
import ttcImg from '../assets/images/project-ttc.jpg';

export interface HighlightStat {
  value: string;
  label: string;
  detail: string;
}

export interface LiveWebsite {
  name: string;
  domain: string;
  url: string;
  category: string;
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  badge: string;
  iconKey: 'web' | 'backend' | 'support' | 'mobile';
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  employmentType: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
}

export interface EducationItem {
  school: string;
  major: string;
  period: string;
  location: string;
}

export interface DeliveredApp {
  name: string;
  type: string;
  description: string;
  techStack: string[];
  link?: string;
  linkLabel?: string;
  status?: 'Production' | 'Live' | 'Delivered';
}

export interface ClientItem {
  id: string;
  name: string;
  clientType: 'company' | 'brand';
  roleOrIndustry: string;
  collaborationPeriod: string;
  logoInitials: string;
  description: string;
  deliveredApps: DeliveredApp[];
}

export type ProjectCategory = 'web-cms' | 'web-erp' | 'mobile';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  scope: string;
  description: string;
  category: ProjectCategory;
  techStack: string[];
  highlight?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  link?: string;
  linkLabel?: string;
  linkType?: 'web' | 'playstore';
  status: 'Live Website' | 'Play Store' | 'Production' | 'Delivered';
}

export const TTC_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.android_info_pelanggan&pcampaignid=web_share';

export const profileData = {
  shortName: 'Geza Fiqrullah',
  fullName: 'Geza Fiqrullah Alamsyah Vitsu Budi Wardana',
  headline: 'Web Developer, IT Specialist & Android Developer',
  specialties: [
    'WordPress & E-Commerce',
    'ERP Web Systems',
    'Android Development',
    'IT Support & Automation',
  ],
  availability: 'Terbuka untuk Peluang Kerja & Kolaborasi',
  location: 'Malang, Jawa Timur, Indonesia',
  phoneDisplay: '0823-3567-3106',
  phoneRaw: '082335673106',
  whatsappUrl:
    'https://wa.me/6282335673106?text=Halo%20Geza%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.',
  email: 'gezayu@gmail.com',
  summary:
    'Web Developer, IT Specialist, dan Android Developer berpengalaman lebih dari 5 tahun dalam pengembangan website e-commerce (WordPress/Elementor), sistem Web ERP berskala nasional untuk 10+ PDAM (CodeIgniter 3, PHP, SQL Server, React JS), serta aplikasi mobile Android (React Native, Kotlin, Java). Berfokus pada performa web, pemeliharaan sistem, SEO, IT support, serta inovasi digital berbasis AI tools dan workflow automation.',
  liveWebsites: [
    {
      name: 'Kite Coffee & Roastery',
      domain: 'kitecoffee.id',
      url: 'https://kitecoffee.id',
      category: 'E-Commerce Coffee & Roastery',
    },
    {
      name: 'Toko Mayakay',
      domain: 'tokomayakay.com',
      url: 'https://tokomayakay.com',
      category: 'E-Commerce Kesehatan & Nutrisi',
    },
  ] as LiveWebsite[],
};

export const highlightStats: HighlightStat[] = [
  {
    value: '5+ Tahun',
    label: 'Pengalaman Profesional',
    detail: 'Web, ERP, Mobile & IT Specialist',
  },
  {
    value: '10+ PDAM',
    label: 'Klien Nasional ToSS',
    detail: 'Pulau Jawa, Sumatera & Sulawesi',
  },
  {
    value: '10.000+',
    label: 'Unduhan Play Store',
    detail: 'Aplikasi Tugu Tirta Connect (TTC)',
  },
  {
    value: '16+ Sistem',
    label: 'Web, ERP & Mobile',
    detail: 'E-Commerce, Enterprise & Android',
  },
];

export const expertiseData: ExpertiseCategory[] = [
  {
    id: 'web-cms',
    title: 'Web & CMS Development',
    badge: 'Web & E-Commerce',
    iconKey: 'web',
    description:
      'Merancang, membangun, dan mengoptimalkan website e-commerce serta company profile yang responsif, modern, cepat, dan ramah SEO.',
    skills: [
      'WordPress',
      'Elementor',
      'E-Commerce Website',
      'HTML5',
      'CSS3',
      'JavaScript',
      'React JS',
      'Responsive UI/UX',
      'Theme & Plugin Customization',
      'On-Page SEO',
      'Page Speed Optimization',
    ],
  },
  {
    id: 'backend-erp',
    title: 'Backend, ERP & Database',
    badge: 'Enterprise Systems',
    iconKey: 'backend',
    description:
      'Membangun sistem web Enterprise Resource Planning (ERP) berskala nasional, RESTful API, serta perancangan dan integrasi database relasional.',
    skills: [
      'PHP',
      'CodeIgniter 3 (CI 3)',
      'RESTful API',
      'Microsoft SQL Server',
      'MySQL',
      'JSON',
      'Modul ERP HRD',
      'Modul Pelayanan Pelanggan',
      'Modul Inventory & Aset',
    ],
  },
  {
    id: 'maintenance-it',
    title: 'Website Maintenance, IT Support & Inovasi Digital',
    badge: 'Operations & AI',
    iconKey: 'support',
    description:
      'Pemeliharaan rutin website, troubleshooting teknis, penguatan performa & keamanan, integrasi perangkat keras lapangan, hingga otomasi alur kerja.',
    skills: [
      'Website Maintenance',
      'Troubleshooting',
      'Web Performance & Security',
      'IT Support',
      'POS & Printer Thermal',
      'Konfigurasi Server/Lokal',
      'AI Tools',
      'Workflow Automation (n8n)',
      'Telegram Bot',
      'Git',
    ],
  },
  {
    id: 'mobile-android',
    title: 'Mobile Development',
    badge: 'Android & Cross-Platform',
    iconKey: 'mobile',
    description:
      'Pengembangan aplikasi mobile Android lintas platform maupun native untuk mendukung integrasi layanan pelanggan, presensi, dan operasional lapangan.',
    skills: [
      'React Native',
      'Android Studio',
      'Kotlin',
      'Java',
      'Offline-First Sync',
      'Google Maps API',
      'QGIS Spatial Data',
      'Face Recognition',
      'Anti-FakeGPS Security',
      'BCA Payment Gateway API',
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'pdam-malang',
    role: 'Web Developer & IT Specialist (ERP & Mobile Systems)',
    company: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
    location: 'Sawojajar, Kota Malang',
    period: 'Juli 2021 – Sekarang',
    employmentType: 'Full-Time',
    isCurrent: true,
    summary:
      'Merancang, membangun, dan memelihara aplikasi web ERP berbasis CodeIgniter 3, RESTful API, dan Microsoft SQL Server, serta memberikan dukungan teknis IT (troubleshooting, maintenance, dan integrasi data) bagi operasional internal PDAM Malang maupun klien eksternal unit bisnis ToSS (10+ PDAM di Pulau Jawa, Sumatera, dan Sulawesi).',
    highlights: [
      'Web ERP Terpadu (CodeIgniter 3 untuk 10+ PDAM ToSS): Membangun modul HRD (Kehadiran, E-Office, KPI), Pelayanan Pelanggan (Work Order, Buka Tutup Segel, Pasang Baru), dan Inventory (Manajemen Aset & Gudang).',
      'Aplikasi Mobile Internal (React Native): Mengembangkan Tugu Tirta Connect / TTC (10.000+ unduhan Play Store), survei Potensi Pelanggan (QGIS & Google Maps), dan Buku Tamu Digital (Tablet Lobby Direksi).',
      'Ekosistem Mobile ERP ToSS (8 Aplikasi Lapangan): Presensi (Face Recognition, Geofencing, Anti-FakeGPS), Pencatatan Meter (Offline-First), Penagihan D2D (Handphone POS & Printer Thermal), Work Order, Buka Tutup Segel, Pasang Baru, E-Office Paperless, dan Manajemen Aset.',
    ],
    techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API', 'React Native', 'QGIS', 'IT Support'],
  },
  {
    id: 'freelance-ecommerce',
    role: 'Web & WordPress Developer (E-Commerce & Website)',
    company: 'Proyek E-Commerce & Website Komersial (Freelance)',
    location: 'Malang, Indonesia',
    period: 'Saat Ini',
    employmentType: 'Freelance',
    isCurrent: true,
    summary:
      'Merancang, membangun, menata ulang antarmuka, dan melakukan pemeliharaan rutin website e-commerce komersial menggunakan WordPress dan Elementor dengan standar mobile-friendly, kecepatan akses tinggi, dan SEO.',
    highlights: [
      'Kite Coffee & Roastery (kitecoffee.id): Membangun katalog produk kopi, profil perusahaan, UI/UX responsif, kustomisasi tema/plugin, kompresi aset visual, optimasi page speed, serta penerapan on-page SEO.',
      'Toko Mayakay (tokomayakay.com): Mengembangkan dan menata ulang antarmuka e-commerce produk kesehatan & nutrisi, landing page modern, website maintenance rutin, optimasi performa, dan integrasi alur penjualan online.',
    ],
    techStack: ['WordPress', 'Elementor', 'E-Commerce', 'On-Page SEO', 'Page Speed', 'Website Maintenance'],
  },
  {
    id: 'vividi',
    role: 'Android Developer',
    company: 'PT Vividi Transindo Utama',
    location: 'Blimbing, Kota Malang',
    period: 'Juli 2020 – Desember 2020',
    employmentType: 'Full-Time',
    summary:
      'Membangun aplikasi Android native untuk layanan pemesanan travel dan reservasi hotel secara end-to-end dan real-time berkolaborasi bersama tim Backend.',
    highlights: [
      'Mengembangkan aplikasi Vividi (Travel & Hotel Booking) menggunakan Kotlin dan Android Studio terintegrasi dengan backend MySQL.',
      'Mengintegrasikan Payment Gateway API resmi Bank BCA untuk validasi transaksi pembayaran otomatis.',
    ],
    techStack: ['Kotlin', 'Android Studio', 'REST API', 'MySQL', 'Bank BCA Payment API'],
  },
  {
    id: 'hummasoft',
    role: 'Web Backend & Android Developer Intern (Magang)',
    company: 'PT Hummasoft Teknologi',
    location: 'Karangploso, Malang',
    period: 'Januari 2018 – Juli 2018',
    employmentType: 'Internship',
    summary:
      'Merancang layanan REST API backend dan membangun aplikasi Android native untuk produk rekomendasi destinasi wisata PapaAntar.',
    highlights: [
      'REST API & Database PapaAntar: Merancang layanan API berbasis CodeIgniter 3 dan database MySQL untuk data destinasi wisata, ulasan pengguna, dan harga tiket.',
      'Aplikasi Wisata PapaAntar: Membangun aplikasi Android native (Java) dengan rekomendasi destinasi wisata berdasarkan radius jarak terdekat, ulasan terbaik, dan rincian harga tiket masuk.',
    ],
    techStack: ['CodeIgniter 3', 'MySQL', 'REST API', 'Java', 'Android Studio'],
  },
];

export const educationData: EducationItem[] = [
  {
    school: 'SMKN 8 Kota Malang',
    major: 'Jurusan Rekayasa Perangkat Lunak (RPL)',
    period: 'Januari 2017 – Desember 2019',
    location: 'Kota Malang, Jawa Timur',
  },
];

export const clientsData: ClientItem[] = [
  {
    id: 'pdam-toss',
    name: 'PERUMDA Air Minum Tugu Tirta & 10+ PDAM (Unit Bisnis ToSS)',
    clientType: 'company',
    roleOrIndustry: 'Utilitas Air Bersih & Enterprise ERP Nasional',
    collaborationPeriod: 'Juli 2021 – Sekarang',
    logoInitials: 'PDAM',
    description:
      'Pengembangan dan pemeliharaan sistem Web ERP terpadu serta ekosistem aplikasi mobile untuk operasional internal PERUMDA Tugu Tirta Kota Malang dan lebih dari 10 klien PDAM di Pulau Jawa, Sumatera, dan Sulawesi.',
    deliveredApps: [
      {
        name: '3 Modul Web ERP Terpadu ToSS',
        type: 'Web ERP Platform (10+ PDAM)',
        description:
          'Sistem web ERP mencakup modul HRD (Kehadiran, E-Office, KPI), Pelayanan Pelanggan (Work Order, Buka Tutup Segel, Pasang Baru), serta Inventory (Manajemen Aset & Gudang).',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
        status: 'Production',
      },
      {
        name: 'Tugu Tirta Connect (TTC) & Aplikasi Internal PDAM',
        type: 'Mobile App (10.000+ Unduhan) & Tablet',
        description:
          'Aplikasi layanan pelanggan di Google Play Store, aplikasi survei Potensi Pelanggan berbasis data spasial QGIS & Google Maps, serta Buku Tamu Digital di lobi direksi.',
        techStack: ['React Native', 'QGIS', 'Google Maps API', 'REST API'],
        link: TTC_PLAY_STORE_URL,
        linkLabel: 'Play Store',
        status: 'Production',
      },
      {
        name: 'Ekosistem Mobile ERP Lapangan ToSS (8 Aplikasi)',
        type: 'Android Mobile Suite (10+ PDAM)',
        description:
          'Presensi (Face Recognition & Anti-FakeGPS), Pencatatan Meter Offline-First, Penagihan D2D (POS & Printer Thermal), Work Order, Buka Tutup Segel, Pasbar, E-Office Paperless, dan Manajemen Aset.',
        techStack: ['React Native', 'Offline-First', 'Face Recognition', 'POS Thermal'],
        status: 'Production',
      },
    ],
  },
  {
    id: 'kite-coffee',
    name: 'Kite Coffee & Roastery',
    clientType: 'brand',
    roleOrIndustry: 'Coffee Shop & Roastery E-Commerce',
    collaborationPeriod: 'Saat Ini (Freelance)',
    logoInitials: 'KC',
    description:
      'Perancangan, pembangunan, dan pemeliharaan website e-commerce komersial untuk brand coffee shop & roastery dengan fokus performa akses dan trafik organik.',
    deliveredApps: [
      {
        name: 'Website E-Commerce kitecoffee.id',
        type: 'WordPress E-Commerce & Company Profile',
        description:
          'Katalog produk kopi, profil perusahaan, UI/UX responsif (mobile-friendly), kustomisasi tema/plugin, kompresi aset visual, optimasi page speed, dan on-page SEO.',
        techStack: ['WordPress', 'Elementor', 'E-Commerce', 'SEO', 'Page Speed'],
        link: 'https://kitecoffee.id',
        linkLabel: 'Kunjungi',
        status: 'Live',
      },
    ],
  },
  {
    id: 'toko-mayakay',
    name: 'Toko Mayakay',
    clientType: 'brand',
    roleOrIndustry: 'Health & Nutrition E-Commerce',
    collaborationPeriod: 'Saat Ini (Freelance)',
    logoInitials: 'TM',
    description:
      'Pengembangan ulang antarmuka, optimasi performa, dan maintenance rutin untuk website e-commerce produk kesehatan dan nutrisi.',
    deliveredApps: [
      {
        name: 'Website E-Commerce tokomayakay.com',
        type: 'WordPress & Elementor E-Commerce',
        description:
          'Redesain landing page dan etalase produk modern yang mobile-friendly, pemeliharaan rutin (website maintenance), optimasi kecepatan, serta dukungan integrasi alur penjualan online.',
        techStack: ['WordPress', 'Elementor', 'Responsive UI/UX', 'Website Maintenance'],
        link: 'https://tokomayakay.com',
        linkLabel: 'Kunjungi',
        status: 'Live',
      },
    ],
  },
  {
    id: 'vividi',
    name: 'PT Vividi Transindo Utama',
    clientType: 'company',
    roleOrIndustry: 'Travel, Transportasi & Perhotelan',
    collaborationPeriod: 'Juli 2020 – Desember 2020',
    logoInitials: 'VTU',
    description:
      'Pengembangan aplikasi Android native untuk layanan pemesanan tiket travel dan reservasi hotel secara real-time dengan validasi pembayaran otomatis.',
    deliveredApps: [
      {
        name: 'Aplikasi Vividi (Travel & Hotel Booking)',
        type: 'Native Android App (Kotlin)',
        description:
          'Pemesanan travel dan reservasi hotel end-to-end terintegrasi dengan backend MySQL serta Payment Gateway API resmi Bank BCA.',
        techStack: ['Kotlin', 'Android Studio', 'MySQL', 'Bank BCA Payment API'],
        status: 'Delivered',
      },
    ],
  },
  {
    id: 'hummasoft',
    name: 'PT Hummasoft Teknologi',
    clientType: 'company',
    roleOrIndustry: 'Software House & Digital Agency',
    collaborationPeriod: 'Januari 2018 – Juli 2018',
    logoInitials: 'HT',
    description:
      'Kolaborasi pengembangan layanan backend API dan aplikasi mobile Android untuk produk rekomendasi destinasi wisata.',
    deliveredApps: [
      {
        name: 'Platform Wisata PapaAntar (REST API & Android)',
        type: 'Backend API + Native Android App',
        description:
          'Layanan REST API CodeIgniter 3 & MySQL serta aplikasi Android native (Java) untuk rekomendasi destinasi wisata berdasarkan radius terdekat, ulasan terbaik, dan harga tiket.',
        techStack: ['CodeIgniter 3', 'MySQL', 'Java', 'Android Studio'],
        status: 'Delivered',
      },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  // FLAGSHIP LIVE & PLAY STORE PROJECTS (Top Row)
  {
    id: 'kitecoffee',
    title: 'Website E-Commerce Kite Coffee & Roastery',
    client: 'Kite Coffee & Roastery',
    scope: 'WordPress & E-Commerce',
    description:
      'Website e-commerce dan profil perusahaan brand coffee shop & roastery lengkap dengan katalog produk kopi, UI/UX mobile-friendly, kustomisasi tema/plugin, kompresi visual, optimasi page speed, dan SEO organik.',
    category: 'web-cms',
    techStack: ['WordPress', 'E-Commerce', 'Responsive UI/UX', 'On-Page SEO', 'Page Speed'],
    highlight: 'Live Website',
    image: kiteCoffeeImg,
    imageAlt: 'Tampilan Website E-Commerce Kite Coffee & Roastery (kitecoffee.id)',
    imageFit: 'cover',
    link: 'https://kitecoffee.id',
    linkLabel: 'Kunjungi Website',
    linkType: 'web',
    status: 'Live Website',
  },
  {
    id: 'tokomayakay',
    title: 'Website E-Commerce Toko Mayakay',
    client: 'Toko Mayakay',
    scope: 'WordPress & Elementor',
    description:
      'Pengembangan dan penataan ulang antarmuka e-commerce produk kesehatan & nutrisi menggunakan WordPress & Elementor, mencakup landing page modern, etalase produk mobile-friendly, maintenance rutin, dan alur penjualan online.',
    category: 'web-cms',
    techStack: ['WordPress', 'Elementor', 'E-Commerce', 'Website Maintenance', 'Performance'],
    highlight: 'Live Website',
    image: tokoMayakayImg,
    imageAlt: 'Tampilan Website E-Commerce Toko Mayakay (tokomayakay.com)',
    imageFit: 'cover',
    link: 'https://tokomayakay.com',
    linkLabel: 'Kunjungi Website',
    linkType: 'web',
    status: 'Live Website',
  },
  {
    id: 'tugu-tirta-connect',
    title: 'Tugu Tirta Connect (TTC)',
    client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
    scope: 'Mobile Customer App',
    description:
      'Aplikasi layanan pelanggan resmi PDAM Kota Malang di Google Play Store untuk cek tagihan air, pembayaran online, pendaftaran pasang baru, pengaduan keluhan, berita edukasi, dan notifikasi gangguan layanan.',
    category: 'mobile',
    techStack: ['React Native', 'Android', 'RESTful API', 'Push Notification'],
    highlight: '10.000+ Unduhan',
    image: ttcImg,
    imageAlt: 'Tampilan Aplikasi Mobile Tugu Tirta Connect (TTC)',
    imageFit: 'contain',
    imageBg: 'linear-gradient(160deg, #0046a5 0%, #002e73 100%)',
    link: TTC_PLAY_STORE_URL,
    linkLabel: 'Lihat di Google Play Store',
    linkType: 'playstore',
    status: 'Play Store',
  },

  // WEB ERP & BACKEND API
  {
    id: 'erp-hrd',
    title: 'Aplikasi ERP Terpadu HRD (Kehadiran, E-Office & KPI)',
    client: 'Unit Bisnis ToSS — 10+ PDAM Nasional',
    scope: 'Web ERP System',
    description:
      'Sistem manajemen SDM berbasis web yang mencakup pengelolaan database kepegawaian, pemantauan kehadiran & jadwal shift, persuratan digital internal (E-Office), hingga penilaian kinerja pegawai berbasis KPI.',
    category: 'web-erp',
    techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
    highlight: '10+ PDAM',
    status: 'Production',
  },
  {
    id: 'erp-pelayanan',
    title: 'Aplikasi ERP Terpadu Pelayanan Pelanggan',
    client: 'Unit Bisnis ToSS — 10+ PDAM Nasional',
    scope: 'Web ERP System',
    description:
      'Aplikasi web operasional pelayanan pelanggan untuk manajemen penugasan Work Order (WO), penerbitan Surat Perintah Kerja (SPK) buka/tutup segel meter air, serta proses pendaftaran hingga realisasi Pasang Baru (Pasbar).',
    category: 'web-erp',
    techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
    highlight: '10+ PDAM',
    status: 'Production',
  },
  {
    id: 'erp-inventory',
    title: 'Aplikasi ERP Terpadu Inventory (Aset & Gudang)',
    client: 'Unit Bisnis ToSS — 10+ PDAM Nasional',
    scope: 'Web ERP System',
    description:
      'Sistem web pengelolaan gudang, pencatatan keluar-masuk stok material, serta manajemen siklus pemeliharaan aset perusahaan secara insidentil maupun preventif.',
    category: 'web-erp',
    techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'JSON'],
    highlight: '10+ PDAM',
    status: 'Production',
  },
  {
    id: 'papaantar-api',
    title: 'REST API & Database PapaAntar',
    client: 'PT Hummasoft Teknologi',
    scope: 'Backend REST API',
    description:
      'Perancangan dan pembangunan layanan REST API berbasis CodeIgniter 3 dan database MySQL untuk manajemen data destinasi wisata, ulasan pengguna, dan informasi harga tiket.',
    category: 'web-erp',
    techStack: ['CodeIgniter 3', 'PHP', 'MySQL', 'RESTful API'],
    status: 'Delivered',
  },

  // MOBILE ANDROID (Internal PDAM, ToSS & Native)
  {
    id: 'potensi-pelanggan',
    title: 'Potensi Pelanggan (QGIS & Google Maps)',
    client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
    scope: 'Spatial Field Survey App',
    description:
      'Aplikasi survei lapangan untuk bagian Hubungan Pelanggan (Hublang) berbasis data spasial QGIS dan Google Maps guna memetakan masyarakat yang belum berlangganan PDAM.',
    category: 'mobile',
    techStack: ['React Native', 'QGIS Spatial Data', 'Google Maps API'],
    status: 'Production',
  },
  {
    id: 'buku-tamu-digital',
    title: 'Buku Tamu Digital (Tablet Lobby)',
    client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
    scope: 'Tablet Lobby Application',
    description:
      'Aplikasi berbasis tablet di lobi kantor untuk pencatatan data kunjungan tamu secara real-time bagi Kesekretariatan Direksi.',
    category: 'mobile',
    techStack: ['React Native', 'Tablet UI', 'RESTful API'],
    status: 'Production',
  },
  {
    id: 'toss-presensi',
    title: 'Presensi & Kehadiran Mobile',
    client: 'Ekosistem Mobile ERP ToSS (10+ PDAM)',
    scope: 'HR Mobile System',
    description:
      'Sistem presensi mobile dilengkapi Face Recognition, Geofencing radius lokasi Google Maps, manajemen shift, pengajuan izin/cuti, dan keamanan anti-FakeGPS.',
    category: 'mobile',
    techStack: ['React Native', 'Face Recognition', 'Google Maps', 'Anti-FakeGPS'],
    highlight: '10+ PDAM',
    status: 'Production',
  },
  {
    id: 'toss-catat-meter',
    title: 'Pencatatan Meter Air (Offline-First)',
    client: 'Ekosistem Mobile ERP ToSS (10+ PDAM)',
    scope: 'Field Utility App',
    description:
      'Aplikasi pencatatan pemakaian air berbasis jadwal ABM dengan pelacakan GPS petugas, bukti foto meteran, dan sinkronisasi otomatis Mode Offline.',
    category: 'mobile',
    techStack: ['React Native', 'Offline-First Sync', 'GPS Tracking', 'Camera'],
    highlight: '10+ PDAM',
    status: 'Production',
  },
  {
    id: 'toss-d2d',
    title: 'Penagihan Door to Door (D2D)',
    client: 'Ekosistem Mobile ERP ToSS (10+ PDAM)',
    scope: 'Mobile POS & Billing',
    description:
      'Aplikasi penagihan lapangan terintegrasi dengan Handphone POS dan Printer Thermal untuk mencetak struk pembayaran pelanggan langsung di lokasi.',
    category: 'mobile',
    techStack: ['React Native', 'Handphone POS', 'Printer Thermal', 'REST API'],
    highlight: '10+ PDAM',
    status: 'Production',
  },
  {
    id: 'toss-field-ops',
    title: 'Work Order, Buka Tutup Segel & Pasang Baru',
    client: 'Ekosistem Mobile ERP ToSS (10+ PDAM)',
    scope: 'Field Operations Suite',
    description:
      'Rangkaian 3 aplikasi lapangan: pelacakan instruksi Work Order (WO) real-time, eksekusi SPK otomatis Buka Tutup Segel meter menunggak/lunas, serta pendataan, pemetaan titik, & RAB Pasang Baru (Pasbar).',
    category: 'mobile',
    techStack: ['React Native', 'GPS Mapping', 'SPK Workflow', 'REST API'],
    highlight: '3 Modul Mobile',
    status: 'Production',
  },
  {
    id: 'toss-eoffice-aset',
    title: 'E-Office Paperless & Manajemen Aset Mobile',
    client: 'Ekosistem Mobile ERP ToSS (10+ PDAM)',
    scope: 'Enterprise Mobility',
    description:
      'Sistem persuratan digital mobile (surat masuk/keluar, disposisi, arsip elektronik) serta aplikasi pemeliharaan aset lapangan untuk maintenance insidentil (order web) dan preventif (SPK otomatis).',
    category: 'mobile',
    techStack: ['React Native', 'E-Office', 'Asset Maintenance', 'REST API'],
    highlight: '2 Modul Mobile',
    status: 'Production',
  },
  {
    id: 'vividi-app',
    title: 'Aplikasi Vividi (Travel & Hotel Booking)',
    client: 'PT Vividi Transindo Utama',
    scope: 'Native Android (Kotlin)',
    description:
      'Aplikasi Android native untuk pemesanan travel dan reservasi hotel end-to-end secara real-time bersama tim Backend MySQL, terintegrasi Payment Gateway API resmi Bank BCA.',
    category: 'mobile',
    techStack: ['Kotlin', 'Android Studio', 'MySQL API', 'Bank BCA Payment API'],
    status: 'Delivered',
  },
  {
    id: 'papaantar-app',
    title: 'Aplikasi Wisata PapaAntar',
    client: 'PT Hummasoft Teknologi',
    scope: 'Native Android (Java)',
    description:
      'Aplikasi Android native untuk rekomendasi destinasi wisata berdasarkan radius jarak terdekat, ulasan terbaik, dan rincian harga tiket masuk.',
    category: 'mobile',
    techStack: ['Java', 'Android Studio', 'Location Radius', 'REST API'],
    status: 'Delivered',
  },
];
