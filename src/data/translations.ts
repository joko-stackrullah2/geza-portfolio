import { Language } from "../context/LanguageContext";

export interface UITranslations {
  nav: {
    items: {
      about: string;
      expertise: string;
      history: string;
      clients: string;
      projects: string;
      contact: string;
    };
    mainNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    backToTopAria: string;
    languageSwitchAria: string;
    darkModeAria: string;
    lightModeAria: string;
    darkModeTitle: string;
    lightModeTitle: string;
    downloadCv: string;
    downloadCvPdf: string;
    downloadCvAria: string;
    contactCta: string;
    whatsappCta: string;
  };
  hero: {
    whatsappCta: string;
    downloadCvCta: string;
    viewProjectsCta: string;
    statsAria: string;
    meta: {
      expertiseLabel: string;
      expertiseValue: string;
      experienceLabel: string;
      experienceValue: string;
      locationLabel: string;
    };
  };
  expertise: {
    eyebrow: string;
    heading: string;
    groupAriaPrefix: string;
  };
  timeline: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    currentBadge: string;
    educationHeading: string;
  };
  clients: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterAria: string;
    allTab: string;
    companyTab: string;
    brandTab: string;
    companyBadge: string;
    brandBadge: string;
    partnerListAriaPrefix: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterAria: string;
    tabs: {
      all: string;
      "web-cms": string;
      "web-erp": string;
      mobile: string;
    };
    emptyMessage: string;
    enlargePreviewPrefix: string;
    viewPreviewHint: string;
    defaultVisitWebsite: string;
    productionNote: string;
    clientProjectNote: string;
    showAll: string;
    showLess: string;
    moreProjectsSuffix: string;
    lightboxAriaPrefix: string;
    closeLightboxAria: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    emailCopied: string;
    phoneLabel: string;
    directWhatsapp: string;
    locationLabel: string;
    workModeNote: string;
    cvLabel: string;
    downloadCv: string;
    viewPdf: string;
    formHeading: string;
    formIntro: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    contactInfoLabel: string;
    contactInfoPlaceholder: string;
    contactInfoError: string;
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submitWhatsapp: string;
    whatsappFeedback: string;
    whatsappDraftGreeting: (name: string, contactInfo: string, message: string) => string;
  };
  footer: {
    emailAria: string;
    whatsappAria: string;
    downloadCvAria: string;
    downloadCv: string;
    copyrightSuffix: string;
  };
}

