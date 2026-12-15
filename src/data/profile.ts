import type { ProfileData } from "@/types/portfolio";

/**
 * Centralized profile data grounded in CV JOSEPH ANANDA TRISTAN (1).pdf (primary)
 * and Curicullum Vitae JOSEPH ANANDA TRISTAN.pdf (secondary reference).
 */
export const PROFILE_DATA: ProfileData = {
  name: "Joseph Ananda Tristan",
  shortName: "Joseph Tristan",
  positioning: {
    en: "Information Systems Student | Quality Assurance | Data Analytics | Data Science",
    id: "Mahasiswa Sistem Informasi | Quality Assurance | Data Analytics | Data Science",
  },
  headlineLines: ["DATA", "MEETS", "QUALITY."],
  heroSubheadline: {
    en: "I connect data, technology, and quality assurance to build digital experiences that work better.",
    id: "Saya menghubungkan data, teknologi, dan quality assurance untuk menghadirkan produk digital yang andal dan tepat guna.",
  },
  summary: {
    en: "An Information Systems student at Universitas Multimedia Nusantara specializing in Big Data Analytics, focused on building reliable digital solutions through data-driven insights, software quality assurance, and modern information systems. By combining Data Science, Business Intelligence, and systematic QA verification, I bridge the full data-to-product lifecycle—from extracting meaningful patterns to validating that software workflows behave reliably before release.",
    id: "Mahasiswa Sistem Informasi Universitas Multimedia Nusantara peminatan Big Data Analytics yang berfokus membangun solusi digital andal melalui insight berbasis data, penjaminan kualitas perangkat lunak (QA), dan pengembangan sistem informasi. Dengan memadukan Data Science, Business Intelligence, dan verifikasi QA yang sistematis, saya menjembatani siklus hidup data hingga keandalan produk akhir sebelum rilis.",
  },
  philosophyTitle: {
    en: "Insight without reliability is incomplete. Reliability without data is guesswork.",
    id: "Insight tanpa reliabilitas belum lengkap. Reliabilitas tanpa data hanyalah tebakan.",
  },
  philosophyBody: {
    en: "Whether validating enterprise Project & People Management workflows as a QA Intern at Telkomsigma, mentoring SQL & schema normalization in the Database System lab, or comparing classification models on medical datasets, I approach every problem with structured precision, documentation discipline, and curiosity.",
    id: "Baik saat memvalidasi alur Project & People Management sebagai QA Intern di Telkomsigma, membimbing SQL & normalisasi skema di laboratorium Basis Data, maupun membandingkan model klasifikasi pada dataset medis, saya selalu mengutamakan ketelitian terstruktur, dokumentasi rapi, dan rasa ingin tahu.",
  },
  avatarPath: "/assets/profile/joseph-tristan.jpg",
  location: "Tangerang Selatan, Banten, Indonesia",
  availability: {
    isAvailable: true,
    label: {
      en: "Available for QA, Data Analytics & IS Opportunities",
      id: "Terbuka untuk Peluang QA, Data Analytics & Sistem Informasi",
    },
  },
  education: {
    institution: "Universitas Multimedia Nusantara (UMN)",
    degree: {
      en: "Bachelor of Information Systems",
      id: "Sarjana Sistem Informasi",
    },
    specialization: {
      en: "Big Data Analytics",
      id: "Big Data Analytics",
    },
    period: {
      // Newer CV lists "Aug 2025 - Aug 2027 (Perkiraan)"; Older CV lists "Aug 2023 - Aug 2027 (Expected)" (Angkatan 2023).
      en: "Aug 2023 – Aug 2027 (Expected)",
      id: "Agu 2023 – Agu 2027 (Perkiraan)",
    },
    location: "Gading Serpong, Tangerang, Indonesia",
    relevantAreas: {
      en: [
        "Database Management",
        "Business Intelligence",
        "Data Mining",
        "Web Development",
        "Agile Methodology",
        "Software Development Life Cycle (SDLC)",
      ],
      id: [
        "Manajemen Basis Data",
        "Business Intelligence",
        "Data Mining",
        "Pengembangan Web",
        "Metodologi Agile",
        "Software Development Life Cycle (SDLC)",
      ],
    },
  },
  journey: [
    {
      year: "2023",
      title: {
        en: "Information Systems Foundation",
        id: "Fondasi Sistem Informasi",
      },
      subtitle: {
        en: "Universitas Multimedia Nusantara · Big Data Track",
        id: "Universitas Multimedia Nusantara · Peminatan Big Data",
      },
      description: {
        en: "Started Bachelor of Information Systems studies, building fundamentals across SDLC, Agile methodology, database architecture, and business strategy.",
        id: "Memulai studi S1 Sistem Informasi, membangun fondasi SDLC, metodologi Agile, arsitektur basis data, dan strategi bisnis.",
      },
    },
    {
      year: "2024",
      title: {
        en: "Leadership & Applied Projects",
        id: "Kepemimpinan & Proyek Terapan",
      },
      subtitle: {
        en: "XAIS Seminar Lead · ML, IoT & Web Prototypes",
        id: "Koordinator XAIS Seminar · Proyek ML, IoT & Web",
      },
      description: {
        en: "Led the documentation team for XAIS ERP Seminar while delivering academic projects across cardiovascular ML classification, EcoBin IoT, Foofunds UI/UX, and E-Commerce prototyping.",
        id: "Memimpin tim dokumentasi seminar ERP XAIS sembari mengerjakan proyek akademik klasifikasi ML kardiovaskular, EcoBin IoT, UI/UX Foofunds, dan prototipe E-Commerce.",
      },
    },
    {
      year: "2025",
      title: {
        en: "Database Lab Mentoring & Analytics",
        id: "Asisten Lab Basis Data & Analitik",
      },
      subtitle: {
        en: "UMN Lab Assistant · Tableau & Campus Events",
        id: "Asisten Laboratorium UMN · Tableau & Kepanitiaan",
      },
      description: {
        en: "Served as Database System Laboratory Assistant mentoring SQL (DDL/DML/DCL) and data integrity, built the Indonesia Unemployment Tableau project, and supported ISFEST 2025 & Prodi orientation.",
        id: "Menjadi Asisten Laboratorium Sistem Basis Data untuk membimbing SQL (DDL/DML/DCL) dan integritas data, membangun dashboard Tableau pengangguran Indonesia, serta mendukung ISFEST 2025 & orientasi Prodi.",
      },
    },
    {
      year: "2026",
      title: {
        en: "Enterprise Quality Assurance",
        id: "Quality Assurance Skala Enterprise",
      },
      subtitle: {
        en: "PT Sigma Cipta Caraka (Telkomsigma)",
        id: "PT Sigma Cipta Caraka (Telkomsigma)",
      },
      description: {
        en: "Joined Telkomsigma as a Quality Assurance Intern, executing Functional, Regression, and UAT verification on internal Project Management and People Management systems.",
        id: "Bergabung dengan Telkomsigma sebagai Quality Assurance Intern, menjalankan pengujian Functional, Regression, dan UAT pada aplikasi internal Project Management dan People Management.",
      },
    },
  ],
  contact: {
    email: "josephtristan221@gmail.com",
    whatsappNumber: "6285173294727",
    whatsappDisplay: "085173294727",
    whatsappUrl: "https://wa.me/6285173294727",
    linkedinUrl: "https://www.linkedin.com/in/joseph-tristan-41020128a/",
    existingPortfolioUrl: "https://portofoliojosephanandatristan.netlify.app/",
  },
  cv: {
    filePath: "/assets/Joseph_Ananda_Tristan_CV.pdf",
    downloadFilename: "Joseph_Ananda_Tristan_CV.pdf",
    lastUpdatedLabel: {
      en: "Updated CV · PDF Format",
      id: "CV Terbaru · Format PDF",
    },
  },
};