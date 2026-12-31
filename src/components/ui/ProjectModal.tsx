"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { m, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import type { Project } from "@/constants/projects";
import { projectHref } from "@/constants/allProjects";
import ProjectDetails from "@/components/ui/ProjectDetails";

/** A project opened from a card: /projects/[slug] shown over the page the visitor was on. */
export default function ProjectModal({ project }: { project: Project }) {
  const router = useRouter();
  const [closed, setClosed] = useState(false);
  const onClose = useCallback(() => setClosed(true), []);
  // Next keeps this slot mounted when a link leads to another route, so check the address too
  const isOpen = usePathname() === projectHref(project) && !closed;
  const [mounted, setMounted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const lenis = useLenis();
  const { t } = useLanguage();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Bypass Lenis & Handle Scroll
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };

    if (isOpen) {
      lenis?.stop();
      overlay.addEventListener("wheel", handleWheel, { passive: true });
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }

    return () => {
      overlay.removeEventListener("wheel", handleWheel);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [mounted, isOpen, lenis]);

  // Escape key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence mode="wait" onExitComplete={() => closed && router.back()}>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-hidden">
          {/* Backdrop */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Scrollable Overlay Container */}
          <div
            ref={overlayRef}
            onWheel={(e) => e.stopPropagation()}
            className="relative w-full h-full overflow-y-auto scrollbar-hide py-0 md:py-10"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* Inner Content Container */}
            <m.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-[1440px] mx-auto bg-white min-h-screen md:min-h-0 md:rounded-3xl overflow-hidden shadow-2xl border border-black/[0.06]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* ── STICKY TOP BAR ── */}
              <div className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-black/[0.06] px-6 md:px-10 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden bg-gradient-to-br from-[#0066ff] to-[#0055cc] p-0.5">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                      <Image 
                        src="/images/hero/foto-huga.jpg" 
                        alt="Author" 
                        width={40} 
                        height={40} 
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-black font-bold text-[13px] md:text-sm leading-tight">Andika Huga W.</h4>
                    <p className="hidden md:block text-[#0066ff] text-[10px] font-normal uppercase tracking-widest font-sf-pro">{t.modal.available}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 md:gap-4">
                  <m.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsSaved(!isSaved)}
                    className={`h-9 md:h-10 px-3 md:px-5 rounded-xl text-[13px] md:text-sm font-bold transition-all duration-200 border ${
                      isSaved 
                        ? "bg-black text-white border-black" 
                        : "bg-black/5 text-black border-black/10 hover:bg-black/10"
                    }`}
                  >
                    {isSaved ? t.modal.saved : t.modal.save}
                  </m.button>
                  
                  <m.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`h-9 md:h-10 px-3 md:px-5 rounded-xl text-[13px] md:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
                      isLiked 
                        ? "bg-[#ea4c89] text-white shadow-[0_0_20px_rgba(234,76,137,0.4)]" 
                        : "bg-black/5 text-black hover:bg-black/10 border border-black/10"
                    }`}
                  >
                    <m.svg 
                      animate={isLiked ? { scale: [1, 1.4, 1] } : {}}
                      width="16" height="16" viewBox="0 0 24 24" 
                      fill={isLiked ? "currentColor" : "none"} 
                      stroke="currentColor" strokeWidth="2"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </m.svg>
                    <span className="hidden sm:inline">{isLiked ? t.modal.liked : t.modal.like}</span>
                  </m.button>

                  <button
                    onClick={onClose}
                    aria-label={t.modal.close}
                    className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-black/5 flex items-center justify-center text-black/40 hover:text-black hover:bg-black/10 transition-all md:ml-2"
                  >
                    <svg className="w-[18px] h-[18px] md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </button>
                </div>
              </div>

              <ProjectDetails project={project} inModal />
            </m.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
