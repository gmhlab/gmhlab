import type { ReactNode } from "react";
import { INDEX_METADATA } from "@/page-metadata";

export const metadata = INDEX_METADATA.publications;

/* Metadata only: the page is a client component and cannot export it. */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
