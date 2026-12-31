import { projects as originalProjects, type Project } from "./projects";

type ProjectEntry = Omit<Project, "id" | "date">;

// Projects that still need a cover: drop the file at the `image` path below,
// then delete that entry's `awaitingImage` line.
const NEW_PROJECTS: ProjectEntry[] = [
  {
    title: "SYMBIOX Logo",
    category: "Logo Design",
    image: "/images/projects/symbiox-logo.webp",
    awaitingImage: true,
    description: "Brand identity and logo system for SYMBIOX.",
    tags: ["BRANDING", "LOGO DESIGN"],
  },
  {
    title: "SYMBIOX App",
    category: "Mobile App",
    image: "/images/projects/symbiox-app.webp",
    awaitingImage: true,
    description: "Mobile app interface design for SYMBIOX.",
    tags: ["UI/UX DESIGN", "MOBILE APP"],
  },
  {
    title: "SYMBIOX Web",
    category: "Web Development",
    image: "/images/projects/symbiox-web.webp",
    awaitingImage: true,
    description: "Agriculture website for SYMBIOX, powered by machine learning.",
    tags: ["WEB DESIGN", "MACHINE LEARNING"],
  },
  {
    title: "Nusava Logo",
    category: "Logo Design",
    image: "/images/projects/nusava-logo.webp",
    awaitingImage: true,
    description: "Brand identity and logo system for Nusava.",
    tags: ["BRANDING", "LOGO DESIGN"],
  },
  {
    title: "Nusava App",
    category: "Mobile App",
    image: "/images/projects/nusava-app.webp",
    awaitingImage: true,
    description: "Mobile app interface design for Nusava.",
    tags: ["UI/UX DESIGN", "MOBILE APP"],
  },
  {
    title: "Nusava Web",
    category: "Web Development",
    image: "/images/projects/nusava-web.webp",
    awaitingImage: true,
    description: "Website design and development for Nusava.",
    tags: ["WEB DESIGN", "RESPONSIVE"],
  },
  {
    title: "Oxen AI Logo",
    category: "Logo Design",
    image: "/images/projects/oxen-ai-logo.webp",
    awaitingImage: true,
    description: "Brand identity and logo system for the Oxen AI platform.",
    tags: ["BRANDING", "LOGO DESIGN", "AI SAAS"],
  },
  {
    title: "Oxen AI App",
    category: "Mobile App",
    image: "/images/projects/oxen-ai-app.webp",
    awaitingImage: true,
    description: "Mobile app interface design for the Oxen AI platform.",
    tags: ["UI/UX DESIGN", "MOBILE APP", "AI SAAS"],
  },
  {
    title: "KIA Semarang Web",
    category: "Web Development",
    image: "/images/projects/kia-semarang-web.webp",
    awaitingImage: true,
    description: "Official dealer website for KIA Semarang.",
    tags: ["WEB DESIGN", "RESPONSIVE"],
  },
  {
    title: "Chery Salatiga Web",
    category: "Web Development",
    image: "/images/projects/chery-salatiga-web.webp",
    awaitingImage: true,
    description: "Website design and development for Chery Salatiga.",
    tags: ["WEB DESIGN", "RESPONSIVE"],
  },
  {
    title: "AERUN Web",
    category: "Web Development",
    image: "/images/projects/aerun-web.webp",
    awaitingImage: true,
    description: "E-commerce website for AERUN.",
    tags: ["WEB DESIGN", "E-COMMERCE"],
  },
];

const ENTRIES: ProjectEntry[] = [
  ...originalProjects,
  {
    title: "Oxen Ai",
    category: "AI",
    image: "/images/projects/oxen-ai.webp",
    description:
      "Oxen Ai is a next-generation SaaS platform engineered to democratize artificial intelligence. Built for scale and speed, it transforms complex data pipelines into intuitive, visual workflows.",
    tags: ["AI SAAS", "MACHINE LEARNING", "UX/UI DESIGN"],
    previewImages: [
      {
        src: "/images/projects/oxen-preview-1.webp",
        title: "Visual Identity & Branding",
        description:
          "Forging trust through design. The Oxen Ai visual identity strips away the complexity of artificial intelligence.",
      },
      {
        src: "/images/projects/oxen-preview-2.webp",
        title: "Intelligent Interface",
        description:
          "A command center built for clarity. Managing complex ML models has never felt this effortless.",
      },
    ],
  },
  {
    title: "Vivet",
    category: "Logo Design",
    image: "/images/projects/vivet-v2.webp",
    description:
      "Vivet is an unapologetic, high-octane streetwear brand born in Indonesia. Fusing urban grit with premium aesthetics, Vivet redefines modern street culture.",
    tags: ["BRANDING", "STREETWEAR", "LOGO DESIGN"],
    previewImages: [
      {
        src: "/images/projects/vivet-preview-1.webp",
        title: "Digital Ecosystem",
        description: "A seamless and premium shopping experience built across both web and mobile platforms.",
      },
      {
        src: "/images/projects/apparel.webp",
        title: "Signature Apparel",
        description: "Every piece is engineered for the streets, combining raw utilitarian aesthetics with premium heavyweight fabrics.",
      },
      {
        src: "/images/projects/label.webp",
        title: "The Flagship Experience",
        description: "A brutalist yet refined space designed to disrupt the traditional retail experience.",
      },
    ],
  },
  {
    title: "Islamy Academy AI",
    category: "AI",
    image: "/images/projects/islamy-web.webp",
    description:
      "An intelligent e-learning ecosystem designed to modernize Islamic education with personalized AI pathing and smart interactive tools.",
    tags: ["EdTech", "AI", "Website"],
  },
  ...NEW_PROJECTS,
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Every project listed on /projects. The home page helix shows the ones with a cover. */
export const ALL_PROJECTS: Project[] = ENTRIES.map((entry, i) => ({
  ...entry,
  id: i + 1,
  date: `${((i * 7) % 28) + 1} ${MONTHS[i % MONTHS.length]} ${2024 + (i % 3)}`,
}));

/** Projects with a real screenshot: the ones worth showing on the home page helix. */
export const SHOWCASE_PROJECTS = ALL_PROJECTS.filter((p) => !p.awaitingImage);

/** Year from a "1 Jan 2024" style date. */
export const projectYear = (p: Project) => p.date?.split(" ").pop() ?? "";

/** The project's own page. Renaming a project changes its link. */
export const projectHref = (p: Project) => `/projects/${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export const findProject = (slug: string) => ALL_PROJECTS.find((p) => projectHref(p) === `/projects/${slug}`);
