import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ProjectDetails from "@/components/ui/ProjectDetails";
import { ALL_PROJECTS, findProject, projectHref } from "@/constants/allProjects";
import { textureUrl } from "@/components/projects/projectsData";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export const generateStaticParams = () => ALL_PROJECTS.map((p) => ({ slug: projectHref(p).split("/").pop() }));

export function generateMetadata({ params }: Props): Metadata {
  const project = findProject(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    ...(project.awaitingImage
      ? // Nothing to show yet, so search engines are asked to wait for the cover
        { robots: { index: false } }
      : // Through the image optimizer: it turns the WebP cover into a JPEG for apps that don't take WebP
        { openGraph: { type: "website", images: [{ url: textureUrl(project.image), alt: project.title }] } }),
  };
}

export default function ProjectPage({ params }: Props) {
  const project = findProject(params.slug);
  if (!project) notFound();
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <div className="relative max-w-[1440px] mx-auto pt-32 pb-24">
        <ProjectDetails project={project} />
      </div>
      <Footer />
    </main>
  );
}
