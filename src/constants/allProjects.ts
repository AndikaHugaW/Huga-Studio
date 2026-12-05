import { projects as originalProjects, type Project } from "./projects";

// Every project listed on /projects. The home page helix shows the same list
// (minus entries that still use a placeholder image), so both stay in step.
export const ALL_PROJECTS: Project[] = Array.from({ length: 20 }, (_, i) => {
  const original = originalProjects[i % originalProjects.length];
  const isOriginal = i < originalProjects.length;
  let title = isOriginal ? original.title : (i + 1).toString().padStart(2, "0");

  let category = original.category;
  let description = original.description;
  let tags = original.tags;
  let previewImages = original.previewImages;

  if (i === 6) {
    title = "Oxen Ai";
    category = "AI";
    description =
      "Oxen Ai is a next-generation SaaS platform engineered to democratize artificial intelligence. Built for scale and speed, it transforms complex data pipelines into intuitive, visual workflows.";
    tags = ["AI SAAS", "MACHINE LEARNING", "UX/UI DESIGN"];
    previewImages = [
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
    ];
  }
  if (i === 7) {
    title = "Vivet";
    category = "Logo Design";
    description =
      "Vivet is an unapologetic, high-octane streetwear brand born in Indonesia. Fusing urban grit with premium aesthetics, Vivet redefines modern street culture.";
    tags = ["BRANDING", "STREETWEAR", "LOGO DESIGN"];
    previewImages = [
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
    ];
  }
  if (i === 8) {
    title = "Islamy Academy AI";
    category = "AI";
    description =
      "An intelligent e-learning ecosystem designed to modernize Islamic education with personalized AI pathing and smart interactive tools.";
    tags = ["EdTech", "AI", "Website"];
  }
  if (i === 9) { title = "Veraflora"; category = "Logo Design"; tags = ["Branding", "Logo Design", "UI/UX"]; }
  if (i === 10) { title = "Nexa"; category = "Logo Design"; tags = ["Branding", "Logo Design", "UI/UX"]; }

  let image = original.image;
  if (i === 6) image = "/images/projects/oxen-ai.webp";
  else if (i === 7) image = "/images/projects/vivet-v2.webp";
  else if (i === 8) image = "/images/projects/islamy-web.webp";
  else if (i >= 9) image = "https://placehold.co/800x500/111111/111111/png";

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const year = 2024 + (i % 3);
  const month = months[i % months.length];
  const day = ((i * 7) % 28) + 1;
  const date = `${day} ${month} ${year}`;

  return { ...original, id: i + 1, title, category, description, tags, image, date, previewImages };
});

const PLACEHOLDER_HOST = "placehold.co";

/** Projects with a real screenshot: the ones worth showing on the home page helix. */
export const SHOWCASE_PROJECTS = ALL_PROJECTS.filter((p) => !p.image.includes(PLACEHOLDER_HOST));

/** Year from a "1 Jan 2024" style date. */
export const projectYear = (p: Project) => p.date?.split(" ").pop() ?? "";
