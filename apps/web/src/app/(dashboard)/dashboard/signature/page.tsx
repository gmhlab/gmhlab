"use client";

import { EmailSignatureBuilder } from "@gmhlab/blocks";
import { useAccount } from "@gmhlab/data";
import { SITE_HOST, SITE_ORIGIN } from "../../../../site-origin";

/** Rendered from the ui package's logo sources (`public/email/`). Copied
 *  signatures point at the live site, so they load from any inbox. */
const SIGNATURE_IMAGES = { mark: "/email/gmh-mark.png", crest: "/email/gmh-crest.png" };
/** The Center's site, in every signature's contact line. A module constant,
 *  so the builder's memo doesn't recompute on every render. */
const SIGNATURE_WEBSITE = { href: SITE_ORIGIN, label: SITE_HOST };

export default function SignatureRoute() {
  const { account } = useAccount();
  if (!account) return null;
  return (
    <EmailSignatureBuilder
      key={account.id}
      defaults={{ name: account.name, pronouns: account.pronouns, title: account.title, email: account.email }}
      images={SIGNATURE_IMAGES}
      assetOrigin={SITE_ORIGIN}
      website={SIGNATURE_WEBSITE}
    />
  );
}
