"use client";

import type { ReactNode } from "react";

// power3.out
const ROLL =
  "transition-transform duration-[400ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:transition-none motion-reduce:transform-none";

/**
 * Text that rolls up on hover: the label slides out the top while a copy
 * slides in from below. Reduced motion falls back to a plain colour fade.
 */
export default function RollLink({
  href,
  children,
  external = false,
  newTabLabel,
  trailing,
  onClick,
  className = "",
}: {
  href: string;
  children: string;
  external?: boolean;
  newTabLabel?: string;
  trailing?: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-[#0066ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--footer-bg)] rounded-sm ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className={`block ${ROLL} group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:opacity-80 motion-reduce:group-hover:opacity-100`}>
          {children}
        </span>
        <span
          aria-hidden
          className={`absolute inset-x-0 top-full block ${ROLL} group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:hidden`}
        >
          {children}
        </span>
      </span>
      {trailing}
      {external && newTabLabel ? <span className="sr-only">{newTabLabel}</span> : null}
    </a>
  );
}
