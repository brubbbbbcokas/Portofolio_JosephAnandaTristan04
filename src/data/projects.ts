import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "heart-disease-prediction",
    slug: "heart-disease-prediction",
    title: {
      en: "Heart Disease Prediction – Machine Learning",
      id: "Prediksi Penyakit Jantung – Machine Learning",
    },
    category: "Data Science",
    year: "2024",
    featuredTag: {
      en: "Classification Benchmark · Decision Support",
      id: "Komparasi Klasifikasi · Pendukung Keputusan",
    },
    shortDescription: {
      en: "Comparative machine learning study on cardiovascular datasets evaluating Logistic Regression, Decision Tree, Random Forest, KNN, and SVM—where Random Forest achieved the highest accuracy.",
      id: "Studi komparasi machine learning pada dataset kardiovaskular menggunakan Logistic Regression, Decision Tree, Random Forest, KNN, dan SVM—dengan Random Forest meraih akurasi tertinggi.",
    },
    problemStatement: {
      en: "Early cardiovascular risk screening requires turning clinical attributes such as blood pressure and cholesterol into interpretable, reliable risk classifications without relying on opaque heuristics.",
      id: "Deteksi dini risiko kardiovaskular membutuhkan pengolahan atribut vital seperti tekanan darah dan kadar kolesterol menjadi klasifikasi risiko yang terukur dan mudah diinterpretasikan.",
    },
    objectives: {
      en: [
        "Clean and explore cardiovascular datasets to surface key risk indicators.",
        "Benchmark five supervised classification algorithms under consistent evaluation criteria.",
        "Ensure model interpretability through Confusion Matrix analysis as an academic decision-support prototype.",
      ],
      id: [
        "Membersihkan dan mengeksplorasi dataset kardiovaskular untuk mengidentifikasi indikator risiko utama.",
        "Membandingkan lima algoritma klasifikasi terawasi dengan metrik evaluasi yang konsisten.",
        "Menjaga interpretabilitas model melalui visualisasi Confusion Matrix sebagai purwarupa pendukung keputusan akademik.",
      ],
    },
    methodology: {
      en: [
        "Data Cleaning & Exploratory Data Analysis (EDA) across vital clinical features including blood pressure and cholesterol.",
        "Feature Selection to retain predictive cardiovascular signals.",
        "Trained and compared Logistic Regression, Decision Tree, Random Forest, KNN, and SVM.",
        "Evaluated model quality using Accuracy, Precision, AUC-ROC, and Confusion Matrix visualization.",
      ],
      id: [
        "Data Cleaning & Exploratory Data Analysis (EDA) pada atribut vital seperti tekanan darah dan kadar kolesterol.",
        "Seleksi fitur untuk mempertahankan sinyal prediktif yang paling relevan.",
        "Melatih serta membandingkan Logistic Regression, Decision Tree, Random Forest, KNN, dan SVM.",
        "Mengevaluasi performa menggunakan metrik Akurasi, Presisi, AUC-ROC, dan visualisasi Confusion Matrix.",
      ],
    },
    tools: [
      "Python",
      "Machine Learning",
      "Random Forest",
      "Logistic Regression",
      "Decision Tree",
      "KNN",
      "SVM",
      "EDA",
      "Confusion Matrix",
      "AUC-ROC",
    ],
    outcomes: {
      en: [
        "Random Forest delivered the highest classification accuracy among all five tested algorithms.",
        "Produced interpretable Confusion Matrix, Accuracy, Precision, and AUC-ROC evaluations for early risk decision support.",
      ],
      id: [
        "Random Forest menghasilkan akurasi klasifikasi tertinggi di antara kelima algoritma yang diuji.",
        "Menghasilkan evaluasi Confusion Matrix, Akurasi, Presisi, dan AUC-ROC yang interpretatif untuk dukungan keputusan deteksi dini.",
      ],
    },
    disclaimer: {
      en: "Academic decision-support project for informational and educational exploration only—not a clinical diagnostic tool.",
      id: "Proyek akademik pendukung keputusan untuk eksplorasi edukatif semata—bukan alat diagnosis medis klinis.",
    },
    visualVariant: "ml",
  },
  {
    id: "unemployment-prediction-tableau",
    slug: "unemployment-prediction-tableau",
    title: {
      en: "Unemployment Prediction in Indonesia – Tableau",
      id: "Prediksi Pengangguran di Indonesia – Tableau",
    },
    category: "Data Analytics",
    year: "2025",
    featuredTag: {
      en: "Interactive BI Dashboard · Trend Exploration",
      id: "Dashboard BI Interaktif · Eksplorasi Tren",
    },
    shortDescription: {
      en: "Interactive Tableau dashboard examining historical unemployment patterns across Indonesian provinces alongside economic growth, education, and demographic indicators.",
      id: "Dashboard interaktif Tableau yang menganalisis pola pengangguran historis antarprovinsi di Indonesia bersama indikator pertumbuhan ekonomi, pendidikan, dan demografi.",
    },
    problemStatement: {
      en: "Regional labor-market disparities across Indonesian provinces are difficult to interpret from fragmented historical tables without unified visual filtering and forward trend projection.",
      id: "Kesenjangan pasar tenaga kerja antarprovinsi di Indonesia sulit dipahami dari tabel historis yang terpisah tanpa filter visual terpadu dan proyeksi tren.",
    },
    objectives: {
      en: [
        "Integrate historical economic growth, education, and demographic indicators across Indonesian provinces.",
        "Design an intuitive Tableau dashboard enabling province-level comparison and trend exploration.",
        "Support data-driven policy and academic labor-market insights.",
      ],
      id: [
        "Mengintegrasikan data historis pertumbuhan ekonomi, pendidikan, dan demografi antarprovinsi Indonesia.",
        "Merancang dashboard Tableau yang intuitif untuk perbandingan antarprovinsi dan eksplorasi tren.",
        "Mendukung pengambilan keputusan berbasis data terkait pasar tenaga kerja bagi akademisi maupun pemangku kebijakan.",
      ],
    },
    methodology: {
      en: [
        "Prepared and structured multi-year provincial datasets covering unemployment, economic growth, education, and demographics.",
        "Built interactive Tableau views comparing regional unemployment distributions across Indonesia.",
        "Applied predictive trend exploration to project future unemployment trajectories.",
      ],
      id: [
        "Menyiapkan dan menyusun dataset historis multitahun mencakup pengangguran, pertumbuhan ekonomi, pendidikan, dan demografi.",
        "Membangun tampilan interaktif Tableau untuk membandingkan pola pengangguran antarprovinsi.",
        "Menerapkan eksplorasi tren prediktif untuk memproyeksikan arah tingkat pengangguran ke depan.",
      ],
    },
    tools: [
      "Tableau",
      "Data Visualization",
      "Historical Data Analysis",
      "Predictive Trend Exploration",
      "Business Intelligence",
    ],
    outcomes: {
      en: [
        "Unified historical data visualization and predictive trend exploration in a single interactive Tableau dashboard.",
        "Translated complex provincial labor statistics into clear decision-support insights.",
      ],
      id: [
        "Mengintegrasikan visualisasi data historis dan analisis tren prediktif dalam satu dashboard Tableau interaktif.",
        "Menyajikan wawasan statistik tenaga kerja antarprovinsi secara intuitif untuk mendukung keputusan strategis.",
      ],
    },
    visualVariant: "tableau",
  },
  {
    id: "ecobin-iot",
    slug: "ecobin-iot-waste-management",
    title: {
      en: "EcoBin – IoT Waste Management",
      id: "EcoBin – Pengelolaan Sampah Berbasis IoT",
    },
    category: "IoT",
    year: "2024",
    featuredTag: {
      en: "Smart Monitoring · Sustainability Concept",
      id: "Pemantauan Real-Time · Konsep Keberlanjutan",
    },
    shortDescription: {
      en: "An IoT-based waste management concept designed to monitor waste-bin fill capacity in real time using sensors to encourage recycling and cleaner, smarter environments.",
      id: "Konsep pengelolaan sampah berbasis IoT yang memantau kapasitas tempat sampah secara real-time melalui sensor untuk mendorong daur ulang dan lingkungan yang bersih serta cerdas.",
    },
    problemStatement: {
      en: "Manual waste collection schedules often result in overflowing public bins or inefficient collection routes due to a lack of real-time fill-level visibility.",
      id: "Jadwal pengangkutan sampah manual kerap memicu tempat sampah meluap atau rute pengumpulan yang kurang efisien karena ketiadaan visibilitas kapasitas secara real-time.",
    },
    objectives: {
      en: [
        "Monitor waste-bin fill capacity in real time via sensor telemetry.",
        "Improve waste collection efficiency and encourage structured recycling habits.",
        "Promote cleaner, smarter, and sustainable urban or campus environments.",
      ],
      id: [
        "Memantau kapasitas tempat sampah secara real-time melalui telemetri sensor.",
        "Meningkatkan efisiensi pengelolaan sampah dan mendorong kebiasaan daur ulang.",
        "Mendukung terciptanya lingkungan yang lebih bersih, cerdas, dan berkelanjutan.",
      ],
    },
    methodology: {
      en: [
        "Designed an IoT sensor-to-monitoring architecture tracking waste-bin fill thresholds.",
        "Structured real-time status states for collection readiness and recycling encouragement.",
        "Defined practical Information Systems integration concepts for smart waste operations.",
      ],
      id: [
        "Merancang arsitektur sensor IoT ke sistem pemantauan untuk melacak ambang batas kapasitas sampah.",
        "Menyusun status pemantauan real-time guna mendukung kesiapan pengangkutan dan daur ulang.",
        "Merumuskan konsep integrasi sistem informasi untuk operasional pengelolaan sampah cerdas.",
      ],
    },
    tools: [
      "IoT Concept",
      "Sensor Monitoring",
      "Real-Time Telemetry",
      "Systems Analysis",
      "Sustainability",
    ],
    outcomes: {
      en: [
        "Defined a real-time sensor monitoring workflow geared toward smarter collection efficiency and sustainability.",
      ],
      id: [
        "Menghasilkan rancangan alur pemantauan sensor real-time yang berfokus pada efisiensi pengelolaan sampah dan keberlanjutan.",
      ],
    },
    visualVariant: "iot",
  },
  {
    id: "foofunds-uiux",
    slug: "foofunds-food-waste-solution",
    title: {
      en: "Foofunds – Food Waste Solution",
      id: "Foofunds – Solusi Pengurangan Limbah Makanan",
    },
    category: "UI/UX",
    year: "2024",
    featuredTag: {
      en: "Mobile App UI/UX · SDG Zero Hunger",
      id: "Desain UI/UX Aplikasi Mobile · SDG Zero Hunger",
    },
    shortDescription: {
      en: "A mobile application UI/UX concept connecting food businesses with charitable organizations to reduce surplus food waste and support SDG Zero Hunger.",
      id: "Konsep UI/UX aplikasi mobile yang menghubungkan pelaku bisnis makanan dengan organisasi amal untuk mengurangi limbah makanan serta mendukung SDG Zero Hunger.",
    },
    problemStatement: {
      en: "Surplus edible food from culinary businesses frequently goes to waste while charitable communities lack a transparent, easy-to-coordinate distribution channel.",
      id: "Makanan berlebih yang masih layak konsumsi dari bisnis kuliner sering terbuang, sementara organisasi amal membutuhkan saluran distribusi yang transparan dan mudah dikoordinasikan.",
    },
    objectives: {
      en: [
        "Bridge food businesses and charitable organizations through an intuitive mobile experience.",
        "Establish transparent donation listing, matching, and distribution tracking flows.",
        "Align digital product design with UN Sustainable Development Goal 2 (Zero Hunger).",
      ],
      id: [
        "Menjembatani bisnis makanan dan lembaga amal melalui pengalaman aplikasi mobile yang intuitif.",
        "Menciptakan alur pencatatan, pencocokan, dan pelacakan distribusi donasi yang transparan.",
        "Menyelaraskan desain produk digital dengan tujuan SDG Zero Hunger.",
      ],
    },
    methodology: {
      en: [
        "Mapped donor (food business) and recipient (charity) user journeys.",
        "Applied an iterative UI/UX design approach prioritizing clarity, trust, and low-friction donation handoffs.",
        "Designed transparent distribution status screens and clean mobile component patterns.",
      ],
      id: [
        "Memetakan alur pengguna dari sisi donatur (bisnis makanan) maupun penerima (organisasi amal).",
        "Menerapkan pendekatan desain iteratif untuk memastikan antarmuka yang intuitif dan tepercaya.",
        "Merancang tampilan status distribusi donasi yang transparan pada antarmuka mobile.",
      ],
    },
    tools: [
      "UI/UX Design",
      "Mobile App Concept",
      "Iterative Design",
      "User Flow Mapping",
      "SDG Zero Hunger",
    ],
    outcomes: {
      en: [
        "Delivered an intuitive mobile app UI/UX concept enabling transparent surplus-food donation workflows.",
      ],
      id: [
        "Menghasilkan konsep UI/UX aplikasi mobile yang intuitif dengan sistem distribusi donasi yang transparan.",
      ],
    },
    visualVariant: "uiux",
  },
  {
    id: "ecommerce-website-prototype",
    slug: "ecommerce-website-prototype",
    title: {
      en: "E-Commerce Website Prototype",
      id: "Prototipe Website E-Commerce",
    },
    category: "Web Development",
    year: "2024",
    featuredTag: {
      en: "Interactive Frontend · Storefront Flow",
      id: "Frontend Interaktif · Alur Belanja",
    },
    shortDescription: {
      en: "A responsive, user-friendly frontend e-commerce prototype featuring an interactive product catalog and shopping cart to simulate a smooth online shopping experience.",
      id: "Prototipe frontend website e-commerce yang responsif dan ramah pengguna dengan katalog produk interaktif serta keranjang belanja untuk mensimulasikan pengalaman belanja daring.",
    },
    problemStatement: {
      en: "Designing an approachable online storefront requires seamless browsing-to-cart interactions and responsive layouts across desktop and mobile viewports.",
      id: "Membangun storefront daring yang nyaman membutuhkan interaksi mulus dari eksplorasi katalog hingga keranjang belanja di berbagai ukuran layar.",
    },
    objectives: {
      en: [
        "Implement an interactive product catalog with clean visual hierarchy.",
        "Build a functional shopping cart simulation for adding, updating, and reviewing items.",
        "Deliver a responsive, user-friendly layout across mobile and desktop screens.",
      ],
      id: [
        "Mengimplementasikan katalog produk interaktif dengan hierarki visual yang bersih.",
        "Membangun simulasi sistem keranjang belanja yang responsif dan mudah digunakan.",
        "Menghadirkan tata letak frontend yang adaptif untuk layar mobile maupun desktop.",
      ],
    },
    methodology: {
      en: [
        "Structured semantic HTML, modular CSS, and client-side JavaScript state for catalog and cart updates.",
        "Focused on responsive grid adaptation and intuitive purchase simulation states.",
      ],
      id: [
        "Menyusun struktur HTML semantik, CSS modular, dan logika JavaScript untuk pembaruan katalog serta keranjang.",
        "Mengoptimalkan grid responsif dan alur simulasi belanja daring yang mulus.",
      ],
    },
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
      "Product Catalog UI",
      "Shopping Cart Logic",
    ],
    outcomes: {
      en: [
        "Produced a responsive frontend prototype demonstrating interactive catalog browsing and shopping cart state management.",
      ],
      id: [
        "Menghasilkan prototipe frontend responsif dengan katalog produk interaktif dan manajemen keranjang belanja.",
      ],
    },
    visualVariant: "ecommerce",
  },
];