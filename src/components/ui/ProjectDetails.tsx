"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Project } from "@/constants/projects";
import { SHOWCASE_PROJECTS, projectHref } from "@/constants/allProjects";
import { projectShimmerBlur } from "@/lib/image-placeholder";
import ProjectCoverPlaceholder from "@/components/ui/ProjectCoverPlaceholder";

const formatTag = (tag: string) => {
  const tagMap: Record<string, string> = {
    "NEXT.JS": "Next.js",
    "SUPABASE": "Supabase",
    "SCIKIT-LEARN": "Scikit-learn",
    "API INTEGRATION": "API Integration",
    "FIGMA": "Figma",
    "UX/UI DESIGN": "UI/UX Design",
    "UI/UX DESIGN": "UI/UX Design",
    "MOBILE OPTIMIZATION": "Mobile Optimization",
    "USABILITY TESTING": "Usability Testing",
    "WEB DESIGN": "Web Design",
    "RESPONSIVE": "Responsive",
    "UI/UX": "UI/UX",
    "FLUTTER": "Flutter",
    "FIREBASE": "Firebase",
    "DART": "Dart",
    "AI SAAS": "AI SaaS",
    "MACHINE LEARNING": "Machine Learning",
    "BRANDING": "Branding",
    "STREETWEAR": "Streetwear",
    "LOGO DESIGN": "Logo Design"
  };
  
  const upperTag = tag.toUpperCase();
  if (tagMap[upperTag]) return tagMap[upperTag];
  
  return tag
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/** Everything about one project: the content of its page and of its popup. */
export default function ProjectDetails({ project, inModal = false }: { project: Project; inModal?: boolean }) {
  const { t } = useLanguage();
  const recommendations = SHOWCASE_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <>
      {!inModal && (
        <div className="px-6 md:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-black/60 hover:text-black transition-colors duration-200 font-sf-pro text-xs uppercase tracking-[0.25em]"
          >
            {t.projectsPage.breadcrumb}
          </Link>
        </div>
      )}

      {/* ── HERO IMAGE ── */}
      <div className="w-full px-6 md:px-10 pt-8">
        <div className="w-full overflow-hidden rounded-2xl bg-[#f4f4f5] ring-1 ring-black/[0.06]">
          {project.awaitingImage ? (
            <ProjectCoverPlaceholder project={project} className="w-full aspect-video" />
          ) : (
          <Image
            src={project.image}
            alt={project.title}
            width={1440}
            height={810}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1440px"
            className="w-full h-auto object-contain"
            quality={85}
            placeholder="blur"
            blurDataURL={projectShimmerBlur}
            loading="eager"
          />
          )}
        </div>
      </div>

      {/* ── PROJECT TITLE ── */}
      <div className="px-6 md:px-10 pt-12 pb-8">
        <h1 className="text-3xl md:text-5xl font-black text-black mb-6 leading-tight">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span key={i} className="px-3.5 py-1.5 bg-black/[0.03] border border-black/[0.06] rounded-md text-xs font-normal text-black/70 font-sf-pro transition-colors duration-300 hover:bg-black/[0.06]">
              {formatTag(tag)}
            </span>
          ))}
        </div>
      </div>

      {/* ── TWO COLUMN BODY ── */}
      <div className="px-6 md:px-10 pb-20 grid lg:grid-cols-12 gap-12 lg:gap-20 border-t border-black/[0.06] pt-12">
        <div className="lg:col-span-8 space-y-6">
          <p className="text-xl text-black/80 leading-relaxed font-normal font-satoshi">
            {project.description}
          </p>
          <div className="pt-8 space-y-8 text-black/60 leading-relaxed font-normal font-satoshi">
            <p>
              {t.modal.body1}
            </p>
            <p>
              {t.modal.body2}
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-normal uppercase tracking-[0.2em] text-black/40 font-sf-pro">{t.modal.client}</span>
              <p className="text-black font-normal font-sf-pro">Huga Studio Inc.</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-normal uppercase tracking-[0.2em] text-black/40 font-sf-pro">{t.modal.role}</span>
              <p className="text-black font-normal font-sf-pro">{t.modal.roleValue}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-normal uppercase tracking-[0.2em] text-black/40 font-sf-pro">{t.modal.year}</span>
              <p className="text-black font-normal font-sf-pro">2024</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-normal uppercase tracking-[0.2em] text-black/40 font-sf-pro">{t.modal.tools}</span>
              <div className="flex flex-wrap gap-2 pt-2">
                {["React", "Next.js", "Framer", "Tailwind"].map(tool => (
                  <span key={tool} className="text-[11px] font-normal text-black/60 bg-black/5 px-2.5 py-1 rounded-md border border-black/[0.06] font-sf-pro">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.link && (
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full py-4 bg-black text-white font-black rounded-xl hover:bg-[#0066ff] transition-colors duration-300"
            >
              {t.modal.viewLive}
            </a>
          )}
        </div>
      </div>

      {/* ── PREVIEW IMAGES ── */}
      {project.previewImages && project.previewImages.length > 0 && (
        <div className="px-6 md:px-10 py-16 border-t border-black/[0.06]">
          <div className="flex flex-col gap-10 md:gap-16">
            {project.previewImages.map((img: any, idx) => {
              const src = typeof img === 'string' ? img : img.src;
              const title = typeof img === 'string' ? null : img.title;
              const description = typeof img === 'string' ? null : img.description;
              
              return (
                <div key={idx} className="flex flex-col gap-6">
                  <div className="w-full overflow-hidden rounded-2xl bg-[#f4f4f5] ring-1 ring-black/[0.06] group">
                    <Image
                      src={src}
                      alt={title || `${project.title} Preview ${idx + 1}`}
                      width={1440}
                      height={810}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1440px"
                      className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      quality={85}
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={projectShimmerBlur}
                    />
                  </div>
                  {(title || description) && (
                    <div className="w-full text-left space-y-3 md:space-y-5 px-1 md:px-2 mt-2">
                      {title && <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black tracking-tight">{title}</h2>}
                      {description && <p className="text-black/70 text-base md:text-lg lg:text-xl leading-[1.8] font-normal w-full font-satoshi">{description}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── RECOMMENDATIONS SECTION ── */}
      <div className="px-6 md:px-10 py-20 bg-[#fafafa] border-t border-black/[0.06]">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-black">{t.modal.moreProjects}</h2>
          <div className="h-px flex-1 mx-8 bg-black/[0.06] hidden md:block" />
          <p className="text-[#0066ff] text-[11px] font-normal uppercase tracking-widest font-sf-pro">{t.modal.recommended}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {recommendations.map((rec) => (
            <Link
              key={rec.id}
              href={projectHref(rec)}
              scroll={false}
              prefetch
              // In the popup, so that closing it still goes back to the page underneath
              replace={inModal}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4 bg-[#f4f4f5]">
                <Image
                  src={rec.image}
                  alt={rec.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  quality={80}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={projectShimmerBlur}
                />
                <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-6 py-2 bg-black text-white font-bold rounded-full text-sm shadow-xl">{t.modal.viewWork}</span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-black group-hover:text-[#0066ff] transition-colors">{rec.title}</h3>
              <p className="text-black/40 text-sm mt-1 font-normal font-sf-pro">{rec.tags[0]} • {rec.tags[1]}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
