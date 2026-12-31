// All translatable copy for the site. `en` defines the shape; `id` must match it.

const en = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    contactMe: "Contact Me",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backHome: "Back to home",
    menu: "Menu",
    ideaLine1: "Have an idea in mind?",
    ideaLine2: "Let's build it together.",
    contactCta: "Contact me",
    switchLanguage: "Switch language",
  },

  hero: {
    services: ["Branding", "UI UX", "Website Dev", "Mobile App"],
    stats: ["Years Experience", "Brand Recognition", "Happy Clients", "Project Completed"],
    descLines: [
      "We dont just design. We strip away the",
      "noise leaving only what matters timeless",
      "visuals, and brand that breathe.",
    ],
    taglineLine1: "I'm A Full Stack Developer",
    taglineLine2: "With 3+ Years Of Experience",
    getStarted: "Get Started",
    photoAlt: "Andika Huga - Full Stack Developer",
  },

  welcome: {
    before: "Huga Studio brings everything together - connecting ",
    people: "people",
    tasks: "tasks",
    and: "and",
    workflows: "workflows",
    after: " into one clear, flexible workspace.",
    portraitAlt: "Andika Huga in a white hoodie",
    role: "Full Stack Developer",
    experience: ["3+ years of", "experience"],
    channels: "Ways to reach Huga",
    copy: "Copy",
    message: "Hi Huga, let's work on my",
    chooseService: "What do you need?",
    send: "Continue in the contact form",
    steps: ["Brief", "Design", "Build"],
    boardColumns: ["To do", "Done"],
    boardTasks: ["Write brief", "Design site", "Build site"],
    boardTitle: "Every step on one board",
    boardNote: "Watch each task move from to do to done.",
    others: ["You", "Team"],
    editing: "editing",
    designTitle: "Design together, live",
    designNote: "You see every change as it is made.",
    flowTitle: "From brief to live site",
    flowNote: "Design, code and database in one flow.",
  },

  pricing: {
    label: "Pricing",
    titleLine1: "Flexible Solutions for Every",
    titleLine2: "Digital Product Journey",
    description:
      "From brand identity to scalable digital products, we help startups and businesses build memorable experiences that drive growth, engagement, and long-term success.",
    startingFrom: "Starting from",
    perProject: "/project",
    choose: "Choose",
    servicesLabel: "Choose a service",
    // One entry per tab. Each has three plans, in order: Basic, Pro, Enterprise.
    services: [
      {
        name: "Logo",
        plans: [
          {
            description: "A finished mark, ready to use.",
            features: [
              "Logo design",
              "Color, black and white versions",
              "SVG, PNG and PDF files",
            ],
          },
          {
            description: "The mark, plus the rules that keep it consistent.",
            features: [
              "Everything in Basic",
              "Construction grid and clear space",
              "Brand colors and typography",
              "Brand guidelines document",
            ],
          },
          {
            description: "A full identity for print, screen and social.",
            features: [
              "Everything in Pro",
              "Business card and letterhead",
              "App icon and social media assets",
              "Templates your team can edit",
            ],
          },
        ],
      },
      {
        name: "UI UX",
        plans: [
          {
            description: "One key screen, from wireframe to final design.",
            features: [
              "Wireframe",
              "High-fidelity UI design",
              "Figma source file",
            ],
          },
          {
            description: "A complete user flow you can click through.",
            features: [
              "Everything in Basic",
              "User research and user flow",
              "Interactive prototype",
              "Mobile and desktop layouts",
            ],
          },
          {
            description: "A design system your product can grow on.",
            features: [
              "Everything in Pro",
              "Component library",
              "Usability testing",
              "Developer handoff",
            ],
          },
        ],
      },
      {
        name: "Website",
        plans: [
          {
            description: "A single landing page, live on your domain.",
            features: [
              "Responsive landing page",
              "Contact form",
              "Basic SEO setup",
            ],
          },
          {
            description: "A multi-page site you can update yourself.",
            features: [
              "Everything in Basic",
              "Multiple pages",
              "CMS to edit your content",
              "Performance optimization",
            ],
          },
          {
            description: "A web app with accounts, data and an admin side.",
            features: [
              "Everything in Pro",
              "Database and API integration",
              "User login and admin dashboard",
              "Post-launch support",
            ],
          },
        ],
      },
      {
        name: "Mobile App",
        plans: [
          {
            description: "A clickable prototype to test your idea.",
            features: [
              "Core app screens",
              "Clickable prototype",
              "Preview on your own phone",
            ],
          },
          {
            description: "A working app for iOS and Android.",
            features: [
              "Everything in Basic",
              "iOS and Android build",
              "Login and push notifications",
              "App store submission",
            ],
          },
          {
            description: "An app with its own backend and admin side.",
            features: [
              "Everything in Pro",
              "Backend and admin dashboard",
              "Payment integration",
              "Post-launch support",
            ],
          },
        ],
      },
    ],
  },

  about: {
    // One entry per line. The first line starts with the Huga Studio® wordmark
    statement: [
      "— a creative",
      "studio cultivating bold brands,",
      "beautiful websites, and ideas",
      "that refuse to be ordinary.",
    ],
    view: "View",
    workAlt: "work",
    services: [
      { title: "Mobile Developer", tags: "iOS, Android, React Native" },
      { title: "Website Developer", tags: "Next.js, Web Apps, E-commerce" },
      { title: "UI/UX Design", tags: "Product Design, Prototyping" },
      { title: "Logo Design", tags: "Branding, Identity" },
    ],
  },

  projects: {
    headlineLine1: "Built for you.",
    headlineLine2: "Without limits.",
    allProjects: "All projects",
    scroll: "Scroll",
    open: "Open project",
  },

  testimonials: {
    label: "Testimonials",
    heading: "What my clients say",
    title: "Trusted by Clients",
    subtitle: "Trusted by businesses worldwide to deliver exceptional digital experiences.",
    viewProject: "View the {project} project",
    previous: "Previous",
    next: "Next",
    of: "of",
    // keyPhrase must appear word for word in quote. alt describes the screenshot, scope fills in for a missing one
    items: [
      {
        quote: "The digital showroom and test-drive booking now live on one website. Andika’s work was tidy, and he communicated well throughout.",
        keyPhrase: "digital showroom",
        alt: "Home page of the Honda Pekalongan website: two Honda Accords beside a text about the official showroom and a button to view the collection",
        scope: "Official dealer website with a digital showroom and test-drive booking.",
      },
      {
        quote: "Andika understood what our dealership needed and turned it into a website that is clear and good to look at.",
        keyPhrase: "good to look at",
        alt: "",
        scope: "Website design and development for Chery Salatiga.",
      },
      {
        quote: "Building our website went smoothly. Our feedback was handled well until the result was right.",
        keyPhrase: "Building our website",
        alt: "",
        scope: "Official dealer website for KIA Semarang.",
      },
      {
        quote: "Andika helped bring our AI-based Islamic learning platform to life. It is modern and easy to use.",
        keyPhrase: "Islamic learning platform",
        alt: "Home page of the ISLAMY Academy website: an illustrated student in a hijab holding her books, beside a list of course features",
        scope: "E-learning platform for Islamic education, with AI.",
      },
      {
        quote: "The SYMBIOX website uses fairly complex machine learning, yet it stays easy to understand.",
        keyPhrase: "machine learning",
        alt: "",
        scope: "Agriculture website for SYMBIOX, powered by machine learning.",
      },
      {
        quote: "The look of our e-commerce website fits the character of the AERUN brand, and the shopping flow is clear.",
        keyPhrase: "e-commerce website",
        alt: "",
        scope: "E-commerce website for AERUN.",
      },
    ],
  },

  experience: {
    title: "My Experience",
    intro: "I take a product from the first sketch to the deployed site, with engineering and design in the same hands.",
    legend: "One square is one month.",
    items: [
      {
        role: "Full Stack Developer",
        company: "Honda Pekalongan",
        period: "1 Year",
        description: "Built the official dealer website, with a digital showroom and a test-drive booking system.",
      },
      {
        role: "Full Stack Developer",
        company: "KIA Masati Semarang",
        period: "1 Year",
        description: "Designed and built the official dealer website for KIA in Semarang.",
      },
      {
        role: "Full Stack Developer",
        company: "Chery Salatiga",
        period: "1 Year",
        description: "Designed and built the website for Chery Salatiga.",
      },
      {
        role: "Full Stack Developer, internship",
        company: "E-Softplay Agency",
        period: "6 Months",
        description:
          "Built internal web tools and client-facing applications. Worked with senior engineers on full-stack features, from REST API design to the front end, in production.",
      },
      {
        role: "UI / UX Designer",
        company: "Design agency",
        period: "3 Months",
        description:
          "Designed interfaces and user flows for client projects: wireframes, high-fidelity Figma designs, component libraries and specs for the developers.",
      },
      {
        role: "Logo & Brand Designer",
        company: "Freelance",
        period: "Present",
        description:
          "Brand identities from scratch, directly with clients: logos, type systems, color palettes, brand guidelines and visual collateral.",
      },
    ],
  },

  certificates: {
    badge: "Credentials",
    titleLine1: "Real technical capabilities",
    titleLine2: "validated through certifications",
    description:
      "Continuously expanding technical expertise and validation through rigorous, industry-recognized certification programs across software engineering and AI domains.",
  },

  faq: {
    badge: "Help & Info",
    items: [
      {
        question: "What services do you specialize in?",
        answer:
          "I specialize in Full Stack Development, UI/UX Design, and Mobile App Development. Whether you need a high-converting Landing Page, a complex SaaS Platform, or a functional Mobile Application, I deliver solutions tailored to your goals.",
      },
      {
        question: "Can you build SaaS platforms?",
        answer:
          "Yes, I have extensive experience building scalable SaaS applications. From database architecture (Supabase/PostgreSQL) and authentication to secure payment integration (Stripe) and interactive dashboards, I handle the full development lifecycle.",
      },
      {
        question: "Do you offer UI/UX Design services only?",
        answer:
          "Absolutely. If you already have a development team but need a world-class design, I can provide high-fidelity Figma designs, wireframes, interactive prototypes, and a complete design system.",
      },
      {
        question: "How long does a project typically take?",
        answer:
          "Timelines depend on the scope. A standard portfolio or landing page typically takes 1-3 weeks, while more complex projects like SaaS platforms or Mobile Apps may take 4-10 weeks. I prioritize quality while ensuring timely delivery.",
      },
      {
        question: "Do you provide post-launch support?",
        answer:
          "Yes, I believe in long-term partnerships. I provide post-launch support to ensure everything runs smoothly, as well as optional maintenance packages for updates, security patches, and feature enhancements.",
      },
    ],
    contactDirectly: "Contact us directly",
    stillUnsure: "Still Unsure?",
    askQuestion: "Ask a Question",
    quote: "My role is to make sure every client feels supported from day one.",
    role: "Full-stack Developer",
  },

  contact: {
    badge: "Ready to start?",
    title: "Contact Me",
    description: "Whether you have questions or just want to explore options, we're here.",
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      experience: "Experience",
      careers: "Careers",
      contact: "Contact",
    },
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email Address",
    emailPlaceholder: "email@address.com",
    message: "Description",
    messagePlaceholder: "Tell me about your project",
    termsBefore: "By submitting, you agree to our ",
    terms: "Terms",
    termsAnd: " and ",
    privacy: "Privacy Policy",
    basedLine1: "We are based",
    basedIn: "in ",
    location: "Solo, Indonesia",
    submit: "Let's Talk",
    sending: "Sending…",
    sent: "Sent! Thank you.",
    failed: "Failed to send. Please try again.",
    error: "Something went wrong. Please try again.",
  },

  footer: {
    headlineLine1: "Let's build",
    headlineLine2: "something great.",
    cta: "Contact Me",
    copyEmail: "Copy email address",
    copied: "Copied",
    navigation: "Navigation",
    social: "Social",
    location: "Location",
    more: "More",
    city: "Solo, Indonesia",
    localTime: "Local time",
    available: "Available for new projects",
    language: "Language",
    backToTop: "Back to top",
    newTab: "(opens in a new tab)",
    credit: "Designed & built by Andika Huga",
    privacy: "Privacy Policy",
  },

  modal: {
    available: "Available for work",
    save: "Save",
    saved: "Saved",
    like: "Like",
    liked: "Liked",
    close: "Close",
    body1:
      "This project represents a deep dive into modern user experience patterns, blending high-performance technology with an uncompromising aesthetic. Every interaction was designed to feel natural and intuitive, reducing friction while maximizing user engagement.",
    body2:
      "The technical architecture focuses on scalability and accessibility, ensuring that the platform performs flawlessly across all devices and network conditions.",
    client: "Client",
    role: "Role",
    roleValue: "Full Stack Developer & UI Designer",
    year: "Year",
    tools: "Tools",
    viewLive: "View Live Site",
    moreProjects: "More Projects",
    recommended: "Recommended for you",
    viewWork: "View Work",
  },

  projectsPage: {
    breadcrumb: "Home > Projects",
    title: "Selected Work",
    allProjects: "All Projects",
    galleryView: "Gallery View",
    viewCaseStudy: "View Case Study",
    noResults: "No projects found.",
    clearFilters: "Clear all filters",
    searchPlaceholder: "Search...",
    filter: "Filter",
    categories: {
      "All Projects": "All Projects",
      "UI / UX Design": "UI / UX Design",
      "Mobile App": "Mobile App",
      Website: "Website",
      "Logo Design": "Logo Design",
      "Machine Learning": "Machine Learning",
      AI: "AI",
    } as Record<string, string>,
  },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    projects: "Proyek",
    experience: "Pengalaman",
    contact: "Kontak",
    contactMe: "Hubungi Saya",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    backHome: "Kembali ke beranda",
    menu: "Menu",
    ideaLine1: "Punya ide di kepala?",
    ideaLine2: "Mari wujudkan bersama.",
    contactCta: "Hubungi saya",
    switchLanguage: "Ganti bahasa",
  },

  hero: {
    services: ["Branding", "UI UX", "Web Dev", "Aplikasi Mobile"],
    stats: ["Tahun Pengalaman", "Brand Dibangun", "Klien Puas", "Proyek Selesai"],
    descLines: [
      "Kami tidak sekadar mendesain. Kami membuang",
      "yang tidak perlu, menyisakan yang penting:",
      "visual abadi dan brand yang hidup.",
    ],
    taglineLine1: "Saya Seorang Full Stack Developer",
    taglineLine2: "Dengan 3+ Tahun Pengalaman",
    getStarted: "Hubungi Sekarang",
    photoAlt: "Andika Huga - Full Stack Developer",
  },

  welcome: {
    before: "Huga Studio menyatukan semuanya - menghubungkan ",
    people: "orang",
    tasks: "tugas",
    and: "dan",
    workflows: "alur kerja",
    after: " dalam satu ruang kerja yang jelas dan fleksibel.",
    portraitAlt: "Andika Huga memakai hoodie putih",
    role: "Full Stack Developer",
    experience: ["3+ tahun", "pengalaman"],
    channels: "Cara menghubungi Huga",
    copy: "Salin",
    message: "Halo Huga, saya butuh",
    chooseService: "Apa yang kamu butuhkan?",
    send: "Lanjutkan di formulir kontak",
    steps: ["Brief", "Desain", "Bangun"],
    boardColumns: ["Tugas", "Selesai"],
    boardTasks: ["Tulis brief", "Desain situs", "Bangun situs"],
    boardTitle: "Semua di satu papan",
    boardNote: "Lihat setiap tugas bergerak sampai selesai.",
    others: ["Kamu", "Tim"],
    editing: "mengedit",
    designTitle: "Desain bareng, langsung",
    designNote: "Setiap perubahan terlihat saat itu juga.",
    flowTitle: "Dari brief sampai rilis",
    flowNote: "Desain, kode, dan database dalam satu alur.",
  },

  pricing: {
    label: "Harga",
    titleLine1: "Solusi Fleksibel untuk Setiap",
    titleLine2: "Perjalanan Produk Digital",
    description:
      "Dari identitas brand hingga produk digital yang skalabel, kami membantu startup dan bisnis membangun pengalaman berkesan yang mendorong pertumbuhan, keterlibatan, dan kesuksesan jangka panjang.",
    startingFrom: "Mulai dari",
    perProject: "/proyek",
    choose: "Pilih",
    servicesLabel: "Pilih layanan",
    // One entry per tab. Each has three plans, in order: Basic, Pro, Enterprise.
    services: [
      {
        name: "Logo",
        plans: [
          {
            description: "Satu logo jadi yang siap dipakai.",
            features: [
              "Desain logo",
              "Versi berwarna, hitam, dan putih",
              "File SVG, PNG, dan PDF",
            ],
          },
          {
            description: "Logo beserta aturan agar tampil konsisten.",
            features: [
              "Semua yang ada di Basic",
              "Grid konstruksi dan ruang aman logo",
              "Warna dan tipografi brand",
              "Dokumen panduan brand",
            ],
          },
          {
            description: "Identitas lengkap untuk cetak, layar, dan media sosial.",
            features: [
              "Semua yang ada di Pro",
              "Kartu nama dan kop surat",
              "Ikon aplikasi dan aset media sosial",
              "Template yang bisa diedit tim Anda",
            ],
          },
        ],
      },
      {
        name: "UI UX",
        plans: [
          {
            description: "Satu layar utama, dari wireframe sampai desain akhir.",
            features: [
              "Wireframe",
              "Desain UI high-fidelity",
              "File sumber Figma",
            ],
          },
          {
            description: "Satu alur pengguna lengkap yang bisa diklik.",
            features: [
              "Semua yang ada di Basic",
              "Riset dan alur pengguna",
              "Prototipe interaktif",
              "Tampilan mobile dan desktop",
            ],
          },
          {
            description: "Design system untuk produk yang terus berkembang.",
            features: [
              "Semua yang ada di Pro",
              "Pustaka komponen",
              "Uji kegunaan",
              "Serah terima ke developer",
            ],
          },
        ],
      },
      {
        name: "Website",
        plans: [
          {
            description: "Satu landing page yang tayang di domain Anda.",
            features: [
              "Landing page responsif",
              "Formulir kontak",
              "Pengaturan SEO dasar",
            ],
          },
          {
            description: "Website multihalaman yang bisa Anda perbarui sendiri.",
            features: [
              "Semua yang ada di Basic",
              "Beberapa halaman",
              "CMS untuk mengubah konten",
              "Optimasi performa",
            ],
          },
          {
            description: "Aplikasi web dengan akun, data, dan panel admin.",
            features: [
              "Semua yang ada di Pro",
              "Integrasi database dan API",
              "Login pengguna dan dashboard admin",
              "Dukungan setelah rilis",
            ],
          },
        ],
      },
      {
        name: "Mobile App",
        plans: [
          {
            description: "Prototipe yang bisa diklik untuk menguji ide Anda.",
            features: [
              "Layar utama aplikasi",
              "Prototipe yang bisa diklik",
              "Pratinjau di ponsel Anda",
            ],
          },
          {
            description: "Aplikasi yang berjalan di iOS dan Android.",
            features: [
              "Semua yang ada di Basic",
              "Versi iOS dan Android",
              "Login dan notifikasi push",
              "Pengajuan ke app store",
            ],
          },
          {
            description: "Aplikasi dengan backend dan panel admin sendiri.",
            features: [
              "Semua yang ada di Pro",
              "Backend dan dashboard admin",
              "Integrasi pembayaran",
              "Dukungan setelah rilis",
            ],
          },
        ],
      },
    ],
  },

  about: {
    statement: [
      "— studio kreatif",
      "yang membangun brand berani,",
      "website yang indah, dan ide",
      "yang menolak jadi biasa.",
    ],
    view: "Lihat",
    workAlt: "karya",
    services: [
      { title: "Mobile Developer", tags: "iOS, Android, React Native" },
      { title: "Website Developer", tags: "Next.js, Web App, E-commerce" },
      { title: "Desain UI/UX", tags: "Desain Produk, Prototipe" },
      { title: "Desain Logo", tags: "Branding, Identitas" },
    ],
  },

  projects: {
    headlineLine1: "Dibuat untuk Anda.",
    headlineLine2: "Tanpa batas.",
    allProjects: "Semua proyek",
    scroll: "Gulir",
    open: "Buka proyek",
  },

  testimonials: {
    label: "Testimoni",
    heading: "Kata klien saya",
    title: "Dipercaya Klien",
    subtitle: "Dipercaya bisnis di berbagai negara untuk menghadirkan pengalaman digital yang luar biasa.",
    viewProject: "Lihat proyek {project}",
    previous: "Sebelumnya",
    next: "Berikutnya",
    of: "dari",
    // keyPhrase must appear word for word in quote. alt describes the screenshot, scope fills in for a missing one
    items: [
      {
        quote: "Showroom digital dan booking test drive sekarang ada di satu website. Andika mengerjakannya dengan rapi dan komunikatif.",
        keyPhrase: "Showroom digital",
        alt: "Beranda website Honda Pekalongan: dua Honda Accord di samping teks tentang showroom resmi dan tombol untuk melihat koleksi",
        scope: "Website resmi dealer dengan showroom digital dan booking test drive.",
      },
      {
        quote: "Andika memahami kebutuhan dealer kami dan menerjemahkannya menjadi website yang jelas dan enak dilihat.",
        keyPhrase: "enak dilihat",
        alt: "",
        scope: "Desain dan pengembangan website untuk Chery Salatiga.",
      },
      {
        quote: "Proses pembuatan website kami berjalan lancar. Masukan kami ditanggapi dengan baik sampai hasilnya sesuai.",
        keyPhrase: "pembuatan website kami",
        alt: "",
        scope: "Website resmi dealer KIA Semarang.",
      },
      {
        quote: "Andika membantu mewujudkan platform belajar Islam berbasis AI yang modern dan mudah dipakai.",
        keyPhrase: "platform belajar Islam",
        alt: "Beranda website ISLAMY Academy: ilustrasi pelajar berhijab yang memeluk buku, di samping daftar fitur kursus",
        scope: "Platform e-learning untuk pendidikan Islam, dengan AI.",
      },
      {
        quote: "Website SYMBIOX memakai machine learning yang cukup kompleks, tapi tampilannya tetap mudah dipahami.",
        keyPhrase: "machine learning",
        alt: "",
        scope: "Website pertanian SYMBIOX yang memakai machine learning.",
      },
      {
        quote: "Tampilan website e-commerce kami sesuai dengan karakter brand AERUN, dan alur belanjanya jelas.",
        keyPhrase: "website e-commerce",
        alt: "",
        scope: "Website e-commerce untuk AERUN.",
      },
    ],
  },

  experience: {
    title: "Pengalaman Saya",
    intro: "Saya menggarap produk dari sketsa pertama sampai situsnya online, dengan engineering dan desain di tangan yang sama.",
    legend: "Satu kotak berarti satu bulan.",
    items: [
      {
        role: "Full Stack Developer",
        company: "Honda Pekalongan",
        period: "1 Tahun",
        description: "Membangun website resmi dealer, lengkap dengan showroom digital dan sistem booking test drive.",
      },
      {
        role: "Full Stack Developer",
        company: "KIA Masati Semarang",
        period: "1 Tahun",
        description: "Mendesain dan membangun website resmi dealer KIA di Semarang.",
      },
      {
        role: "Full Stack Developer",
        company: "Chery Salatiga",
        period: "1 Tahun",
        description: "Mendesain dan membangun website untuk Chery Salatiga.",
      },
      {
        role: "Full Stack Developer, magang",
        company: "E-Softplay Agency",
        period: "6 Bulan",
        description:
          "Membangun tools web internal dan aplikasi untuk klien. Mengerjakan fitur full-stack bersama senior engineer, dari desain REST API sampai front end, langsung di produksi.",
      },
      {
        role: "UI / UX Designer",
        company: "Agensi desain",
        period: "3 Bulan",
        description:
          "Merancang antarmuka dan alur pengguna untuk proyek klien: wireframe, desain Figma high-fidelity, component library, dan spesifikasi untuk developer.",
      },
      {
        role: "Desainer Logo & Brand",
        company: "Freelance",
        period: "Sekarang",
        description:
          "Identitas brand dari nol, langsung bersama klien: logo, sistem tipografi, palet warna, panduan brand, dan materi visual.",
      },
    ],
  },

  certificates: {
    badge: "Kredensial",
    titleLine1: "Kemampuan teknis nyata",
    titleLine2: "yang tervalidasi lewat sertifikasi",
    description:
      "Terus memperluas keahlian teknis dan validasinya melalui program sertifikasi yang ketat dan diakui industri di bidang software engineering dan AI.",
  },

  faq: {
    badge: "Bantuan & Info",
    items: [
      {
        question: "Layanan apa saja yang Anda kuasai?",
        answer:
          "Saya fokus pada Full Stack Development, Desain UI/UX, dan Pengembangan Aplikasi Mobile. Baik Anda butuh Landing Page dengan konversi tinggi, Platform SaaS yang kompleks, maupun Aplikasi Mobile yang fungsional, saya menghadirkan solusi yang sesuai dengan tujuan Anda.",
      },
      {
        question: "Apakah Anda bisa membangun platform SaaS?",
        answer:
          "Ya, saya berpengalaman luas membangun aplikasi SaaS yang skalabel. Mulai dari arsitektur database (Supabase/PostgreSQL) dan autentikasi hingga integrasi pembayaran yang aman (Stripe) dan dashboard interaktif, saya menangani seluruh siklus pengembangan.",
      },
      {
        question: "Apakah Anda menerima jasa Desain UI/UX saja?",
        answer:
          "Tentu. Jika Anda sudah punya tim developer tetapi butuh desain kelas dunia, saya bisa menyediakan desain Figma high-fidelity, wireframe, prototipe interaktif, dan design system yang lengkap.",
      },
      {
        question: "Berapa lama biasanya sebuah proyek selesai?",
        answer:
          "Waktunya tergantung cakupan. Portofolio atau landing page standar biasanya 1-3 minggu, sedangkan proyek yang lebih kompleks seperti platform SaaS atau Aplikasi Mobile bisa 4-10 minggu. Saya mengutamakan kualitas sambil tetap tepat waktu.",
      },
      {
        question: "Apakah ada dukungan setelah peluncuran?",
        answer:
          "Ya, saya percaya pada kemitraan jangka panjang. Saya memberikan dukungan setelah peluncuran agar semuanya berjalan lancar, serta paket maintenance opsional untuk pembaruan, patch keamanan, dan pengembangan fitur.",
      },
    ],
    contactDirectly: "Hubungi kami langsung",
    stillUnsure: "Masih Ragu?",
    askQuestion: "Ajukan Pertanyaan",
    quote: "Tugas saya memastikan setiap klien merasa didukung sejak hari pertama.",
    role: "Full-stack Developer",
  },

  contact: {
    badge: "Siap memulai?",
    title: "Hubungi Saya",
    description: "Punya pertanyaan atau sekadar ingin melihat pilihan yang ada? Kami siap membantu.",
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      experience: "Pengalaman",
      careers: "Karier",
      contact: "Kontak",
    },
    name: "Nama",
    namePlaceholder: "Nama Anda",
    email: "Alamat Email",
    emailPlaceholder: "email@alamat.com",
    message: "Deskripsi",
    messagePlaceholder: "Ceritakan tentang proyek Anda",
    termsBefore: "Dengan mengirim, Anda menyetujui ",
    terms: "Ketentuan",
    termsAnd: " dan ",
    privacy: "Kebijakan Privasi",
    basedLine1: "Kami berbasis",
    basedIn: "di ",
    location: "Solo, Indonesia",
    submit: "Ayo Ngobrol",
    sending: "Mengirim…",
    sent: "Terkirim! Terima kasih.",
    failed: "Gagal mengirim. Silakan coba lagi.",
    error: "Terjadi kesalahan. Silakan coba lagi.",
  },

  footer: {
    headlineLine1: "Mari bangun",
    headlineLine2: "sesuatu yang hebat.",
    cta: "Hubungi Saya",
    copyEmail: "Salin alamat email",
    copied: "Tersalin",
    navigation: "Navigasi",
    social: "Sosial",
    location: "Lokasi",
    more: "Lainnya",
    city: "Solo, Indonesia",
    localTime: "Waktu lokal",
    available: "Tersedia untuk proyek baru",
    language: "Bahasa",
    backToTop: "Kembali ke atas",
    newTab: "(buka di tab baru)",
    credit: "Dirancang & dibangun oleh Andika Huga",
    privacy: "Kebijakan Privasi",
  },

  modal: {
    available: "Tersedia untuk proyek",
    save: "Simpan",
    saved: "Tersimpan",
    like: "Suka",
    liked: "Disukai",
    close: "Tutup",
    body1:
      "Proyek ini merupakan eksplorasi mendalam pola pengalaman pengguna modern, memadukan teknologi berperforma tinggi dengan estetika tanpa kompromi. Setiap interaksi dirancang agar terasa alami dan intuitif, mengurangi hambatan sekaligus memaksimalkan keterlibatan pengguna.",
    body2:
      "Arsitektur teknisnya berfokus pada skalabilitas dan aksesibilitas, memastikan platform berjalan mulus di semua perangkat dan kondisi jaringan.",
    client: "Klien",
    role: "Peran",
    roleValue: "Full Stack Developer & UI Designer",
    year: "Tahun",
    tools: "Tools",
    viewLive: "Lihat Situs",
    moreProjects: "Proyek Lainnya",
    recommended: "Rekomendasi untuk Anda",
    viewWork: "Lihat Karya",
  },

  projectsPage: {
    breadcrumb: "Beranda > Proyek",
    title: "Karya Pilihan",
    allProjects: "Semua Proyek",
    galleryView: "Tampilan Galeri",
    viewCaseStudy: "Lihat Studi Kasus",
    noResults: "Proyek tidak ditemukan.",
    clearFilters: "Hapus semua filter",
    searchPlaceholder: "Cari...",
    filter: "Filter",
    categories: {
      "All Projects": "Semua Proyek",
      "UI / UX Design": "Desain UI / UX",
      "Mobile App": "Aplikasi Mobile",
      Website: "Website",
      "Logo Design": "Desain Logo",
      "Machine Learning": "Machine Learning",
      AI: "AI",
    },
  },
};

export const dictionaries = { en, id };
export type Language = keyof typeof dictionaries;
