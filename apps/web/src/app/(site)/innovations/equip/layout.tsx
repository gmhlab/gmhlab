import type { ReactNode } from "react";
import { EQUIP_DETAIL } from "@/content";
import { innovationMetadata } from "@/page-metadata";

export const metadata = innovationMetadata(EQUIP_DETAIL);

/* Metadata only: the page is a client component and cannot export it. */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
