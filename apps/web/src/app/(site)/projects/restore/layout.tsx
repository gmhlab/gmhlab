import type { ReactNode } from "react";
import { RESTORE_DETAIL } from "@/content";
import { projectMetadata } from "@/page-metadata";

export const metadata = projectMetadata(RESTORE_DETAIL);

/* Metadata only: the page is a client component and cannot export it. */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
