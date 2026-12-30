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
    // Short labels for phones and tablets
    years: "3+ years",
    checklist: ["Grid & spacing", "Colors & type", "Guidelines"],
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
    selected: "Selected Projects",
    headlineLine1: "Built for you.",
    headlineLine2: "Without limits.",
    allProjects: "All projects",
    scroll: "Scroll",
    open: "Open project",
  },

  testimonials: {
    label: "Testimonials",
    heading: "What my clients say",
    prev: "Previous testimonial",
    next: "Next testimonial",
    title: "Trusted by Clients",
    subtitle: "Trusted by businesses worldwide to deliver exceptional digital experiences.",
    quotes: [
      "Andika delivered an exceptional website that exceeded our expectations. His attention to detail and understanding of modern design trends is remarkable.",
      "Working with Huga was a game-changer for our business. The SaaS platform he built is intuitive, fast, and our customers love it.",
      "The mobile app design was exactly what we envisioned. Clean, modern, and user-friendly. Highly recommend his services!",
      "Andika's expertise in full-stack development helped us launch our platform 2 months ahead of schedule. Outstanding work!",
      "The UI/UX redesign increased our conversion rate by 40%. His understanding of user behavior is exceptional.",
      "From concept to deployment, Andika handled everything professionally. Our e-commerce site is now performing better than ever.",
      "The landing page he created for our startup helped us secure our seed funding. Incredible design work!",
      "Responsive, creative, and technically brilliant. Andika is the go-to developer for any serious project.",
      "The website performance optimization he did cut our load time by 60%. Our SEO rankings improved significantly.",
    ],
  },

  experience: {
    label: "Work History",
    title: "My Experience",
    introBefore: "A solo practitioner combining ",
    introEngineering: "engineering depth",
    introAnd: " and ",
    introDesign: "design sensibility",
    introAfter: " — delivering complete digital products, end to end.",
    roles: "Roles",
    items: [
      {
        role: "Full Stack Developer",
        company: "E-Softplay Agency",
        period: "6 Months",
        type: "Internship",
        description:
          "Internship at E-Softplay Agency building internal web tools and client-facing applications. Collaborated closely with senior engineers on full-stack features — from REST API design to front-end implementation in a real production environment.",
      },
      {
        role: "UI / UX Designer",
        company: "Agency",
        period: "3 Months",
        type: "UI/UX Design",
        description:
          "Joined a design agency to craft user interfaces and experience flows for client projects. Responsible for wireframing, high-fidelity Figma designs, component libraries, and handing off specs to developers.",
      },
      {
        role: "Logo & Brand Designer",
        company: "Freelance",
        period: "Present",
        type: "Branding",
        description:
          "Working independently with clients to craft brand identities from the ground up — logo design, typography systems, color palettes, brand guidelines, and visual collateral that communicate clearly and last.",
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
    getStarted: "Mulai Sekarang",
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
    years: "3+ tahun",
    checklist: ["Grid & jarak", "Warna & huruf", "Panduan"],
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
    selected: "Proyek Pilihan",
    headlineLine1: "Dibuat untuk Anda.",
    headlineLine2: "Tanpa batas.",
    allProjects: "Semua proyek",
    scroll: "Gulir",
    open: "Buka proyek",
  },

  testimonials: {
    label: "Testimoni",
    heading: "Kata klien saya",
    prev: "Testimoni sebelumnya",
    next: "Testimoni berikutnya",
    title: "Dipercaya Klien",
    subtitle: "Dipercaya bisnis di berbagai negara untuk menghadirkan pengalaman digital yang luar biasa.",
    quotes: [
      "Andika menghadirkan website luar biasa yang melampaui ekspektasi kami. Perhatiannya pada detail dan pemahamannya tentang tren desain modern sangat mengesankan.",
      "Bekerja dengan Huga mengubah bisnis kami. Platform SaaS yang ia bangun intuitif, cepat, dan pelanggan kami menyukainya.",
      "Desain aplikasi mobile-nya persis seperti yang kami bayangkan. Bersih, modern, dan mudah digunakan. Sangat merekomendasikan jasanya!",
      "Keahlian Andika di full-stack development membantu kami meluncurkan platform 2 bulan lebih cepat dari jadwal. Kerja yang luar biasa!",
      "Redesain UI/UX-nya meningkatkan conversion rate kami sebesar 40%. Pemahamannya tentang perilaku pengguna sangat luar biasa.",
      "Dari konsep hingga deployment, Andika menangani semuanya dengan profesional. Situs e-commerce kami kini berperforma lebih baik dari sebelumnya.",
      "Landing page yang ia buat untuk startup kami membantu kami mendapatkan pendanaan awal. Karya desain yang luar biasa!",
      "Responsif, kreatif, dan brilian secara teknis. Andika adalah developer andalan untuk proyek serius apa pun.",
      "Optimasi performa website yang ia lakukan memangkas waktu muat kami hingga 60%. Peringkat SEO kami meningkat signifikan.",
    ],
  },

  experience: {
    label: "Riwayat Kerja",
    title: "Pengalaman Saya",
    introBefore: "Praktisi mandiri yang memadukan ",
    introEngineering: "kedalaman engineering",
    introAnd: " dan ",
    introDesign: "kepekaan desain",
    introAfter: " — menghadirkan produk digital yang utuh, dari awal hingga akhir.",
    roles: "Peran",
    items: [
      {
        role: "Full Stack Developer",
        company: "E-Softplay Agency",
        period: "6 Bulan",
        type: "Magang",
        description:
          "Magang di E-Softplay Agency membangun tools web internal dan aplikasi untuk klien. Bekerja sama erat dengan senior engineer pada fitur full-stack — dari desain REST API hingga implementasi front-end di lingkungan produksi nyata.",
      },
      {
        role: "UI / UX Designer",
        company: "Agensi",
        period: "3 Bulan",
        type: "Desain UI/UX",
        description:
          "Bergabung dengan agensi desain untuk merancang antarmuka dan alur pengalaman pengguna bagi proyek klien. Bertanggung jawab atas wireframe, desain Figma high-fidelity, component library, dan serah terima spesifikasi ke developer.",
      },
      {
        role: "Desainer Logo & Brand",
        company: "Freelance",
        period: "Sekarang",
        type: "Branding",
        description:
          "Bekerja mandiri bersama klien untuk membangun identitas brand dari nol — desain logo, sistem tipografi, palet warna, panduan brand, dan materi visual yang komunikatif dan tahan lama.",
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
