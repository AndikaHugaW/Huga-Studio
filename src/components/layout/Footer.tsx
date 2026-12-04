"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/andika-huga-widyatama-737413246",
    color: "hover:text-[#0077b5] hover:border-[#0077b5]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    color: "hover:text-black hover:border-black",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.82-.26.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.825.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:andikahuga34@gmail.com",
    color: "hover:bg-black/5 hover:border-black/10",
    icon: (
      <Image 
        src="/images/logo/Gmail_Logo.svg" 
        alt="Gmail Logo" 
        width={20} 
        height={20}
        className="object-contain"
      />
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/huga_studio/",
    color: "hover:text-[#E4405F] hover:border-[#E4405F]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
];

const footerLinks = {
  services: [
    { name: "Web Design", href: "#" },
    { name: "Web Development", href: "#" },
    { name: "UI/UX Design", href: "#" },
    { name: "Mobile App", href: "#" },
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ],
  resources: [
    { name: "Blog", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Portfolio", href: "#projects" },
    { name: "Testimonials", href: "#" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="relative bg-[#fafafa] border-t border-black/[0.06] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/[0.01] rounded-full blur-3xl -translate-y-1/2 z-0"></div>
      
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 py-16 md:py-20">
        <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="mb-6 -ml-2">
              <Image
                src="/images/logo/Logo2.png"
                alt="Huga Logo"
                width={300}
                height={100}
                className="h-12 w-auto object-contain"
              />
            </div>
            <h3 className="text-black font-semibold text-lg font-nippo tracking-tight mb-2">
              Huga Studio
            </h3>
            <p className="text-black/30 text-sm mb-6 leading-relaxed font-normal font-sf-pro">
              {t.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black/40 transition-all duration-300 hover:scale-115 hover:shadow-sm"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-black font-semibold mb-6 text-sm uppercase tracking-wider font-sf-pro">
              {t.footer.services}
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, i) => (
                <li key={t.footer.serviceLinks[i]}>
                  <Link
                    href={link.href}
                    className="text-black/50 hover:text-blue-600 transition-colors duration-300 text-sm font-normal font-sf-pro"
                  >
                    {t.footer.companyLinks[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-black font-semibold mb-6 text-sm uppercase tracking-wider font-sf-pro">
              {t.footer.company}
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, i) => (
                <li key={t.footer.resourceLinks[i]}>
                  <Link
                    href={link.href}
                    className="text-black/50 hover:text-blue-600 transition-colors duration-300 text-sm font-normal font-sf-pro"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-black font-semibold mb-6 text-sm uppercase tracking-wider font-sf-pro">
              {t.footer.resources}
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, i) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-black/50 hover:text-blue-600 transition-colors duration-300 text-sm font-normal font-sf-pro"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-black/[0.06] flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-black/30 text-sm font-normal font-sf-pro">
            © {currentYear} Andika Huga Widyatama. {t.footer.rights}
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="#"
              className="text-black/40 hover:text-blue-600 transition-colors duration-300 font-normal font-sf-pro"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href="#"
              className="text-black/40 hover:text-blue-600 transition-colors duration-300 font-normal font-sf-pro"
            >
              {t.footer.terms}
            </Link>
          </div>
        </motion.div>
        </div>
      </div>
    </footer>
  );
}

