import type { Metadata } from "next";

// page.tsx is a client component, which cannot export metadata
export const metadata: Metadata = {
  // A plain string here would drop the root template for the project pages below
  title: { default: "Projects", template: "%s - Andika Huga" },
  description: "Websites, mobile apps, logos and AI products designed and built by Andika Huga.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
