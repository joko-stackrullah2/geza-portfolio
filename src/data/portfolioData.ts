import kiteCoffeeImg from '../assets/images/project-kitecoffee.jpg';
import tokoMayakayImg from '../assets/images/project-tokomayakay.jpg';
import ttcImg from '../assets/images/project-ttc.jpg';
import { Language } from '../context/LanguageContext';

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

export type SkillIconKey =
  | 'php'
  | 'codeigniter'
  | 'react'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'wordpress'
  | 'elementor'
  | 'rest-api'
  | 'erp'
  | 'react-native'
  | 'kotlin'
  | 'java'
  | 'android-studio'
  | 'qgis'
  | 'sql-server'
  | 'mysql'
  | 'claude-code'
  | 'antigravity'
  | 'git'
  | 'seo';

export interface SkillBadgeItem {
  name: string;
  icon: SkillIconKey;
}

export interface ExpertiseCategory {
  id: string;
  label: string;
  skills: SkillBadgeItem[];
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

export interface ClientPartnerGroup {
  id: string;
  label: string;
  badge: string;
  tone: 'internal' | 'external';
  description: string;
  partners: string[];
}

export interface ClientItem {
  id: string;
  name: string;
  clientType: 'company' | 'brand';
  roleOrIndustry: string;
  collaborationPeriod: string;
  logoInitials: string;
  isFeatured?: boolean;
  partnerGroups?: ClientPartnerGroup[];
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
  statusLabel: string;
}

export interface ProfileData {
  shortName: string;
  fullName: string;
  headline: string;
  specialties: string[];
  availability: string;
  location: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
  email: string;
  cv: {
    filePath: string;
    fileName: string;
    label: string;
    formatNote: string;
  };
  summary: string;
  liveWebsites: LiveWebsite[];
}

export interface PortfolioContent {
  profileData: ProfileData;
  highlightStats: HighlightStat[];
  expertiseData: ExpertiseCategory[];
  experienceData: ExperienceItem[];
  educationData: EducationItem[];
  clientsData: ClientItem[];
  projectsData: ProjectItem[];
}

export const TTC_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.android_info_pelanggan&pcampaignid=web_share';

export const CV_FILE_NAME = 'CV-Geza-Fiqrullah.pdf';
export const CV_FILE_PATH = `${process.env.PUBLIC_URL || ''}/${CV_FILE_NAME}`;

const sharedExpertiseSkills: ExpertiseCategory[] = [
  {
    id: 'web',
    label: 'WEB',
    skills: [
      { name: 'PHP', icon: 'php' },
      { name: 'CodeIgniter 3', icon: 'codeigniter' },
      { name: 'React JS', icon: 'react' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'Elementor', icon: 'elementor' },
      { name: 'RESTful API', icon: 'rest-api' },
      { name: 'ERP Web Systems', icon: 'erp' },
    ],
  },
  {
    id: 'mobile',
    label: 'MOBILE',
    skills: [
      { name: 'React Native', icon: 'react-native' },
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Java', icon: 'java' },
      { name: 'Android Studio', icon: 'android-studio' },
      { name: 'QGIS', icon: 'qgis' },
    ],
  },
  {
    id: 'database',
    label: 'DATABASE',
    skills: [
      { name: 'Microsoft SQL Server', icon: 'sql-server' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    id: 'others',
    label: 'AI & TOOLS',
    skills: [
      { name: 'Claude Code', icon: 'claude-code' },
      { name: 'Google Antigravity', icon: 'antigravity' },
      { name: 'Git', icon: 'git' },
      { name: 'SEO & Page Speed', icon: 'seo' },
    ],
  },
];

const TOSS_EXTERNAL_PARTNERS = [
  'PDAM Boyolali',
  'PT PP',
  'PDAM Lumajang',
  'PDAM Bangkalan',
  'PDAM Sampang',
  'PDAM Blitar',
  'PDAM Lematang Lahat',
  'PDAM OKI',
  'PDAM Palembang',
  'PDAM PALI',
  'PDAM Palopo',
];

export const portfolioContentByLanguage: Record<Language, PortfolioContent> = {
  en: {
    profileData: {
      shortName: 'Geza Fiqrullah',
      fullName: 'Geza Fiqrullah Alamsyah Vitsu Budi Wardana',
      headline: 'Web Developer, IT Specialist & Android Developer',
      specialties: [
        'WordPress & E-Commerce',
        'ERP Web Systems',
        'Android Development',
        'IT Support & Automation',
      ],
      availability: 'Open to Career & Collaboration Opportunities',
      location: 'Malang, East Java, Indonesia',
      phoneDisplay: '0823-3567-3106',
      phoneRaw: '082335673106',
      whatsappUrl:
        'https://wa.me/6282335673106?text=Hello%20Geza%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20potential%20opportunity.',
      email: 'gezayu@gmail.com',
      cv: {
        filePath: CV_FILE_PATH,
        fileName: CV_FILE_NAME,
        label: 'Download CV',
        formatNote: 'PDF • 2 Pages • Ready to Download',
      },
      summary:
        'Web Developer, IT Specialist, and Android Developer with over 5 years of professional experience building commercial e-commerce websites (WordPress/Elementor), nationwide Web ERP systems serving 10+ regional water utilities (CodeIgniter 3, PHP, Microsoft SQL Server, React JS), and integrated Android mobile applications (React Native, Kotlin, Java). Focused on web performance, system reliability, SEO, technical IT operations, and digital innovation leveraging AI-assisted tooling and workflow automation.',
      liveWebsites: [
        {
          name: 'Kite Coffee & Roastery',
          domain: 'kitecoffee.id',
          url: 'https://kitecoffee.id',
          category: 'Coffee & Roastery E-Commerce',
        },
        {
          name: 'Toko Mayakay',
          domain: 'tokomayakay.com',
          url: 'https://tokomayakay.com',
          category: 'Health & Nutrition E-Commerce',
        },
      ],
    },
    highlightStats: [
      {
        value: '5+ Years',
        label: 'Professional Experience',
        detail: 'Web, ERP, Mobile & IT Specialist',
      },
      {
        value: '10+ PDAMs',
        label: 'Nationwide ToSS Clients',
        detail: 'Java, Sumatra & Sulawesi',
      },
      {
        value: '10,000+',
        label: 'Play Store Downloads',
        detail: 'Tugu Tirta Connect (TTC) App',
      },
      {
        value: '16+ Systems',
        label: 'Web, ERP & Mobile',
        detail: 'E-Commerce, Enterprise & Android',
      },
    ],
    expertiseData: sharedExpertiseSkills,
    experienceData: [
      {
        id: 'pdam-malang',
        role: 'Web Developer & IT Specialist (ERP & Mobile Systems)',
        company: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        location: 'Sawojajar, Malang',
        period: 'July 2021 – Present',
        employmentType: 'Full-Time',
        isCurrent: true,
        summary:
          'Architected, developed, and maintained enterprise Web ERP systems built on CodeIgniter 3, RESTful APIs, and Microsoft SQL Server, while providing comprehensive IT operations support (troubleshooting, maintenance, and data integration) for both internal PERUMDA operations and external ToSS business unit clients (10+ regional water utilities across Java, Sumatra, and Sulawesi).',
        highlights: [
          'Integrated Web ERP Suite (CodeIgniter 3 for 10+ ToSS PDAMs): Engineered HR Management (Attendance, E-Office, KPI), Customer Service (Work Orders, Meter Sealing, New Connections), and Inventory (Asset & Warehouse Management) modules.',
          'Internal Mobile Applications (React Native): Developed Tugu Tirta Connect / TTC (10,000+ Play Store downloads), Potential Customer Field Survey (QGIS & Google Maps), and the Executive Lobby Digital Guestbook tablet application.',
          'ToSS Field Mobile ERP Ecosystem (8 Production Apps): Built Attendance (Face Recognition, Geofencing, Anti-FakeGPS), Offline-First Water Meter Reading, Door-to-Door Billing (Mobile POS & Thermal Printer), Work Orders, Meter Sealing, New Connections, Paperless E-Office, and Asset Maintenance.',
        ],
        techStack: [
          'CodeIgniter 3',
          'PHP',
          'SQL Server',
          'RESTful API',
          'React Native',
          'QGIS',
          'IT Support',
        ],
      },
      {
        id: 'freelance-ecommerce',
        role: 'Web & WordPress Developer (E-Commerce & Websites)',
        company: 'Commercial E-Commerce & Website Projects (Freelance)',
        location: 'Malang, Indonesia',
        period: 'Ongoing',
        employmentType: 'Freelance',
        isCurrent: true,
        summary:
          'Designed, developed, redesigned user interfaces, and conducted ongoing maintenance for commercial WordPress and Elementor e-commerce websites adhering to mobile-first responsiveness, high loading speeds, and on-page SEO standards.',
        highlights: [
          'Kite Coffee & Roastery (kitecoffee.id): Built a complete coffee catalog and corporate profile featuring responsive UI/UX, theme and plugin customization, visual asset compression, page speed optimization, and organic on-page SEO.',
          'Toko Mayakay (tokomayakay.com): Redesigned and engineered a health and nutrition e-commerce storefront with modern landing pages, scheduled website maintenance, performance tuning, and streamlined online order workflows.',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'E-Commerce',
          'On-Page SEO',
          'Page Speed',
          'Website Maintenance',
        ],
      },
      {
        id: 'vividi',
        role: 'Android Developer',
        company: 'PT Vividi Transindo Utama',
        location: 'Blimbing, Malang',
        period: 'July 2020 – December 2020',
        employmentType: 'Full-Time',
        summary:
          'Developed a native Android application enabling end-to-end, real-time travel booking and hotel reservations in close collaboration with the backend engineering team.',
        highlights: [
          'Engineered the Vividi Travel & Hotel Booking Android application using Kotlin and Android Studio integrated with a MySQL backend.',
          'Integrated the official Bank BCA Payment Gateway API to automate real-time payment verification and transaction reconciliation.',
        ],
        techStack: [
          'Kotlin',
          'Android Studio',
          'REST API',
          'MySQL',
          'Bank BCA Payment API',
        ],
      },
      {
        id: 'hummasoft',
        role: 'Web Backend & Android Developer Intern',
        company: 'PT Hummasoft Teknologi',
        location: 'Karangploso, Malang',
        period: 'January 2018 – July 2018',
        employmentType: 'Internship',
        summary:
          'Designed backend REST API services and built a native Android application for the PapaAntar tourism recommendation platform.',
        highlights: [
          'PapaAntar REST API & Database: Built CodeIgniter 3 REST API endpoints and a MySQL schema managing destination profiles, user reviews, and ticket pricing.',
          'PapaAntar Tourism App: Developed a native Android application (Java) providing destination recommendations sorted by proximity radius, top ratings, and admission pricing.',
        ],
        techStack: ['CodeIgniter 3', 'MySQL', 'REST API', 'Java', 'Android Studio'],
      },
    ],
    educationData: [
      {
        school: 'SMKN 8 Kota Malang',
        major: 'Software Engineering (Rekayasa Perangkat Lunak)',
        period: 'January 2017 – December 2019',
        location: 'Malang, East Java, Indonesia',
      },
    ],
    clientsData: [
      {
        id: 'pdam-toss',
        name: 'PERUMDA Air Minum Tugu Tirta & 10+ PDAMs (ToSS Business Unit)',
        clientType: 'company',
        roleOrIndustry: 'Clean Water Utility & Nationwide Enterprise ERP',
        collaborationPeriod: 'July 2021 – Present',
        logoInitials: 'PDAM',
        isFeatured: true,
        partnerGroups: [
          {
            id: 'internal',
            label: 'Internal (Primary Institution)',
            badge: '1 Institution',
            tone: 'internal',
            description:
              'Internal scope at my current organization supporting daily enterprise operations and public customer services.',
            partners: ['PERUMDA Air Minum Tugu Tirta Kota Malang'],
          },
          {
            id: 'external',
            label: 'External — ToSS Program (Total System Solution)',
            badge: '11 Partners',
            tone: 'external',
            description:
              'The ToSS (Total System Solution) partnership program led by PERUMDA Air Minum Tugu Tirta Kota Malang to assist regional water utilities (PDAMs) and partner institutions in enterprise ERP development.',
            partners: TOSS_EXTERNAL_PARTNERS,
          },
        ],
      },
      {
        id: 'kite-coffee',
        name: 'Kite Coffee & Roastery',
        clientType: 'brand',
        roleOrIndustry: 'Coffee Shop & Roastery E-Commerce',
        collaborationPeriod: 'Ongoing (Freelance)',
        logoInitials: 'KC',
      },
      {
        id: 'toko-mayakay',
        name: 'Toko Mayakay',
        clientType: 'brand',
        roleOrIndustry: 'Health & Nutrition E-Commerce',
        collaborationPeriod: 'Ongoing (Freelance)',
        logoInitials: 'TM',
      },
      {
        id: 'vividi',
        name: 'PT Vividi Transindo Utama',
        clientType: 'company',
        roleOrIndustry: 'Travel, Transportation & Hospitality',
        collaborationPeriod: 'July 2020 – December 2020',
        logoInitials: 'VTU',
      },
      {
        id: 'hummasoft',
        name: 'PT Hummasoft Teknologi',
        clientType: 'company',
        roleOrIndustry: 'Software House & Digital Agency',
        collaborationPeriod: 'January 2018 – July 2018',
        logoInitials: 'HT',
      },
    ],
    projectsData: [
      {
        id: 'kitecoffee',
        title: 'Kite Coffee & Roastery E-Commerce Website',
        client: 'Kite Coffee & Roastery',
        scope: 'WordPress & E-Commerce',
        description:
          'Commercial e-commerce platform and corporate profile for a coffee shop and roastery brand, featuring a full product catalog, responsive mobile UI/UX, custom theme/plugin tailoring, media optimization, page speed tuning, and organic SEO.',
        category: 'web-cms',
        techStack: [
          'WordPress',
          'E-Commerce',
          'Responsive UI/UX',
          'On-Page SEO',
          'Page Speed',
        ],
        highlight: 'Live Website',
        image: kiteCoffeeImg,
        imageAlt: 'Preview of Kite Coffee & Roastery E-Commerce Website (kitecoffee.id)',
        imageFit: 'cover',
        link: 'https://kitecoffee.id',
        linkLabel: 'Visit Website',
        linkType: 'web',
        status: 'Live Website',
        statusLabel: 'Live Website',
      },
      {
        id: 'tokomayakay',
        title: 'Toko Mayakay E-Commerce Website',
        client: 'Toko Mayakay',
        scope: 'WordPress & Elementor',
        description:
          'Interface redesign and engineering for a health and nutrition e-commerce platform using WordPress and Elementor, encompassing modern landing pages, responsive product showcases, scheduled maintenance, and online purchasing workflows.',
        category: 'web-cms',
        techStack: [
          'WordPress',
          'Elementor',
          'E-Commerce',
          'Website Maintenance',
          'Performance',
        ],
        highlight: 'Live Website',
        image: tokoMayakayImg,
        imageAlt: 'Preview of Toko Mayakay E-Commerce Website (tokomayakay.com)',
        imageFit: 'cover',
        link: 'https://tokomayakay.com',
        linkLabel: 'Visit Website',
        linkType: 'web',
        status: 'Live Website',
        statusLabel: 'Live Website',
      },
      {
        id: 'tugu-tirta-connect',
        title: 'Tugu Tirta Connect (TTC)',
        client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        scope: 'Mobile Customer App',
        description:
          'Official public customer service application for PDAM Kota Malang on Google Play Store, providing water bill inquiries, online payment access, new connection registration, complaint reporting, educational news, and service disruption alerts.',
        category: 'mobile',
        techStack: ['React Native', 'Android', 'RESTful API', 'Push Notification'],
        highlight: '10,000+ Downloads',
        image: ttcImg,
        imageAlt: 'Preview of Tugu Tirta Connect (TTC) Mobile Application',
        imageFit: 'contain',
        imageBg: 'linear-gradient(160deg, #0046a5 0%, #002e73 100%)',
        link: TTC_PLAY_STORE_URL,
        linkLabel: 'View on Google Play Store',
        linkType: 'playstore',
        status: 'Play Store',
        statusLabel: 'Play Store',
      },
      {
        id: 'erp-hrd',
        title: 'Integrated HRD ERP Application (Attendance, E-Office & KPI)',
        client: 'ToSS Business Unit — 10+ Nationwide PDAMs',
        scope: 'Web ERP System',
        description:
          'Web-based human resource management platform covering employee master databases, attendance and shift scheduling, digital internal correspondence (E-Office), and KPI-driven performance appraisal.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
        highlight: '10+ PDAMs',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'erp-pelayanan',
        title: 'Integrated Customer Service ERP Application',
        client: 'ToSS Business Unit — 10+ Nationwide PDAMs',
        scope: 'Web ERP System',
        description:
          'Operational web system for customer service departments managing Work Order (WO) dispatching, automated work permits (SPK) for water meter sealing/unsealing, and end-to-end New Connection (Pasbar) workflows.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
        highlight: '10+ PDAMs',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'erp-inventory',
        title: 'Integrated Inventory ERP Application (Assets & Warehouse)',
        client: 'ToSS Business Unit — 10+ Nationwide PDAMs',
        scope: 'Web ERP System',
        description:
          'Enterprise warehouse management system for tracking inbound and outbound material stock movements as well as managing both incidental and preventive corporate asset maintenance lifecycles.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'JSON'],
        highlight: '10+ PDAMs',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'papaantar-api',
        title: 'PapaAntar REST API & Database',
        client: 'PT Hummasoft Teknologi',
        scope: 'Backend REST API',
        description:
          'Architecture and implementation of a CodeIgniter 3 and MySQL REST API powering tourism destination directories, user reviews, and admission pricing data.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'MySQL', 'RESTful API'],
        status: 'Delivered',
        statusLabel: 'Delivered',
      },
      {
        id: 'potensi-pelanggan',
        title: 'Potential Customer Survey App (QGIS & Google Maps)',
        client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        scope: 'Spatial Field Survey App',
        description:
          'Field survey mobile application for Customer Relations teams integrating QGIS spatial data and Google Maps to map households not yet subscribed to municipal water services.',
        category: 'mobile',
        techStack: ['React Native', 'QGIS Spatial Data', 'Google Maps API'],
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'buku-tamu-digital',
        title: 'Digital Guestbook (Executive Lobby Tablet)',
        client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        scope: 'Tablet Lobby Application',
        description:
          'Dedicated lobby tablet application engineered for real-time visitor registration and executive reception logging for the Board of Directors Secretariat.',
        category: 'mobile',
        techStack: ['React Native', 'Tablet UI', 'RESTful API'],
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'toss-presensi',
        title: 'Mobile Attendance & Workforce App',
        client: 'ToSS Mobile ERP Ecosystem (10+ PDAMs)',
        scope: 'HR Mobile System',
        description:
          'Enterprise attendance application equipped with Face Recognition, Google Maps location geofencing, shift scheduling, leave/permit requests, and Anti-FakeGPS security validation.',
        category: 'mobile',
        techStack: [
          'React Native',
          'Face Recognition',
          'Google Maps',
          'Anti-FakeGPS',
        ],
        highlight: '10+ PDAMs',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'toss-catat-meter',
        title: 'Water Meter Reading App (Offline-First)',
        client: 'ToSS Mobile ERP Ecosystem (10+ PDAMs)',
        scope: 'Field Utility App',
        description:
          'Scheduled ABM water usage recording application with field officer GPS tracking, photographic meter verification, and automatic Offline-First data synchronization.',
        category: 'mobile',
        techStack: ['React Native', 'Offline-First Sync', 'GPS Tracking', 'Camera'],
        highlight: '10+ PDAMs',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'toss-d2d',
        title: 'Door-to-Door Billing & Collection (D2D)',
        client: 'ToSS Mobile ERP Ecosystem (10+ PDAMs)',
        scope: 'Mobile POS & Billing',
        description:
          'Field billing collection application integrated directly with Android POS handheld devices and Bluetooth thermal printers for on-site customer payment receipts.',
        category: 'mobile',
        techStack: ['React Native', 'Handphone POS', 'Printer Thermal', 'REST API'],
        highlight: '10+ PDAMs',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'toss-field-ops',
        title: 'Work Order, Meter Sealing & New Connection Suite',
        client: 'ToSS Mobile ERP Ecosystem (10+ PDAMs)',
        scope: 'Field Operations Suite',
        description:
          'Suite of 3 field engineering applications: real-time Work Order tracking, automated SPK execution for overdue/settled meter sealing, and survey mapping with cost estimation (RAB) for New Connections.',
        category: 'mobile',
        techStack: ['React Native', 'GPS Mapping', 'SPK Workflow', 'REST API'],
        highlight: '3 Mobile Modules',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'toss-eoffice-aset',
        title: 'Paperless E-Office & Mobile Asset Management',
        client: 'ToSS Mobile ERP Ecosystem (10+ PDAMs)',
        scope: 'Enterprise Mobility',
        description:
          'Mobile digital correspondence system (incoming/outgoing letters, executive dispositions, electronic archives) alongside a field asset maintenance app covering incidental orders and automated preventive SPKs.',
        category: 'mobile',
        techStack: ['React Native', 'E-Office', 'Asset Maintenance', 'REST API'],
        highlight: '2 Mobile Modules',
        status: 'Production',
        statusLabel: 'Production',
      },
      {
        id: 'vividi-app',
        title: 'Vividi Application (Travel & Hotel Booking)',
        client: 'PT Vividi Transindo Utama',
        scope: 'Native Android (Kotlin)',
        description:
          'Native Android application for end-to-end, real-time travel ticketing and hotel reservations developed alongside a MySQL backend and integrated with the official Bank BCA Payment Gateway API.',
        category: 'mobile',
        techStack: [
          'Kotlin',
          'Android Studio',
          'MySQL API',
          'Bank BCA Payment API',
        ],
        status: 'Delivered',
        statusLabel: 'Delivered',
      },
      {
        id: 'papaantar-app',
        title: 'PapaAntar Tourism Guide Application',
        client: 'PT Hummasoft Teknologi',
        scope: 'Native Android (Java)',
        description:
          'Native Android application offering curated tourism destination recommendations ranked by proximity radius, verified reviews, and detailed admission ticket pricing.',
        category: 'mobile',
        techStack: ['Java', 'Android Studio', 'Location Radius', 'REST API'],
        status: 'Delivered',
        statusLabel: 'Delivered',
      },
    ],
  },
  id: {
    profileData: {
      shortName: 'Geza Fiqrullah',
      fullName: 'Geza Fiqrullah Alamsyah Vitsu Budi Wardana',
      headline: 'Web Developer, IT Specialist & Android Developer',
      specialties: [
        'WordPress & E-Commerce',
        'Sistem Web ERP',
        'Pengembangan Android',
        'IT Support & Otomasi',
      ],
      availability: 'Terbuka untuk Peluang Karier & Kolaborasi',
      location: 'Malang, Jawa Timur, Indonesia',
      phoneDisplay: '0823-3567-3106',
      phoneRaw: '082335673106',
      whatsappUrl:
        'https://wa.me/6282335673106?text=Halo%20Geza%2C%20saya%20telah%20meninjau%20portofolio%20Anda%20dan%20bermaksud%20untuk%20berdiskusi%20lebih%20lanjut.',
      email: 'gezayu@gmail.com',
      cv: {
        filePath: CV_FILE_PATH,
        fileName: CV_FILE_NAME,
        label: 'Unduh CV',
        formatNote: 'PDF • 2 Halaman • Siap Diunduh',
      },
      summary:
        'Web Developer, IT Specialist, dan Android Developer berpengalaman lebih dari 5 tahun dalam pengembangan situs web e-commerce komersial (WordPress/Elementor), sistem Web ERP berskala nasional untuk 10+ PDAM (CodeIgniter 3, PHP, Microsoft SQL Server, React JS), serta aplikasi seluler Android (React Native, Kotlin, Java). Berfokus pada optimalisasi performa web, pemeliharaan sistem, SEO, dukungan teknis TI, serta inovasi digital berbasis perangkat AI dan otomasi alur kerja.',
      liveWebsites: [
        {
          name: 'Kite Coffee & Roastery',
          domain: 'kitecoffee.id',
          url: 'https://kitecoffee.id',
          category: 'E-Commerce Kopi & Roastery',
        },
        {
          name: 'Toko Mayakay',
          domain: 'tokomayakay.com',
          url: 'https://tokomayakay.com',
          category: 'E-Commerce Kesehatan & Nutrisi',
        },
      ],
    },
    highlightStats: [
      {
        value: '5+ Tahun',
        label: 'Pengalaman Profesional',
        detail: 'Web, ERP, Seluler & Spesialis TI',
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
        label: 'Web, ERP & Seluler',
        detail: 'E-Commerce, Enterprise & Android',
      },
    ],
    expertiseData: sharedExpertiseSkills,
    experienceData: [
      {
        id: 'pdam-malang',
        role: 'Web Developer & IT Specialist (Sistem ERP & Seluler)',
        company: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        location: 'Sawojajar, Kota Malang',
        period: 'Juli 2021 – Sekarang',
        employmentType: 'Penuh Waktu',
        isCurrent: true,
        summary:
          'Merancang, membangun, dan memelihara sistem aplikasi Web ERP berbasis CodeIgniter 3, RESTful API, dan Microsoft SQL Server, serta memberikan dukungan teknis TI (penanganan kendala, pemeliharaan sistem, dan integrasi data) bagi operasional internal PDAM Kota Malang maupun klien eksternal unit bisnis ToSS (10+ PDAM di Pulau Jawa, Sumatera, dan Sulawesi).',
        highlights: [
          'Web ERP Terpadu (CodeIgniter 3 untuk 10+ PDAM ToSS): Membangun modul HRD (Kehadiran, E-Office, KPI), Pelayanan Pelanggan (Work Order, Buka Tutup Segel, Pasang Baru), serta Inventory (Manajemen Aset & Gudang).',
          'Aplikasi Seluler Internal (React Native): Mengembangkan Tugu Tirta Connect / TTC (10.000+ unduhan Play Store), aplikasi survei Potensi Pelanggan (QGIS & Google Maps), serta Buku Tamu Digital pada tablet lobi direksi.',
          'Ekosistem Seluler ERP ToSS (8 Aplikasi Lapangan): Presensi (Face Recognition, Geofencing, Anti-FakeGPS), Pencatatan Meter (Offline-First), Penagihan D2D (Handphone POS & Printer Thermal), Work Order, Buka Tutup Segel, Pasang Baru, E-Office Tanpa Kertas, dan Manajemen Aset.',
        ],
        techStack: [
          'CodeIgniter 3',
          'PHP',
          'SQL Server',
          'RESTful API',
          'React Native',
          'QGIS',
          'IT Support',
        ],
      },
      {
        id: 'freelance-ecommerce',
        role: 'Web & WordPress Developer (E-Commerce & Situs Web)',
        company: 'Proyek E-Commerce & Situs Web Komersial (Pekerja Lepas)',
        location: 'Malang, Indonesia',
        period: 'Saat Ini',
        employmentType: 'Pekerja Lepas',
        isCurrent: true,
        summary:
          'Merancang, membangun, menata ulang antarmuka, serta melaksanakan pemeliharaan berkala untuk situs web e-commerce komersial berbasis WordPress dan Elementor dengan standar responsif, kecepatan akses tinggi, dan kaidah SEO.',
        highlights: [
          'Kite Coffee & Roastery (kitecoffee.id): Membangun katalog produk kopi, profil perusahaan, UI/UX responsif, penyesuaian tema dan plugin, kompresi aset visual, optimalisasi kecepatan halaman, serta penerapan on-page SEO.',
          'Toko Mayakay (tokomayakay.com): Mengembangkan dan menata ulang antarmuka e-commerce produk kesehatan dan nutrisi, halaman arahan modern, pemeliharaan rutin situs web, optimalisasi performa, serta integrasi alur penjualan daring.',
        ],
        techStack: [
          'WordPress',
          'Elementor',
          'E-Commerce',
          'On-Page SEO',
          'Page Speed',
          'Website Maintenance',
        ],
      },
      {
        id: 'vividi',
        role: 'Android Developer',
        company: 'PT Vividi Transindo Utama',
        location: 'Blimbing, Kota Malang',
        period: 'Juli 2020 – Desember 2020',
        employmentType: 'Penuh Waktu',
        summary:
          'Membangun aplikasi Android native untuk layanan pemesanan perjalanan dan reservasi hotel secara menyeluruh dan waktu nyata melalui kolaborasi bersama tim Backend.',
        highlights: [
          'Mengembangkan aplikasi Vividi (Pemesanan Travel & Hotel) menggunakan Kotlin dan Android Studio yang terintegrasi dengan basis data MySQL.',
          'Mengintegrasikan Payment Gateway API resmi Bank BCA guna mendukung validasi transaksi pembayaran secara otomatis.',
        ],
        techStack: [
          'Kotlin',
          'Android Studio',
          'REST API',
          'MySQL',
          'Bank BCA Payment API',
        ],
      },
      {
        id: 'hummasoft',
        role: 'Web Backend & Android Developer Intern (Magang)',
        company: 'PT Hummasoft Teknologi',
        location: 'Karangploso, Malang',
        period: 'Januari 2018 – Juli 2018',
        employmentType: 'Magang',
        summary:
          'Merancang layanan REST API sisi peladen dan membangun aplikasi Android native untuk produk rekomendasi destinasi wisata PapaAntar.',
        highlights: [
          'REST API & Basis Data PapaAntar: Merancang layanan API berbasis CodeIgniter 3 dan basis data MySQL untuk pengelolaan data destinasi wisata, ulasan pengguna, serta informasi harga tiket.',
          'Aplikasi Wisata PapaAntar: Membangun aplikasi Android native (Java) dengan fitur rekomendasi destinasi wisata berdasarkan radius jarak terdekat, ulasan terbaik, dan rincian harga tiket masuk.',
        ],
        techStack: ['CodeIgniter 3', 'MySQL', 'REST API', 'Java', 'Android Studio'],
      },
    ],
    educationData: [
      {
        school: 'SMKN 8 Kota Malang',
        major: 'Jurusan Rekayasa Perangkat Lunak (RPL)',
        period: 'Januari 2017 – Desember 2019',
        location: 'Kota Malang, Jawa Timur',
      },
    ],
    clientsData: [
      {
        id: 'pdam-toss',
        name: 'PERUMDA Air Minum Tugu Tirta & 10+ PDAM (Unit Bisnis ToSS)',
        clientType: 'company',
        roleOrIndustry: 'Utilitas Air Bersih & Enterprise ERP Nasional',
        collaborationPeriod: 'Juli 2021 – Sekarang',
        logoInitials: 'PDAM',
        isFeatured: true,
        partnerGroups: [
          {
            id: 'internal',
            label: 'Internal (Instansi Utama)',
            badge: '1 Instansi',
            tone: 'internal',
            description:
              'Lingkup internal pada instansi tempat saya bertugas saat ini guna mendukung operasional harian dan pelayanan pelanggan.',
            partners: ['PERUMDA Air Minum Tugu Tirta Kota Malang'],
          },
          {
            id: 'external',
            label: 'Eksternal — Program ToSS (Total System Solution)',
            badge: '11 Mitra',
            tone: 'external',
            description:
              'Program kerja sama ToSS (Total System Solution) dari PERUMDA Air Minum Tugu Tirta Kota Malang untuk mendampingi PDAM dan instansi mitra lainnya dalam pengembangan sistem aplikasi ERP.',
            partners: TOSS_EXTERNAL_PARTNERS,
          },
        ],
      },
      {
        id: 'kite-coffee',
        name: 'Kite Coffee & Roastery',
        clientType: 'brand',
        roleOrIndustry: 'Coffee Shop & Roastery E-Commerce',
        collaborationPeriod: 'Saat Ini (Pekerja Lepas)',
        logoInitials: 'KC',
      },
      {
        id: 'toko-mayakay',
        name: 'Toko Mayakay',
        clientType: 'brand',
        roleOrIndustry: 'E-Commerce Kesehatan & Nutrisi',
        collaborationPeriod: 'Saat Ini (Pekerja Lepas)',
        logoInitials: 'TM',
      },
      {
        id: 'vividi',
        name: 'PT Vividi Transindo Utama',
        clientType: 'company',
        roleOrIndustry: 'Travel, Transportasi & Perhotelan',
        collaborationPeriod: 'Juli 2020 – Desember 2020',
        logoInitials: 'VTU',
      },
      {
        id: 'hummasoft',
        name: 'PT Hummasoft Teknologi',
        clientType: 'company',
        roleOrIndustry: 'Software House & Agensi Digital',
        collaborationPeriod: 'Januari 2018 – Juli 2018',
        logoInitials: 'HT',
      },
    ],
    projectsData: [
      {
        id: 'kitecoffee',
        title: 'Situs Web E-Commerce Kite Coffee & Roastery',
        client: 'Kite Coffee & Roastery',
        scope: 'WordPress & E-Commerce',
        description:
          'Situs web e-commerce dan profil perusahaan bagi merek coffee shop & roastery, dilengkapi katalog produk kopi, UI/UX responsif, penyesuaian tema dan plugin, kompresi visual, optimalisasi kecepatan halaman, serta SEO organik.',
        category: 'web-cms',
        techStack: [
          'WordPress',
          'E-Commerce',
          'Responsive UI/UX',
          'On-Page SEO',
          'Page Speed',
        ],
        highlight: 'Situs Aktif',
        image: kiteCoffeeImg,
        imageAlt: 'Pratinjau Situs Web E-Commerce Kite Coffee & Roastery (kitecoffee.id)',
        imageFit: 'cover',
        link: 'https://kitecoffee.id',
        linkLabel: 'Kunjungi Situs Web',
        linkType: 'web',
        status: 'Live Website',
        statusLabel: 'Situs Aktif',
      },
      {
        id: 'tokomayakay',
        title: 'Situs Web E-Commerce Toko Mayakay',
        client: 'Toko Mayakay',
        scope: 'WordPress & Elementor',
        description:
          'Pengembangan dan penataan ulang antarmuka e-commerce produk kesehatan serta nutrisi berbasis WordPress dan Elementor, mencakup halaman arahan modern, etalase produk responsif, pemeliharaan rutin, dan alur penjualan daring.',
        category: 'web-cms',
        techStack: [
          'WordPress',
          'Elementor',
          'E-Commerce',
          'Website Maintenance',
          'Performance',
        ],
        highlight: 'Situs Aktif',
        image: tokoMayakayImg,
        imageAlt: 'Pratinjau Situs Web E-Commerce Toko Mayakay (tokomayakay.com)',
        imageFit: 'cover',
        link: 'https://tokomayakay.com',
        linkLabel: 'Kunjungi Situs Web',
        linkType: 'web',
        status: 'Live Website',
        statusLabel: 'Situs Aktif',
      },
      {
        id: 'tugu-tirta-connect',
        title: 'Tugu Tirta Connect (TTC)',
        client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        scope: 'Aplikasi Pelanggan Seluler',
        description:
          'Aplikasi layanan pelanggan resmi PDAM Kota Malang di Google Play Store untuk pemeriksaan tagihan air, pembayaran daring, pendaftaran pasang baru, pengaduan keluhan, berita edukasi, serta notifikasi gangguan layanan.',
        category: 'mobile',
        techStack: ['React Native', 'Android', 'RESTful API', 'Push Notification'],
        highlight: '10.000+ Unduhan',
        image: ttcImg,
        imageAlt: 'Pratinjau Aplikasi Seluler Tugu Tirta Connect (TTC)',
        imageFit: 'contain',
        imageBg: 'linear-gradient(160deg, #0046a5 0%, #002e73 100%)',
        link: TTC_PLAY_STORE_URL,
        linkLabel: 'Lihat di Google Play Store',
        linkType: 'playstore',
        status: 'Play Store',
        statusLabel: 'Play Store',
      },
      {
        id: 'erp-hrd',
        title: 'Aplikasi ERP Terpadu HRD (Kehadiran, E-Office & KPI)',
        client: 'Unit Bisnis ToSS — 10+ PDAM Nasional',
        scope: 'Sistem Web ERP',
        description:
          'Sistem manajemen sumber daya manusia berbasis web yang mencakup pengelolaan basis data kepegawaian, pemantauan kehadiran dan jadwal shift, persuratan digital internal (E-Office), hingga penilaian kinerja pegawai berbasis KPI.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
        highlight: '10+ PDAM',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'erp-pelayanan',
        title: 'Aplikasi ERP Terpadu Pelayanan Pelanggan',
        client: 'Unit Bisnis ToSS — 10+ PDAM Nasional',
        scope: 'Sistem Web ERP',
        description:
          'Aplikasi web operasional pelayanan pelanggan untuk pengelolaan penugasan Work Order (WO), penerbitan Surat Perintah Kerja (SPK) buka/tutup segel meter air, serta pemrosesan pendaftaran hingga realisasi Pasang Baru (Pasbar).',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'RESTful API'],
        highlight: '10+ PDAM',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'erp-inventory',
        title: 'Aplikasi ERP Terpadu Inventory (Aset & Gudang)',
        client: 'Unit Bisnis ToSS — 10+ PDAM Nasional',
        scope: 'Sistem Web ERP',
        description:
          'Sistem web pengelolaan gudang, pencatatan keluar-masuk persediaan material, serta manajemen siklus pemeliharaan aset perusahaan secara insidentil maupun preventif.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'SQL Server', 'JSON'],
        highlight: '10+ PDAM',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'papaantar-api',
        title: 'REST API & Basis Data PapaAntar',
        client: 'PT Hummasoft Teknologi',
        scope: 'Backend REST API',
        description:
          'Perancangan dan pembangunan layanan REST API berbasis CodeIgniter 3 dan basis data MySQL untuk pengelolaan data destinasi wisata, ulasan pengguna, serta informasi harga tiket.',
        category: 'web-erp',
        techStack: ['CodeIgniter 3', 'PHP', 'MySQL', 'RESTful API'],
        status: 'Delivered',
        statusLabel: 'Selesai',
      },
      {
        id: 'potensi-pelanggan',
        title: 'Potensi Pelanggan (QGIS & Google Maps)',
        client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        scope: 'Aplikasi Survei Spasial',
        description:
          'Aplikasi survei lapangan bagi bagian Hubungan Pelanggan (Hublang) berbasis data spasial QGIS dan Google Maps guna memetakan masyarakat yang belum berlangganan layanan PDAM.',
        category: 'mobile',
        techStack: ['React Native', 'QGIS Spatial Data', 'Google Maps API'],
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'buku-tamu-digital',
        title: 'Buku Tamu Digital (Tablet Lobi Direksi)',
        client: 'PERUMDA Air Minum Tugu Tirta Kota Malang',
        scope: 'Aplikasi Tablet Lobi',
        description:
          'Aplikasi berbasis tablet di area lobi kantor untuk pencatatan data kunjungan tamu secara waktu nyata bagi Kesekretariatan Direksi.',
        category: 'mobile',
        techStack: ['React Native', 'Tablet UI', 'RESTful API'],
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'toss-presensi',
        title: 'Presensi & Kehadiran Seluler',
        client: 'Ekosistem Seluler ERP ToSS (10+ PDAM)',
        scope: 'Sistem HR Seluler',
        description:
          'Sistem presensi seluler yang dilengkapi Face Recognition, Geofencing radius lokasi Google Maps, pengelolaan jadwal shift, pengajuan izin/cuti, serta keamanan anti-FakeGPS.',
        category: 'mobile',
        techStack: [
          'React Native',
          'Face Recognition',
          'Google Maps',
          'Anti-FakeGPS',
        ],
        highlight: '10+ PDAM',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'toss-catat-meter',
        title: 'Pencatatan Meter Air (Offline-First)',
        client: 'Ekosistem Seluler ERP ToSS (10+ PDAM)',
        scope: 'Aplikasi Utilitas Lapangan',
        description:
          'Aplikasi pencatatan pemakaian air berbasis jadwal ABM dengan pelacakan GPS petugas, bukti foto meteran, serta sinkronisasi otomatis pada Mode Luring (Offline).',
        category: 'mobile',
        techStack: ['React Native', 'Offline-First Sync', 'GPS Tracking', 'Camera'],
        highlight: '10+ PDAM',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'toss-d2d',
        title: 'Penagihan Door to Door (D2D)',
        client: 'Ekosistem Seluler ERP ToSS (10+ PDAM)',
        scope: 'POS Seluler & Penagihan',
        description:
          'Aplikasi penagihan lapangan yang terintegrasi dengan Handphone POS dan Printer Thermal untuk mencetak bukti pembayaran pelanggan secara langsung di lokasi.',
        category: 'mobile',
        techStack: ['React Native', 'Handphone POS', 'Printer Thermal', 'REST API'],
        highlight: '10+ PDAM',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'toss-field-ops',
        title: 'Work Order, Buka Tutup Segel & Pasang Baru',
        client: 'Ekosistem Seluler ERP ToSS (10+ PDAM)',
        scope: 'Rangkaian Operasional Lapangan',
        description:
          'Rangkaian 3 aplikasi lapangan: pelacakan instruksi Work Order (WO) secara waktu nyata, eksekusi SPK otomatis Buka Tutup Segel meter menunggak/lunas, serta pendataan, pemetaan titik, dan RAB Pasang Baru (Pasbar).',
        category: 'mobile',
        techStack: ['React Native', 'GPS Mapping', 'SPK Workflow', 'REST API'],
        highlight: '3 Modul Seluler',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'toss-eoffice-aset',
        title: 'E-Office Tanpa Kertas & Manajemen Aset Seluler',
        client: 'Ekosistem Seluler ERP ToSS (10+ PDAM)',
        scope: 'Mobilitas Enterprise',
        description:
          'Sistem persuratan digital seluler (surat masuk/keluar, disposisi, arsip elektronik) serta aplikasi pemeliharaan aset lapangan untuk perawatan insidentil (order web) dan preventif (SPK otomatis).',
        category: 'mobile',
        techStack: ['React Native', 'E-Office', 'Asset Maintenance', 'REST API'],
        highlight: '2 Modul Seluler',
        status: 'Production',
        statusLabel: 'Produksi',
      },
      {
        id: 'vividi-app',
        title: 'Aplikasi Vividi (Pemesanan Travel & Hotel)',
        client: 'PT Vividi Transindo Utama',
        scope: 'Native Android (Kotlin)',
        description:
          'Aplikasi Android native untuk pemesanan perjalanan dan reservasi hotel secara menyeluruh dan waktu nyata bersama tim Backend MySQL, terintegrasi Payment Gateway API resmi Bank BCA.',
        category: 'mobile',
        techStack: [
          'Kotlin',
          'Android Studio',
          'MySQL API',
          'Bank BCA Payment API',
        ],
        status: 'Delivered',
        statusLabel: 'Selesai',
      },
      {
        id: 'papaantar-app',
        title: 'Aplikasi Wisata PapaAntar',
        client: 'PT Hummasoft Teknologi',
        scope: 'Native Android (Java)',
        description:
          'Aplikasi Android native untuk rekomendasi destinasi wisata berdasarkan radius jarak terdekat, ulasan terbaik, serta rincian harga tiket masuk.',
        category: 'mobile',
        techStack: ['Java', 'Android Studio', 'Location Radius', 'REST API'],
        status: 'Delivered',
        statusLabel: 'Selesai',
      },
    ],
  },
};

export function getPortfolioContent(language: Language): PortfolioContent {
  return portfolioContentByLanguage[language];
}
