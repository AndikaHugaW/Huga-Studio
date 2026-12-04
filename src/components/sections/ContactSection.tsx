"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function ContactSection() {
  const ref = useRef(null);
  useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLanguage();

  const isComplete =
    formData.name.trim() !== "" &&
    /^\S+@\S+\.\S+$/.test(formData.email.trim()) &&
    formData.message.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          projectType: "General Inquiry",
        }),
      });
      const data = await response.json();
      if (response.ok) {
        alert(t.contact.sent);
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert(data.error || t.contact.failed);
      }
    } catch {
      alert(t.contact.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative min-h-screen bg-white text-black border-t border-b border-neutral-200 font-mono select-none flex flex-col"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-[1800px] mx-auto w-full border-x border-neutral-200 flex-grow flex flex-col"
      >
        {/* ═══════════════════════════════════════════════
            MAIN CONTENT GRID — 4 cols × 5 rows (fills viewport)
            Row proportions: header 2.5fr | name 1.2fr | email 1.2fr | description auto | cta auto
        ════════════════════════════════════════════════ */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-[2.5fr_1.2fr_1.2fr_0.8fr] md:grid-rows-[2.5fr_1.2fr_auto_auto] lg:grid-rows-[2.5fr_1.2fr_1.2fr_auto_auto] bg-neutral-200 gap-[1px] flex-grow"
        >
          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              ROW 1  —  Badge  ·  GET IN TOUCH (×2)  ·  Nav
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

          {/* [R1·C1] Badge */}
          <div className="bg-white px-6 xl:px-10 pt-10 pb-6 flex flex-col justify-start relative">
            <span className="text-sm font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-neutral-900" />
              13&nbsp;&nbsp;{t.contact.badge}
            </span>
            {/* "+" at top-left corner of grid */}
            <span className="absolute top-[-1px] left-[-1px] text-neutral-400 text-[11px] leading-none select-none z-10">+</span>
          </div>

          {/* [R1·C2+C3] Headline + description (col-span-2) */}
          <div className="bg-white lg:col-span-2 px-6 xl:px-10 pt-10 pb-6 flex flex-col justify-start gap-6 relative">
            <h2 className="font-nippo text-[clamp(2.8rem,6.5vw,5.5rem)] font-extrabold leading-[0.88] tracking-tighter text-black uppercase mt-8">
              {t.contact.title}
            </h2>
            <p className="font-satoshi text-base text-neutral-500 leading-relaxed max-w-[400px]">
              {t.contact.description}
            </p>
          </div>

          {/* [R1·C4] Stacked navigation */}
          <div className="bg-white px-6 xl:px-10 pt-10 pb-6 flex flex-col items-end gap-[6px]">
            {[
              { key: "home", label: t.contact.nav.home, href: "#home" },
              { key: "about", label: t.contact.nav.about, href: "#about" },
              { key: "projects", label: t.contact.nav.projects, href: "#projects" },
              { key: "experience", label: t.contact.nav.experience, href: "#experience" },
              { key: "careers", label: t.contact.nav.careers, href: "#" },
              { key: "contact", label: t.contact.nav.contact, href: "#contact" },
            ].map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm tracking-widest uppercase transition-colors duration-200 ${
                  item.key === "contact"
                    ? "text-black font-black"
                    : "text-neutral-500 hover:text-black font-bold"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              ROW 2  —  ∅  ·  NAME field  ·  ∅  ·  ∅
              (input is in col 2 only — diagonal stagger step 1)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

          {/* [R2·C1] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R2·C2] NAME input */}
          <div className="bg-white px-6 xl:px-10 pt-6 pb-8 flex flex-col justify-end relative">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-sm font-black tracking-[0.18em] uppercase text-neutral-500"
              >
                {t.contact.name}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder={t.contact.namePlaceholder}
                className="bg-transparent outline-none border-none text-neutral-900 font-satoshi text-lg lg:text-base xl:text-lg font-medium placeholder:text-neutral-350 uppercase tracking-wide w-full"
              />
            </div>
            {/* intersection markers */}
            <span className="absolute bottom-[-1px] left-[-1px] text-neutral-400 text-[11px] leading-none select-none z-10">
              +
            </span>
            <span className="absolute bottom-5 right-5 text-neutral-350 text-[10px] select-none">
              ::
            </span>
          </div>

          {/* [R2·C3] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R2·C4] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              ROW 3  —  ∅  ·  ∅  ·  EMAIL field  ·  ∅
              (input is in col 3 only — diagonal stagger step 2)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

          {/* [R3·C1] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R3·C2] Negative space */}
          <div className="bg-white relative hidden lg:block">
            <span className="absolute bottom-[-1px] left-[-1px] text-neutral-400 text-[11px] leading-none select-none z-10">
              +
            </span>
          </div>

          {/* [R3·C3] EMAIL input */}
          <div className="bg-white px-6 xl:px-10 pt-6 pb-8 flex flex-col justify-start relative">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-sm font-black tracking-[0.18em] uppercase text-neutral-500"
              >
                {t.contact.email}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder={t.contact.emailPlaceholder}
                className="bg-transparent outline-none border-none text-neutral-900 font-satoshi text-lg lg:text-base xl:text-lg font-medium placeholder:text-neutral-350 uppercase tracking-wide w-full"
              />
            </div>
            <span className="absolute bottom-[-1px] left-[-1px] text-neutral-400 text-[11px] leading-none select-none z-10">
              +
            </span>
            <span className="absolute bottom-5 right-5 text-neutral-350 text-[10px] select-none">
              ::
            </span>
          </div>

          {/* [R3·C4] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              ROW 4  —  ∅  ·  ∅  ·  DESCRIPTION field  ·  ∅
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

          {/* [R4·C1] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R4·C2] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R4·C3] DESCRIPTION textarea */}
          <div className="bg-white px-6 xl:px-10 pt-6 pb-8 flex flex-col justify-start relative">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-sm font-black tracking-[0.18em] uppercase text-neutral-500"
              >
                {t.contact.message}
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                data-lenis-prevent
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder={t.contact.messagePlaceholder}
                className="bg-transparent outline-none border-none text-neutral-900 font-satoshi text-lg lg:text-base xl:text-lg font-medium uppercase tracking-wide w-full resize-none"
              />
            </div>
            <span className="absolute bottom-[-1px] left-[-1px] text-neutral-400 text-[11px] leading-none select-none z-10">
              +
            </span>
            <span className="absolute bottom-5 right-5 text-[10px] select-none">
              ::
            </span>
          </div>

          {/* [R4·C4] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              ROW 5  —  ∅  ·  ∅  ·  Terms+Location  ·  LET'S TALK
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

          {/* [R5·C1] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R5·C2] Negative space */}
          <div className="bg-white relative hidden lg:block" />

          {/* [R5·C3] Terms left + Location right */}
          <div className="bg-white px-6 xl:px-10 py-5 flex items-start justify-between gap-4 relative">
            <p className="text-xs leading-[1.6] text-neutral-500 uppercase tracking-wider max-w-[240px]">
              {t.contact.termsBefore}
              <span className="text-neutral-800 font-black">{t.contact.terms}</span>
              {t.contact.termsAnd}
              <span className="text-neutral-800 font-black">
                {t.contact.privacy}
              </span>
              .
            </p>
            <p className="text-xs leading-[1.6] text-neutral-500 uppercase tracking-wider text-right whitespace-nowrap lg:whitespace-normal lg:w-min 2xl:w-auto 2xl:whitespace-nowrap shrink-0">
              {t.contact.basedLine1}
              <br />
              {t.contact.basedIn}
              <span className="text-neutral-800 font-black">
                {t.contact.location}
              </span>
            </p>
          </div>

          {/* [R5·C4] LET'S TALK CTA button — full height of cell */}
          <div className="bg-white p-0 flex relative">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`group w-full h-full min-h-[96px] lg:min-h-[120px] flex items-center justify-between px-6 xl:px-10 border-none transition-colors duration-300 cursor-pointer ${
                isComplete
                  ? "bg-black text-white"
                  : "bg-transparent text-black hover:bg-black hover:text-white"
              }`}
            >
              <span className="text-xl xl:text-2xl font-black tracking-[0.18em] uppercase whitespace-nowrap">
                {isSubmitting ? t.contact.sending : t.contact.submit}
              </span>
              <span className={`text-2xl xl:text-3xl font-light group-hover:translate-x-1 group-hover:text-white transition duration-300 ${
                  isComplete ? "text-white" : "text-neutral-400"
                }`}>
                →
              </span>
            </button>
          </div>
        </div>
        {/* end main grid */}

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            FOOTER BAR  —  Logo · Phone+Email · Socials · ©
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-neutral-200 gap-[1px] border-t border-neutral-200">
          {/* Logo */}
          <div className="bg-white px-6 xl:px-10 py-5 flex items-center">
            <Image
              src="/images/logo/Logo2.png"
              alt="Huga Studio"
              width={72}
              height={24}
              className="h-5 w-auto object-contain"
            />
          </div>

          {/* Phone + Email (2 lines) */}
          <div className="bg-white px-6 xl:px-10 py-5 flex flex-col items-center justify-center gap-1">
            <span className="text-sm lg:text-xs xl:text-sm font-bold tracking-widest text-neutral-700">
              (62) 878-2193-0072
            </span>
            <a
              href="mailto:andikahuga34@gmail.com"
              className="text-sm lg:text-xs xl:text-sm font-bold tracking-widest text-neutral-900 uppercase hover:text-blue-600 transition-colors"
            >
              andikahuga34@gmail.com
            </a>
          </div>

          {/* Social Links */}
          <div className="bg-white px-6 xl:px-10 py-5 flex items-center justify-center gap-5">
            {[
              { label: "GH", url: "https://github.com/andikahuga" },
              { label: "LI", url: "https://www.linkedin.com/in/andika-huga-widyatama-737413246" },
              { label: "IG", url: "https://www.instagram.com/huga_studio/" },
              { label: "WA", url: "https://wa.me/6287821930072" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm lg:text-xs xl:text-sm font-bold tracking-widest text-neutral-700 hover:text-black transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="bg-white px-6 xl:px-10 py-5 flex items-center justify-end">
            <span className="text-sm lg:text-xs xl:text-sm font-bold tracking-widest text-neutral-400">
              &copy; 2026 HUGA STUDIO
            </span>
          </div>
        </div>
      </form>
    </section>
  );
}
