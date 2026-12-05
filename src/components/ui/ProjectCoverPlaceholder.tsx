import type { Project } from "@/constants/projects";

/** Stands in for a project's cover until its image file is added. */
export default function ProjectCoverPlaceholder({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#16161a] to-[#0a0a0c] text-center ${className}`}
    >
      <span className="font-nippo text-2xl md:text-3xl text-white/80">{project.title}</span>
      <span className="text-[10px] font-sf-pro uppercase tracking-[0.25em] text-white/35">{project.category}</span>
    </div>
  );
}
