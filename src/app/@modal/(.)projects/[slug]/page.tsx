import { notFound } from "next/navigation";
import ProjectModal from "@/components/ui/ProjectModal";
import { findProject } from "@/constants/allProjects";

/** Shown instead of the project's page when a visitor clicks a card on this site. */
export default function ProjectPopup({ params }: { params: { slug: string } }) {
  const project = findProject(params.slug);
  if (!project) notFound();
  return <ProjectModal project={project} />;
}
