import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Demo from "./Demo";

export const metadata: Metadata = { title: "GridLogoReveal demo", robots: { index: false } };

/** Development only: the published site answers 404 here. */
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Demo />;
}