export const uiTranslations: Record<Language, UITranslations> = {
  en: {
    nav: {
      items: {
        about: "Profile",
        expertise: "Expertise",
        history: "Experience",
        clients: "Clients",
        projects: "Projects",
        contact: "Contact",
      },
      mainNavAria: "Primary navigation",
      mobileNavAria: "Mobile navigation",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      backToTopAria: "Back to top",
      languageSwitchAria: "Select display language",
      darkModeAria: "Switch to dark mode",
      lightModeAria: "Switch to light mode",
      darkModeTitle: "Dark Mode",
      lightModeTitle: "Light Mode",
      downloadCv: "Download CV",
      downloadCvPdf: "Download CV (PDF)",
      downloadCvAria: "Download Curriculum Vitae (PDF)",
      contactCta: "Contact Me",
      whatsappCta: "Contact via WhatsApp",
    },
    hero: {
      whatsappCta: "Contact via WhatsApp",
      downloadCvCta: "Download CV",
      viewProjectsCta: "View Projects",
      statsAria: "Key career highlights",
      meta: {
        expertiseLabel: "Core Domains",
        expertiseValue: "Web, E-Commerce, ERP, IT Support & Android",
        experienceLabel: "Experience",
        experienceValue: "5+ Years (Full-Time & Freelance)",
        locationLabel: "Location",
      },
    },
    expertise: {
      eyebrow: "Technical Competencies",
      heading: "Core Expertise",
      groupAriaPrefix: "Skills in",
    },
    timeline: {
      eyebrow: "Professional Track Record",
      heading: "Work Experience & Education",
      subtitle:
        "Career progression in architecting nationwide Web ERP platforms, commercial e-commerce websites, and integrated Android mobile ecosystems.",
      currentBadge: "Current",
      educationHeading: "Education",
    },
    clients: {
      eyebrow: "Collaboration & Partnerships",
      heading: "Clients & Partners",
      subtitle:
        "Public enterprises, companies, and commercial e-commerce brands that have entrusted the development and maintenance of their digital systems to me.",
      filterAria: "Filter clients by type",
      allTab: "All Clients",
      companyTab: "Enterprise / Institution",
      brandTab: "Brand & E-Commerce",
      companyBadge: "Enterprise / Institution",
      brandBadge: "Brand & E-Commerce",
      partnerListAriaPrefix: "List of",
    },
    projects: {
      eyebrow: "Selected Works & Delivery",
      heading: "Project Portfolio",
      subtitle:
        "Representative production works across commercial e-commerce websites, public Google Play Store applications, nationwide Web ERP modules (10+ regional water utilities), and Android field ecosystems.",
      filterAria: "Filter projects by category",
      tabs: {
        all: "All Projects",
        "web-cms": "Web & E-Commerce",
        "web-erp": "Web ERP & Backend",
        mobile: "Mobile Android",
      },
      emptyMessage: "No projects are available in this category.",
      enlargePreviewPrefix: "Enlarge preview of",
      viewPreviewHint: "View Preview",
      defaultVisitWebsite: "Visit Website",
      productionNote: "Production System",
      clientProjectNote: "Client Project",
      showAll: "Show All Projects",
      showLess: "Show Fewer Projects",
      moreProjectsSuffix: "More Projects",
      lightboxAriaPrefix: "Preview of",
      closeLightboxAria: "Close preview",
    },
    contact: {
      eyebrow: "Get in Touch",
      heading: "Let's Discuss & Collaborate",
      subtitle:
        "Interested in discussing career opportunities (Web Developer, IT Specialist, or Android Developer) or a bespoke software project? Please feel free to reach out directly.",
      emailLabel: "Email",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied",
      phoneLabel: "WhatsApp / Phone",
      directWhatsapp: "Connect via WhatsApp",
      locationLabel: "Location",
      workModeNote: "Available for Onsite, Hybrid, and Remote engagements",
      cvLabel: "Curriculum Vitae",
      downloadCv: "Download CV",
      viewPdf: "View PDF",
      formHeading: "Send a Message",
      formIntro:
        "Complete this brief form to send an inquiry directly via WhatsApp.",
      nameLabel: "Full Name / Organization",
      namePlaceholder: "e.g., Alex Morgan — Talent Acquisition, Acme Corp",
      nameError: "Please enter your name or organization.",
      contactInfoLabel: "Email / WhatsApp Number",
      contactInfoPlaceholder: "name@company.com / +62 812...",
      contactInfoError: "Please provide a valid email address or phone number.",
      messageLabel: "Message",
      messagePlaceholder:
        "Share role details, interview availability, or your project requirements...",
      messageError: "Please enter your message before submitting.",
      submitWhatsapp: "Send via WhatsApp",
      whatsappFeedback:
        "Opening WhatsApp with your prepared message draft.",
      whatsappDraftGreeting: (name, contactInfo, message) =>
        `Hello Geza, my name is ${name} (${contactInfo}).\n\n${message}`,
    },
    footer: {
      emailAria: "Send Email",
      whatsappAria: "Contact via WhatsApp",
      downloadCvAria: "Download Curriculum Vitae (PDF)",
      downloadCv: "Download CV",
      copyrightSuffix: "All information is aligned with my latest Curriculum Vitae.",
    },
  },
  id: {
    nav: {
      items: {
        about: "Profil",
        expertise: "Keahlian",
        history: "Pengalaman",
        clients: "Klien",
        projects: "Proyek",
        contact: "Kontak",
      },
      mainNavAria: "Navigasi utama",
      mobileNavAria: "Navigasi seluler",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      backToTopAria: "Kembali ke atas",
      languageSwitchAria: "Pilih bahasa tampilan",
      darkModeAria: "Aktifkan mode gelap",
      lightModeAria: "Aktifkan mode terang",
      darkModeTitle: "Mode Gelap",
      lightModeTitle: "Mode Terang",
      downloadCv: "Unduh CV",
      downloadCvPdf: "Unduh CV (PDF)",
      downloadCvAria: "Unduh Curriculum Vitae (PDF)",
      contactCta: "Hubungi Saya",
      whatsappCta: "Hubungi via WhatsApp",
    },
    hero: {
      whatsappCta: "Hubungi via WhatsApp",
      downloadCvCta: "Unduh CV",
      viewProjectsCta: "Lihat Proyek",
      statsAria: "Ringkasan pencapaian utama",
      meta: {
        expertiseLabel: "Bidang Keahlian",
        expertiseValue: "Web, E-Commerce, ERP, IT Support & Android",
        experienceLabel: "Pengalaman",
        experienceValue: "5+ Tahun (Penuh Waktu & Lepas)",
        locationLabel: "Domisili",
      },
    },
    expertise: {
      eyebrow: "Kompetensi Teknis",
      heading: "Keahlian Utama",
      groupAriaPrefix: "Keahlian pada kategori",
    },
    timeline: {
      eyebrow: "Rekam Jejak Profesional",
      heading: "Pengalaman Kerja & Pendidikan",
      subtitle:
        "Perjalanan karier dalam merancang dan membangun sistem Web ERP berskala nasional, situs web e-commerce komersial, serta ekosistem aplikasi seluler Android.",
      currentBadge: "Aktif",
      educationHeading: "Riwayat Pendidikan",
    },
    clients: {
      eyebrow: "Kolaborasi & Kemitraan",
      heading: "Klien & Mitra Kerja Sama",
      subtitle:
        "Instansi, perusahaan, dan merek e-commerce yang telah mempercayakan pengembangan serta pemeliharaan sistem digital mereka kepada saya.",
      filterAria: "Saring klien berdasarkan kategori",
      allTab: "Semua Klien",
      companyTab: "Perusahaan / Instansi",
      brandTab: "Merek & E-Commerce",
      companyBadge: "Perusahaan / Instansi",
      brandBadge: "Merek & E-Commerce",
      partnerListAriaPrefix: "Daftar",
    },
    projects: {
      eyebrow: "Hasil Karya & Implementasi",
      heading: "Portofolio Proyek",
      subtitle:
        "Ringkasan proyek produksi yang telah dikembangkan: situs web e-commerce komersial, aplikasi publik di Google Play Store, modul Web ERP nasional (10+ PDAM), hingga ekosistem aplikasi seluler Android.",
      filterAria: "Saring proyek berdasarkan kategori",
      tabs: {
        all: "Semua Proyek",
        "web-cms": "Web & E-Commerce",
        "web-erp": "Web ERP & Backend",
        mobile: "Seluler Android",
      },
      emptyMessage: "Belum terdapat proyek pada kategori ini.",
      enlargePreviewPrefix: "Perbesar pratinjau",
      viewPreviewHint: "Lihat Pratinjau",
      defaultVisitWebsite: "Kunjungi Situs Web",
      productionNote: "Sistem Produksi",
      clientProjectNote: "Proyek Klien",
      showAll: "Tampilkan Semuanya",
      showLess: "Tampilkan Lebih Sedikit",
      moreProjectsSuffix: "Proyek Lainnya",
      lightboxAriaPrefix: "Pratinjau",
      closeLightboxAria: "Tutup pratinjau",
    },
    contact: {
      eyebrow: "Hubungi Saya",
      heading: "Mari Berdiskusi & Berkolaborasi",
      subtitle:
        "Tertarik mendiskusikan peluang karier (Web Developer, IT Specialist, atau Android Developer) maupun kebutuhan pengembangan sistem? Silakan hubungi saya secara langsung.",
      emailLabel: "Surel (Email)",
      copyEmail: "Salin Email",
      emailCopied: "Email Disalin",
      phoneLabel: "WhatsApp / Telepon",
      directWhatsapp: "Hubungi Langsung via WhatsApp",
      locationLabel: "Domisili",
      workModeNote: "Tersedia untuk penempatan Onsite, Hybrid, maupun Remote",
      cvLabel: "Curriculum Vitae",
      downloadCv: "Unduh CV",
      viewPdf: "Lihat PDF",
      formHeading: "Kirim Pesan",
      formIntro:
        "Lengkapi formulir singkat berikut untuk mengirimkan pesan secara langsung melalui WhatsApp.",
      nameLabel: "Nama Lengkap / Instansi",
      namePlaceholder: "Contoh: Budi Santoso — HRD PT Maju Jaya",
      nameError: "Mohon masukkan nama lengkap atau nama instansi Anda.",
      contactInfoLabel: "Email / Nomor WhatsApp",
      contactInfoPlaceholder: "nama@perusahaan.com / 0812...",
      contactInfoError: "Mohon masukkan alamat email atau nomor yang dapat dihubungi.",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Sampaikan informasi lowongan, jadwal wawancara, atau rincian kebutuhan proyek Anda...",
      messageError: "Mohon tuliskan pesan Anda terlebih dahulu.",
      submitWhatsapp: "Kirim via WhatsApp",
      whatsappFeedback:
        "Membuka WhatsApp dengan draf pesan yang telah Anda susun.",
      whatsappDraftGreeting: (name, contactInfo, message) =>
        `Halo Geza, saya ${name} (${contactInfo}).\n\n${message}`,
    },
    footer: {
      emailAria: "Kirim Surel",
      whatsappAria: "Hubungi via WhatsApp",
      downloadCvAria: "Unduh Curriculum Vitae (PDF)",
      downloadCv: "Unduh CV",
      copyrightSuffix:
        "Seluruh informasi disusun secara akurat sesuai Curriculum Vitae terbaru.",
    },
  },
};
