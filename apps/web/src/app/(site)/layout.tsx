import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, SiteUtilityBar } from "@/components/site-header";
import { organizationJsonLd } from "@/page-metadata";
import { SITE_ORIGIN } from "@/site-origin";

// Escaped so no string in the data can close the <script> early.
const JSON_LD = JSON.stringify(organizationJsonLd(SITE_ORIGIN)).replace(/</g, "\\u003c");

/**
 * The public site's chrome. These are the body's own flex children (the root
 * layout's providers render no DOM), which is what lets Footer's
 * `margin-top: auto` pin it to the bottom on short pages.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <SiteUtilityBar />
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </>
  );
}
