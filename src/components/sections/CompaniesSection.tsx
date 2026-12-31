"use client";

import { InfiniteMovingCards } from "@/components/ui/InfiniteMovingCards";

const companies = [
  { name: "Islamy", logo: "islamy", srcSet: "/images/companies/islamy-200.webp 200w, /images/companies/islamy.webp 400w", black: true },
  { name: "Honda", logo: "honda", sizeClass: "w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36" },
  { name: "Luxe Cafe", logo: "Luxe Cafe" },
  { name: "Hypebeast", logo: "hypebeast", ext: "svg", sizeClass: "w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28" },
  { name: "KIA", logo: "kia", sizeClass: "w-32 h-32 md:w-36 md:h-36 lg:w-44 lg:h-44" },
  { name: "Vivet", logo: "logo vivet" },
  { name: "Nusava", logo: "nusava", ext: "svg", sizeClass: "w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28" },
  { name: "Chery", logo: "chery", sizeClass: "w-32 h-32 md:w-36 md:h-36 lg:w-44 lg:h-44" },
  { name: "OXEN", logo: "OXEN" },
];

export default function CompaniesSection() {
  return (
    <section className="relative py-20 md:py-28 lg:py-32 bg-white overflow-hidden">
      <div className="relative z-10 w-full px-0">
        <InfiniteMovingCards
          items={companies}
          direction="left"
          speed="normal"
          pauseOnHover={true}
        />
      </div>
    </section>
  );
}

