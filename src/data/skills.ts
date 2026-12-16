import type { SkillCategory } from "@/types/portfolio";

export const SKILLS_DATA: readonly SkillCategory[] = [
  {
    id: "quality-assurance",
    title: {
      en: "Quality Assurance",
      id: "Quality Assurance",
    },
    subtitle: {
      en: "Verification & release readiness across enterprise workflows",
      id: "Verifikasi & kesiapan rilis pada alur kerja enterprise",
    },
    accent: "blue",
    skills: [
      {
        name: "Functional Testing",
        badge: "FT",
        context: {
          en: "Validating feature behavior against business workflows",
          id: "Memvalidasi fitur terhadap alur kebutuhan bisnis",
        },
      },
      {
        name: "Regression Testing",
        badge: "REG",
        context: {
          en: "Ensuring existing modules stay intact after fixes",
          id: "Memastikan modul tetap stabil setelah perbaikan",
        },
      },
      {
        name: "UAT",
        badge: "UAT",
        context: {
          en: "User Acceptance Testing before production deployment",
          id: "Pengujian penerimaan pengguna sebelum deployment",
        },
      },
      {
        name: "Test Scenarios",
        badge: "TS",
        context: {
          en: "Structuring end-to-end verification coverage",
          id: "Menyusun cakupan skenario pengujian end-to-end",
        },
      },
      {
        name: "Test Cases",
        badge: "TC",
        context: {
          en: "Step-by-step reproducible validation checklists",
          id: "Daftar langkah uji terstruktur dan dapat direproduksi",
        },
      },
      {
        name: "Bug Tracking",
        badge: "BUG",
        context: {
          en: "Documenting defects & collaborating with devs/BAs",
          id: "Mendokumentasikan defect & koordinasi dengan dev/BA",
        },
      },
      {
        name: "Software Testing",
        badge: "QA",
        context: {
          en: "Pre-release verification for web & internal systems",
          id: "Verifikasi pra-rilis untuk sistem web & internal",
        },
      },
    ],
  },
  {
    id: "data-analytics",
    title: {
      en: "Data Analytics",
      id: "Data Analytics",
    },
    subtitle: {
      en: "Turning multi-dimensional datasets into clear decisions",
      id: "Mengolah dataset multidimensi menjadi keputusan yang jelas",
    },
    accent: "violet",
    skills: [
      {
        name: "Python",
        badge: "PY",
        context: {
          en: "Data cleaning, preprocessing & exploratory analysis",
          id: "Pembersihan data, preprocessing & analisis eksploratif",
        },
      },
      {
        name: "SQL",
        badge: "SQL",
        context: {
          en: "DDL, DML, DCL, complex JOINs & integrity checks",
          id: "DDL, DML, DCL, JOIN kompleks & validasi integritas",
        },
      },
      {
        name: "Tableau",
        badge: "TB",
        context: {
          en: "Interactive regional dashboards & trend forecasting",
          id: "Dashboard interaktif antarprovinsi & proyeksi tren",
        },
      },
      {
        name: "Power BI",
        badge: "PBI",
        context: {
          en: "Business intelligence reporting & KPI storytelling",
          id: "Pelaporan Business Intelligence & visualisasi KPI",
        },
      },
      {
        name: "Data Visualization",
        badge: "VIZ",
        context: {
          en: "Communicating trends intuitively for stakeholders",
          id: "Menyajikan tren secara intuitif bagi pemangku kepentingan",
        },
      },
      {
        name: "Exploratory Data Analysis",
        badge: "EDA",
        context: {
          en: "Profiling distributions, anomalies & feature signals",
          id: "Memahami distribusi data, anomali & sinyal fitur",
        },
      },
    ],
  },
  {
    id: "data-science",
    title: {
      en: "Data Science",
      id: "Data Science",
    },
    subtitle: {
      en: "Predictive modeling with transparent model evaluation",
      id: "Pemodelan prediktif dengan evaluasi model yang transparan",
    },
    accent: "blue",
    skills: [
      {
        name: "Machine Learning",
        badge: "ML",
        context: {
          en: "Supervised classification pipelines & comparisons",
          id: "Pipeline klasifikasi terawasi & komparasi algoritma",
        },
      },
      {
        name: "Random Forest",
        badge: "RF",
        context: {
          en: "Top-performing model in cardiovascular risk project",
          id: "Model dengan akurasi tertinggi pada proyek risiko jantung",
        },
      },
      {
        name: "Classification",
        badge: "CLF",
        context: {
          en: "Logistic Regression, Decision Tree, KNN, SVM & RF",
          id: "Logistic Regression, Decision Tree, KNN, SVM & RF",
        },
      },
      {
        name: "Model Evaluation",
        badge: "ROC",
        context: {
          en: "Confusion Matrix, Accuracy, Precision & AUC-ROC",
          id: "Confusion Matrix, Akurasi, Presisi & AUC-ROC",
        },
      },
    ],
  },
  {
    id: "database-development",
    title: {
      en: "Database & Development",
      id: "Basis Data & Pengembangan",
    },
    subtitle: {
      en: "Relational systems and responsive frontend engineering",
      id: "Sistem basis data relasional & pengembangan frontend responsif",
    },
    accent: "violet",
    skills: [
      {
        name: "MySQL",
        badge: "MY",
        context: {
          en: "Schema design, practicum mentoring & queries",
          id: "Perancangan skema, mentoring praktikum & kueri",
        },
      },
      {
        name: "PostgreSQL",
        badge: "PG",
        context: {
          en: "Relational integrity & SQL troubleshooting",
          id: "Integritas relasional & troubleshooting SQL",
        },
      },
      {
        name: "Database Design",
        badge: "ERD",
        context: {
          en: "ERD modeling, normalization & constraints",
          id: "Pemodelan ERD, normalisasi & constraint data",
        },
      },
      {
        name: "Web Development",
        badge: "WEB",
        context: {
          en: "Interactive prototypes & modern responsive UI",
          id: "Prototipe interaktif & antarmuka web responsif",
        },
      },
      {
        name: "HTML/CSS/JavaScript",
        badge: "JS",
        context: {
          en: "Semantic markup, layout systems & DOM logic",
          id: "Markup semantik, tata letak & logika antarmuka",
        },
      },
    ],
  },
  {
    id: "professional-skills",
    title: {
      en: "Professional Skills",
      id: "Keahlian Profesional",
    },
    subtitle: {
      en: "Cross-functional execution rooted in SDLC and Agile",
      id: "Eksekusi lintas fungsi berbasis SDLC dan Agile",
    },
    accent: "blue",
    skills: [
      {
        name: "Analytical Thinking",
        badge: "ANL",
        context: {
          en: "Root-cause decomposition across data & bugs",
          id: "Analisis akar masalah pada data maupun defect",
        },
      },
      {
        name: "Problem Solving",
        badge: "SOL",
        context: {
          en: "Resolving DBMS, workflow & analytical bottlenecks",
          id: "Menyelesaikan kendala DBMS, workflow & analitik",
        },
      },
      {
        name: "Documentation",
        badge: "DOC",
        context: {
          en: "Test plans, defect logs, reports & event archives",
          id: "Rencana uji, log bug, laporan & arsip dokumentasi",
        },
      },
      {
        name: "Team Collaboration",
        badge: "TEAM",
        context: {
          en: "Working closely with developers, BAs & committees",
          id: "Kolaborasi erat dengan developer, BA & tim lintas divisi",
        },
      },
      {
        name: "Communication",
        badge: "COM",
        context: {
          en: "Mentoring students & presenting data stories",
          id: "Membimbing mahasiswa & mempresentasikan temuan data",
        },
      },
    ],
  },
];
