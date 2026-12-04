"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { GridBackground } from "@/components/ui/GridBackground";
import { CountUp } from "@/components/ui/CountUp";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function WelcomeSection() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(scrollTrackRef, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  // Track scroll position of the WelcomeSection container
  // Increased to h-[300vh] to accommodate 3 full states smoothly
  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"]
  });

  // Smooth scroll progress using a spring physics damping animation
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 35,
    stiffness: 90,
    mass: 0.15,
    restDelta: 0.001
  });

  const [activeState, setActiveState] = useState<"A" | "B" | "C">("A");

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (v) => {
      if (v < 0.30) {
        setActiveState("A");
      } else if (v >= 0.30 && v < 0.64) {
        setActiveState("B");
      } else {
        setActiveState("C");
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // ========================================================
  // CARD SET A (State 1: People) - Rotates out to the left
  // ========================================================
  const opacityA = useTransform(smoothProgress, [0, 0.24, 0.36, 1], [1, 1, 0, 0]);
  const scaleA = useTransform(smoothProgress, [0, 0.24, 0.36, 1], [1, 1, 0.88, 0.88]);
  const rotateA = useTransform(smoothProgress, [0, 0.24, 0.36, 1], [0, 0, -8, -8]);
  const pointerEventsA = useTransform(smoothProgress, (v) => v < 0.30 ? "auto" : "none");

  // ========================================================
  // CARD SET B (State 2: Tasks) - Rotates in from right, then out to left
  // ========================================================
  const opacityB = useTransform(smoothProgress, [0, 0.24, 0.36, 0.58, 0.70, 1], [0, 0, 1, 1, 0, 0]);
  const scaleB = useTransform(smoothProgress, [0, 0.24, 0.36, 0.58, 0.70, 1], [0.88, 0.88, 1, 1, 0.88, 0.88]);
  const rotateB = useTransform(smoothProgress, [0, 0.24, 0.36, 0.58, 0.70, 1], [8, 8, 0, 0, -8, -8]);
  const pointerEventsB = useTransform(smoothProgress, (v) => (v >= 0.30 && v < 0.64) ? "auto" : "none");

  // ========================================================
  // CARD SET C (State 3: Workflows) - Rotates in from the right
  // ========================================================
  const opacityC = useTransform(smoothProgress, [0, 0.58, 0.70, 1], [0, 0, 1, 1]);
  const scaleC = useTransform(smoothProgress, [0, 0.58, 0.70, 1], [0.88, 0.88, 1, 1]);
  const rotateC = useTransform(smoothProgress, [0, 0.58, 0.70, 1], [8, 8, 0, 0]);
  const pointerEventsC = useTransform(smoothProgress, (v) => v >= 0.64 ? "auto" : "none");

  // ========================================================
  // TEXT HIGHLIGHT MORPHING (People -> Tasks -> Workflows)
  // ========================================================
  // Word 'people' color & bottom border
  const peopleColor = useTransform(smoothProgress, [0, 0.24, 0.36, 1], ["#8da2bb", "#8da2bb", "#171717", "#171717"]);
  const peopleBorderColor = useTransform(smoothProgress, [0, 0.24, 0.36, 1], ["#c2d0e2", "#c2d0e2", "rgba(0,0,0,0)", "rgba(0,0,0,0)"]);

  // Word 'tasks' color & bottom border
  const tasksColor = useTransform(smoothProgress, [0, 0.24, 0.36, 0.58, 0.70, 1], ["#171717", "#171717", "#6b9e78", "#6b9e78", "#171717", "#171717"]);
  const tasksBorderColor = useTransform(smoothProgress, [0, 0.24, 0.36, 0.58, 0.70, 1], ["rgba(0,0,0,0)", "rgba(0,0,0,0)", "#b8dfc4", "#b8dfc4", "rgba(0,0,0,0)", "rgba(0,0,0,0)"]);

  // Word 'workflows' color & bottom border
  const workflowsColor = useTransform(smoothProgress, [0, 0.58, 0.70, 1], ["#171717", "#171717", "#c08e8e", "#c08e8e"]);
  const workflowsBorderColor = useTransform(smoothProgress, [0, 0.58, 0.70, 1], ["rgba(0,0,0,0)", "rgba(0,0,0,0)", "#e8c4c4", "#e8c4c4"]);

  return (
    <div ref={scrollTrackRef} className="relative h-[300vh] bg-white">
      {/* Sticky container that locks the view while morphing on scroll */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-start sm:items-center justify-center">
        
        {/* Background Grid — matches TestimonialsSection */}
        <GridBackground
          className="opacity-40"
          dotColor="rgba(0, 0, 0, 0.05)"
          size={20}
        />

        {/* Main Layout Container — on phones: centred in the visible area below the navbar (84px) */}
        <div className="relative w-full max-w-[1280px] h-[min(118vw,calc(100svh-100px))] mt-[calc(84px+(100svh-84px-min(118vw,calc(100svh-100px)))/2)] sm:mt-0 sm:h-screen sm:max-h-[700px] md:h-[660px] mx-auto px-3 sm:px-4 flex items-center justify-center">
          
          {/* CENTER TEXT: The persistent headline */}
          <div className="max-w-full sm:max-w-[480px] md:max-w-[760px] text-center z-10 font-sf-pro select-none sm:px-2">
            <h2 className="text-[5.1vw] sm:text-3xl md:text-[40px] leading-[1.38] md:leading-[1.38] font-normal tracking-tight text-neutral-900">
              {t.welcome.before}
              <motion.span
                style={{ color: peopleColor, borderColor: peopleBorderColor }}
                className="border-b pb-0.5 transition-colors duration-300"
              >
                {t.welcome.people}
              </motion.span>
              ,{" "}
              <motion.span
                style={{ color: tasksColor, borderColor: tasksBorderColor }}
                className="border-b pb-0.5 transition-colors duration-300"
              >
                {t.welcome.tasks}
              </motion.span>{" "}
              {t.welcome.and}{" "}
              <motion.span
                style={{ color: workflowsColor, borderColor: workflowsBorderColor }}
                className="border-b pb-0.5 transition-colors duration-300"
              >
                {t.welcome.workflows}
              </motion.span>
              {t.welcome.after}
            </h2>
          </div>

          {/* ========================================================
              STATE 1: PEOPLE CARD SET (Scroll Progress: 0% -> ~30%)
             ======================================================== */}
          <motion.div 
            style={{ 
              opacity: opacityA, 
              scale: scaleA, 
              rotate: rotateA, 
              pointerEvents: pointerEventsA 
            }}
            className="absolute inset-0 z-20 pointer-events-none origin-center"
          >
            {/* Top-Left: Coworker Workspace Image */}
            <div className="absolute top-[8%] left-[3vw] sm:top-[18%] sm:left-[4%] lg:top-[6%] lg:left-[8%] w-[calc(91vw-max(52vw,180px))] h-[26vw] sm:w-[170px] sm:h-[120px] lg:w-[230px] lg:h-[160px] rounded-2xl lg:rounded-3xl overflow-hidden shadow-md border border-neutral-200/50 bg-neutral-100">
              <Image
                src="/images/hero/tech-office-worker.png"
                alt="Workspace preview 1"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 768px) 135px, 230px"
              />
            </div>

            {/* Top-Right: Member Directory Card */}
            <div className="absolute top-[3%] sm:top-[12%] right-[3vw] sm:right-[2%] lg:top-[4%] lg:right-[5%] w-[max(52vw,180px)] sm:w-[268px] lg:w-[310px] bg-white border border-neutral-200/70 rounded-[18px] lg:rounded-[22px] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.07)] font-sf-pro">

              {/* Row 1: Sarah Miller */}
              <div className="flex items-center justify-between px-2.5 sm:px-5 py-2 sm:py-4">
                <div className="flex items-center gap-[2vw] sm:gap-3">
                  {/* Avatar */}
                  <div className="w-[8vw] h-[8vw] sm:w-10 sm:h-10 rounded-full bg-neutral-200 relative overflow-hidden shrink-0 ring-[1.5px] ring-neutral-100">
                    <Image
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80"
                      alt="Sarah Miller"
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[clamp(9.5px,2.8vw,13px)] sm:text-[13px] font-semibold text-neutral-900 leading-none whitespace-nowrap">Sarah Miller</span>
                    <span className="text-[9px] sm:text-[11px] text-neutral-400 font-normal leading-none">sarahm@oxen.ai</span>
                  </div>
                </div>
                {/* Member badge */}
                <span className="text-[9px] sm:text-[10.5px] font-medium bg-[#e8f5ec] text-[#3d9e5a] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shrink-0">
                  Member
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-neutral-100 mx-3.5 sm:mx-5" />

              {/* Row 2: Andika Huga W */}
              <div className="flex items-center justify-between px-2.5 sm:px-5 py-2 sm:py-4">
                <div className="flex items-center gap-[2vw] sm:gap-3">
                  {/* Avatar */}
                  <div className="w-[8vw] h-[8vw] sm:w-10 sm:h-10 rounded-full bg-neutral-200 relative overflow-hidden shrink-0 ring-[1.5px] ring-neutral-100">
                    <Image
                      src="/images/hero/Huga 3.webp"
                      alt="Andika Huga W"
                      fill
                      className="object-cover object-top"
                      sizes="40px"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[clamp(9.5px,2.8vw,13px)] sm:text-[13px] font-semibold text-neutral-900 leading-none whitespace-nowrap">Andika Huga W</span>
                    <span className="text-[9px] sm:text-[11px] text-neutral-400 font-normal leading-none">huga@oxen.ai</span>
                  </div>
                </div>
                {/* Admin badge */}
                <span className="text-[9px] sm:text-[10.5px] font-medium bg-[#fef3e2] text-[#c47d1a] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shrink-0">
                  Admin
                </span>
              </div>

              {/* Input field: @sar|ahmiller */}
              <div className="px-2.5 sm:px-5 pb-2.5 sm:pb-4 pt-0.5">
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 flex items-center justify-between">
                  <div className="flex items-center text-[10px] sm:text-[12px] leading-none">
                    <span className="text-neutral-800 font-normal">@sar</span>
                    {/* Blinking cursor */}
                    <span className="inline-block w-[1.5px] h-[12px] sm:h-[14px] bg-neutral-800 mx-[1px] animate-pulse" />
                    <span className="text-neutral-300 font-normal">ahmiller</span>
                  </div>
                  {/* Send button */}
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#1b3a57] flex items-center justify-center shrink-0 shadow-sm">
                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="19" x2="12" y2="5" />
                      <polyline points="5 12 12 5 19 12" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-Left: 72% Collaboration Card */}
            <div
              className="absolute bottom-[7%] sm:bottom-[21%] left-[3vw] sm:left-[4%] lg:bottom-[4%] lg:left-[6%] w-[33.5vw] sm:w-[190px] lg:w-[255px] rounded-xl sm:rounded-2xl lg:rounded-[22px] p-2.5 sm:p-4 lg:p-[22px] shadow-xl border border-white/[0.06] flex flex-col justify-between h-[112px] sm:h-[140px] lg:h-[175px] font-sf-pro text-white"
              style={{ background: "linear-gradient(135deg, #1f2125 0%, #141618 50%, #101214 100%)" }}
            >
              <div className="flex items-start gap-1">
                <span className="text-[24px] sm:text-[36px] lg:text-[44px] font-light leading-none tracking-tight text-white"><CountUp trigger={activeState === "A"}>72%</CountUp></span>
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#6ee67e] mt-0.5 lg:mt-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>

              <p className="text-[7.5px] sm:text-[10px] lg:text-[11.5px] leading-[1.3] sm:leading-[1.5] mt-1 sm:mt-3 text-neutral-300">
                Predicted increase in team{" "}
                <span className="text-white font-semibold">collaboration</span>
                <span className="font-normal text-neutral-400"> by end of this quarter</span>
              </p>

              <div className="flex justify-between items-center mt-1 sm:mt-3">
                <span className="text-[7.5px] sm:text-[9px] lg:text-[10px] font-normal border border-white/20 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-full text-white/80 tracking-[0.01em]">
                  Q4 2025
                </span>
                <div className="w-5 h-5 sm:w-[30px] sm:h-[30px] rounded-full border border-white/20 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 sm:w-[14px] sm:h-[14px] text-white/50" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="5" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="19" cy="12" r="1.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom-Right: Image with Channels/Announcements overlay */}
            <div className="absolute bottom-[7%] sm:bottom-[21%] right-[3vw] sm:right-[4%] lg:bottom-[4%] lg:right-[6%] w-[29vw] sm:w-[170px] lg:w-[220px] h-[32vw] sm:h-[170px] lg:h-[220px] rounded-[20px] sm:rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-md border border-neutral-200/50 bg-neutral-50">
              <Image
                src="/images/hero/coworkers_talking.png"
                alt="Workspace preview A2"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 120px, 220px"
              />
              <div className="absolute top-[40%] left-[6px] sm:left-[12px] bg-[#1b3a57] text-white pl-1.5 pr-2 py-1 sm:pl-3.5 sm:pr-4 sm:py-2.5 rounded-[8px] sm:rounded-[14px] text-[6.5px] sm:text-[9.5px] lg:text-[11px] font-sf-pro font-medium flex items-center gap-1 sm:gap-2 shadow-md">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 8a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v7a3 3 0 0 0 3 3h1l1 3 3-3h5a4 4 0 0 0 4-4Z" />
                  <path d="M23 11v6a3 3 0 0 1-3 3h-1l-3 3-1-3h-2" />
                </svg>
                <span>Group Channels</span>
              </div>

              <div className="absolute top-[70%] left-[14px] sm:left-[45px] bg-[#d3fc8e] text-neutral-900 pl-1.5 pr-2 py-1 sm:pl-3.5 sm:pr-4 sm:py-2.5 rounded-[8px] sm:rounded-[14px] text-[6.5px] sm:text-[9.5px] lg:text-[11px] font-sf-pro font-bold flex items-center gap-1 sm:gap-2 shadow-md">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-neutral-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 11 18-5v12L3 13v-2z" />
                  <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                </svg>
                <span>Announcements</span>
              </div>
            </div>

            {/* Bottom-Center: Create with Oxen Pill */}
            <div className="absolute bottom-[7%] sm:bottom-[2%] lg:bottom-[1.5%] left-[38.5vw] sm:left-1/2 sm:-translate-x-1/2 w-[27.5vw] sm:w-[220px] lg:w-[250px] bg-white border border-neutral-200/80 rounded-[20px] sm:rounded-[24px] py-1.5 sm:py-2.5 pl-[2.4vw] sm:pl-6 pr-[1.4vw] sm:pr-2.5 flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.03)] cursor-pointer z-30">
              <span className="text-[clamp(7.5px,2.25vw,10px)] sm:text-[11.5px] lg:text-[13px] font-normal font-sf-pro text-neutral-800 tracking-tight whitespace-nowrap">
                Create with Oxen
              </span>
              <div className="w-[4.8vw] h-[4.8vw] sm:w-6 sm:h-6 rounded-full bg-[#1b3a57] flex items-center justify-center text-white shrink-0">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5 12 12 5 19 12"></polyline>
                </svg>
              </div>
            </div>
          </motion.div>


          {/* ========================================================
              STATE 2: TASKS CARD SET (Scroll Progress: ~35% -> ~60%)
             ======================================================== */}
          <motion.div 
            style={{ 
              opacity: opacityB, 
              scale: scaleB, 
              rotate: rotateB, 
              pointerEvents: pointerEventsB 
            }}
            className="absolute inset-0 z-20 pointer-events-none origin-center"
          >
            {/* Top-Left: Two men looking at laptop */}
            <div className="absolute top-[9%] left-[6vw] sm:top-[19%] sm:left-[5%] lg:top-[8%] lg:left-[10%] w-[36vw] h-[26vw] sm:w-[150px] sm:h-[110px] lg:w-[200px] lg:h-[145px] rounded-2xl lg:rounded-[20px] overflow-hidden shadow-md border border-neutral-100/50 bg-neutral-100">
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop&q=80"
                alt="Two developers working together"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 135px, 200px"
              />
            </div>

            {/* Top-Right: 847 Tasks Completed Card */}
            <div
              className="absolute top-[6%] sm:top-[17%] right-[5vw] sm:right-[4%] lg:top-[6%] lg:right-[7%] w-[41vw] sm:w-[190px] lg:w-[255px] rounded-xl sm:rounded-2xl lg:rounded-[22px] p-3 sm:p-4 lg:p-[22px] shadow-xl border border-white/[0.06] flex flex-col justify-between h-[clamp(105px,30vw,140px)] sm:h-[140px] lg:h-[175px] font-sf-pro text-white"
              style={{ background: "linear-gradient(135deg, #1f2125 0%, #141618 50%, #101214 100%)" }}
            >
              <div className="flex items-start gap-1">
                <span className="text-[24px] sm:text-[36px] lg:text-[44px] font-light leading-none tracking-tight text-white"><CountUp trigger={activeState === "B"}>847</CountUp></span>
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#6ee67e] mt-0.5 lg:mt-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>
              
              <p className="text-[7.5px] sm:text-[10px] lg:text-[11.5px] leading-[1.3] sm:leading-[1.5] mt-1 sm:mt-3 text-neutral-300">
                <span className="text-white font-semibold">Tasks completed</span>
                <span className="font-normal text-neutral-400"> across all active workspaces this week</span>
              </p>

              <div className="flex justify-between items-center mt-1 sm:mt-3">
                <span className="text-[7.5px] sm:text-[9px] lg:text-[10px] font-normal border border-white/20 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-full text-white/80 tracking-[0.01em]">
                  Week #37
                </span>
                <div className="w-5 h-5 sm:w-[30px] sm:h-[30px] rounded-full border border-white/20 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 sm:w-[14px] sm:h-[14px] text-white/50" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="5" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="19" cy="12" r="1.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom-Left: Oxen App Review Card */}
            <div className="absolute bottom-[12%] sm:bottom-[26%] left-[3vw] sm:left-[5%] lg:bottom-[6%] lg:left-[7%] bg-white border border-neutral-200/60 rounded-[14px] sm:rounded-[18px] px-1.5 py-2 sm:p-4 flex items-center gap-1.5 sm:gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)] font-sf-pro w-[27vw] sm:w-[205px] lg:w-[230px]">
              {/* Icon box — navy, Oxen icon */}
              <div className="w-[7.5vw] h-[7.5vw] sm:w-12 sm:h-12 rounded-[9px] sm:rounded-[12px] bg-[#1b3a57] flex items-center justify-center shrink-0 shadow-sm">
                <Image
                  src="/images/logo/welcome/Oxen1.svg"
                  alt="Oxen Logo"
                  width={24}
                  height={24}
                  className="w-4 h-4 sm:w-6 sm:h-6 object-contain"
                />
              </div>
              <div className="flex flex-col gap-1 sm:gap-2">
                <div className="relative h-[11px] w-[22px] sm:h-[15px] sm:w-[30px] flex items-center">
                  <Image
                    src="/images/logo/welcome/Oxen2.svg"
                    alt="Oxen"
                    fill
                    className="object-contain brightness-0"
                  />
                </div>
                <div className="flex items-center gap-[3px] sm:gap-1">
                  {/* 5 empty stars */}
                  <div className="flex gap-[1px] sm:gap-[3px]">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-[1.75vw] h-[1.75vw] sm:w-[12px] sm:h-[12px]" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                          stroke="#d1d5db"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[7.5px] sm:text-[12px] font-medium text-neutral-400 leading-none"><CountUp trigger={activeState === "B"}>4.8</CountUp></span>
                </div>
              </div>
            </div>

            {/* Bottom-Right: Action Card */}
            <div className="absolute bottom-[12%] sm:bottom-[26%] right-[3vw] sm:right-[5%] lg:bottom-[6%] lg:right-[8%] w-[26vw] sm:w-[220px] lg:w-[270px] bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 flex flex-col gap-1 sm:gap-2 font-sf-pro shadow-[0_4px_20px_rgba(0,0,0,0.03)]" style={{ border: "1.5px dashed #93c5fd" }}>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                  <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span className="text-[8px] sm:text-[11px] font-semibold text-neutral-700">Action</span>
              </div>
              <p className="text-[7.5px] sm:text-[11px] text-neutral-500 font-normal sm:pl-6 leading-snug">
                1. Send notification to Slack channel
              </p>
            </div>

            {/* Bottom-Center: Oxen Workflow Runs Card */}
            <div className="absolute bottom-[7%] sm:bottom-[3.5%] lg:bottom-[2.5%] left-[calc(50%+0.5vw)] sm:left-1/2 -translate-x-1/2 w-[36.5vw] sm:w-[245px] lg:w-[295px] bg-[#1b3a57] rounded-[14px] sm:rounded-[16px] p-1.5 sm:p-2.5 shadow-[0_12px_40px_rgba(27,58,87,0.18)] font-sf-pro z-30">

              {/* Header: icon + Oxen label */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-1 pb-1.5 sm:pb-2 text-white">
                <Image
                  src="/images/logo/welcome/Oxen1.svg"
                  alt="Oxen Logo"
                  width={16}
                  height={16}
                  className="w-3 h-3 sm:w-4 sm:h-4 object-contain"
                />
                <div className="relative h-[11px] w-[22px] sm:h-[14px] sm:w-[28px] flex items-center">
                  <Image
                    src="/images/logo/welcome/Oxen2.svg"
                    alt="Oxen"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* White inset card */}
              <div className="bg-white rounded-[10px] sm:rounded-[12px] p-2 sm:p-3 flex flex-col gap-1.5 sm:gap-2.5">

                {/* Row 1: Lightning chip + label */}
                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  {/* Lightning icon chip */}
                  <div className="w-[20px] h-[20px] sm:w-8 sm:h-8 rounded-[6px] sm:rounded-[8px] bg-[#f0f2f5] flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1b3a57]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <span className="text-[clamp(7px,2vw,9px)] sm:text-[12px] font-medium text-neutral-600 leading-tight">Workflow runs this month</span>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-neutral-100" />

                {/* Row 2: Number + Active badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[clamp(11px,3.4vw,16px)] sm:text-[22px] lg:text-[26px] font-light text-neutral-800 leading-none tracking-tight">
                    <CountUp trigger={activeState === "B"}>1262</CountUp>/<CountUp trigger={activeState === "B"}>2000</CountUp>
                  </span>
                  <span className="text-[7.5px] sm:text-[10px] font-medium bg-neutral-100 text-neutral-500 px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-[6px] sm:rounded-[8px] shrink-0">
                    Active
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full relative h-1.5 sm:h-3">
                  {/* Track background */}
                  <div className="absolute inset-0 bg-[#f0f2f5] rounded-full" />

                  {/* Filled navy portion */}
                  <div className="absolute left-0 top-0 h-full rounded-full bg-[#1b3a57]" style={{ width: "60%" }} />

                  {/* Dot trail in empty section (right side of knob) */}
                  <div
                    className="absolute top-0 h-full flex items-center"
                    style={{ left: "calc(60% + 5px)", right: "4px" }}
                  >
                    <div className="w-full flex justify-between items-center gap-0.5">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-[1.5px] h-[1.5px] sm:w-[3px] sm:h-[3px] rounded-full bg-[#c8d0d8]" />
                      ))}
                    </div>
                  </div>

                  {/* Knob (handle) */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 bg-white rounded-full border-[1.5px] sm:border-[2.5px] border-[#1b3a57] shadow-md z-10 w-[8px] h-[8px] sm:w-[14px] sm:h-[14px]"
                    style={{
                      left: "calc(60% - 4px)"
                    }}
                  />
                </div>

              </div>
            </div>
          </motion.div>


          {/* ========================================================
              STATE 3: WORKFLOWS CARD SET (Scroll Progress: ~65% -> 100%)
             ======================================================== */}
          <motion.div 
            style={{ 
              opacity: opacityC, 
              scale: scaleC, 
              rotate: rotateC, 
              pointerEvents: pointerEventsC 
            }}
            className="absolute inset-0 z-20 pointer-events-none origin-center"
          >
            {/* Top-Left: Coworker photo */}
            <div className="absolute top-[8%] left-[6vw] sm:top-[18%] sm:left-[8%] lg:top-[6%] lg:left-[8%] w-[38vw] h-[27vw] sm:w-[150px] sm:h-[110px] lg:w-[200px] lg:h-[145px] rounded-2xl lg:rounded-3xl overflow-hidden shadow-md border border-neutral-200/50 bg-neutral-100">
              <Image
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=300&fit=crop&q=80"
                alt="Workspace preview C1"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 135px, 200px"
              />
            </div>

            {/* Top-Right: Oxen Workflows toggle pill */}
            <div className="absolute top-[10%] sm:top-[20%] right-[5vw] sm:right-[4%] lg:top-[8%] lg:right-[5%] bg-white border border-neutral-200/60 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.07)] flex items-center gap-2 sm:gap-4 font-sf-pro px-3 sm:px-6 py-2 sm:py-3.5">
              {/* Oxen Logo */}
              <Image
                src="/images/logo/welcome/Oxen1.svg"
                alt="Oxen Logo"
                width={20}
                height={20}
                className="w-3.5 h-3.5 sm:w-5 sm:h-5 object-contain brightness-0"
              />
              <span className="text-[10px] sm:text-[13px] font-medium text-neutral-800 leading-none whitespace-nowrap">Oxen Workflows</span>
              {/* Toggle switch — ON state (green, knob on right) */}
              <div className="relative shrink-0 w-[32px] h-[18px] sm:w-[52px] sm:h-[29px] bg-emerald-500 rounded-full shadow-inner cursor-pointer">
                {/* White knob — right side (ON) */}
                <div className="absolute right-[2px] top-1/2 -translate-y-1/2 w-[14px] h-[14px] sm:w-[23px] sm:h-[23px] bg-white rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.2)]" />
              </div>
            </div>

            {/* Bottom-Left: Dark bar chart card */}
            <div
              className="absolute bottom-[7%] sm:bottom-[21%] left-[3vw] sm:left-[4%] lg:bottom-[4%] lg:left-[6%] w-[32vw] h-[28vw] sm:w-[clamp(135px,34vw,310px)] sm:h-[clamp(95px,22vw,200px)] rounded-[16px] sm:rounded-[24px] shadow-[0_10px_28px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.04)] sm:shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)] font-sf-pro text-white"
              style={{
                background: "radial-gradient(ellipse at 50% 0%, #23262e 0%, #12141a 60%, #0d0f14 100%)",
                border: "1px solid rgba(255,255,255,0.04)",
                overflow: "hidden",
                position: "absolute"
              }}
            >
              {/* Tooltip Box — top-right area, above tallest bar */}
              <div
                className="top-[8%] right-[6%] sm:top-[12%] sm:right-[10%] sm:min-w-[60px] px-1.5 py-1 sm:p-2.5 rounded-md sm:rounded-xl border border-white/10 bg-[#16181e]/92 backdrop-blur-sm flex flex-col gap-0.5 sm:gap-1"
                style={{
                  position: "absolute"
                }}
              >
                <div className="flex items-center gap-1">
                  <span className="text-[10px] sm:text-[15px] font-bold text-white leading-none"><CountUp trigger={activeState === "C"}>40%</CountUp></span>
                  <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-[#a8e063] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
                <span className="text-[6.5px] sm:text-[10px] text-neutral-400 font-normal whitespace-nowrap">12 Feb, 2026</span>
              </div>

              {/* Subtle horizontal reference line */}
              <div style={{ position: "absolute", width: "100%", top: "50%", left: 0, borderTop: "1px dashed rgba(255,255,255,0.04)" }} />

              {/* Chart Bars — 6 bars, wider, more visible */}
              <div
                className="absolute bottom-0 left-0 right-0 flex justify-between items-end px-2.5 pb-2.5 pt-0 sm:px-[22px] sm:pb-[18px] h-[75%]"
              >
                {/* Bar 1 */}
                <div style={{ width: "10%", height: "38%", borderRadius: "6px 6px 0 0", background: "rgba(255,255,255,0.08)" }} />
                {/* Bar 2 */}
                <div style={{ width: "10%", height: "55%", borderRadius: "6px 6px 0 0", background: "rgba(255,255,255,0.08)" }} />
                {/* Bar 3 — Highlighted (tallest) */}
                <div style={{ width: "10%", height: "82%", borderRadius: "6px 6px 0 0", background: "rgba(255,255,255,0.14)", position: "relative" }}>
                  {/* Glowing dot on top */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.55)] border-[1.5px] border-neutral-900 top-[-5px] sm:top-[-7px]" />
                </div>
                {/* Bar 4 */}
                <div style={{ width: "10%", height: "28%", borderRadius: "6px 6px 0 0", background: "rgba(255,255,255,0.08)" }} />
                {/* Bar 5 */}
                <div style={{ width: "10%", height: "48%", borderRadius: "6px 6px 0 0", background: "rgba(255,255,255,0.08)" }} />
                {/* Bar 6 */}
                <div style={{ width: "10%", height: "62%", borderRadius: "6px 6px 0 0", background: "rgba(255,255,255,0.08)" }} />
              </div>
            </div>

            {/* Bottom-Right: Oxen — Setting up automation */}
            <div className="absolute bottom-[7%] sm:bottom-[21%] right-[3vw] sm:right-[6%] lg:bottom-[4%] lg:right-[6%] w-[31vw] sm:w-[245px] lg:w-[295px] bg-[#1b3a57] rounded-[14px] sm:rounded-[16px] p-1.5 sm:p-2.5 shadow-[0_8px_30px_rgba(27,58,87,0.12)] font-sf-pro z-30">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-1 pb-2 sm:pb-2.5 text-white">
                <Image
                  src="/images/logo/welcome/Oxen1.svg"
                  alt="Oxen Logo"
                  width={16}
                  height={16}
                  className="w-3 h-3 sm:w-4 sm:h-4 object-contain"
                />
                <div className="relative h-[11px] w-[22px] sm:h-[14px] sm:w-[28px] flex items-center">
                  <Image
                    src="/images/logo/welcome/Oxen2.svg"
                    alt="Oxen"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="bg-white rounded-[10px] sm:rounded-[12px] p-2 sm:p-4 flex flex-col gap-2 sm:gap-3.5">
                {/* Row: Icon + Label + Percent */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Automation Icon from welcome folder */}
                    <Image
                      src="/images/logo/welcome/icon2.svg"
                      alt="Automation Icon"
                      width={18}
                      height={18}
                      className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 object-contain"
                    />
                    <span className="text-[7.5px] leading-tight sm:text-[12px] sm:leading-normal font-medium text-neutral-700">Setting up automation</span>
                  </div>
                  <span className="text-[7.5px] sm:text-[12px] font-medium text-neutral-500"><CountUp trigger={activeState === "C"}>60%</CountUp></span>
                </div>

                {/* Progress bar track */}
                <div className="w-full h-2 sm:h-4 relative flex items-center mt-1">
                  <div className="absolute inset-0 bg-[#f1f5f9] rounded-full overflow-hidden">
                    {/* Filled portion */}
                    <div className="absolute left-0 top-0 h-full w-[60%] bg-[#1b3a57]" />

                    {/* Diagonal stripes portion (60% to 80%) */}
                    <div 
                      className="absolute top-0 h-full" 
                      style={{
                        left: "60%",
                        width: "20%",
                        background: "repeating-linear-gradient(-45deg, rgba(27,58,87,0.15), rgba(27,58,87,0.15) 2px, transparent 2px, transparent 6px)"
                      }}
                    />
                  </div>

                  {/* Slider Handle (White circle with dark blue outline) */}
                  <div 
                    className="absolute h-2.5 w-2.5 sm:h-[15px] sm:w-[15px] bg-white rounded-full border-[2px] sm:border-[3px] border-[#1b3a57] shadow-sm z-10"
                    style={{ left: "calc(60% - 5px)" }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom-Center: "Send Message to Channel" pill */}
            <div className="absolute bottom-[7%] sm:bottom-[2%] lg:bottom-[1.5%] left-[36.2vw] w-[28.6vw] justify-between sm:w-auto sm:justify-start sm:left-1/2 sm:-translate-x-1/2 bg-white border border-neutral-200/80 rounded-full py-1.5 px-1.5 sm:py-3 sm:pl-4 sm:pr-3 flex items-center gap-1 sm:gap-2 shadow-[0_6px_25px_rgba(0,0,0,0.04)] cursor-pointer z-30 sm:whitespace-nowrap">
              {/* WhatsApp Icon */}
              <Image
                src="/images/logo/welcome/whatsapp.svg"
                alt="WhatsApp Logo"
                width={24}
                height={24}
                className="w-4 h-4 sm:w-6 sm:h-6 object-contain shrink-0"
              />
              <span className="text-[clamp(6.5px,1.85vw,9px)] leading-tight sm:text-[11px] sm:leading-normal font-medium text-neutral-600 font-sf-pro">Send Message to Channel</span>
              <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#1b3a57] flex items-center justify-center text-white shrink-0 sm:ml-1">
                <span className="text-[10px] sm:text-[12px] font-bold leading-none">+</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
