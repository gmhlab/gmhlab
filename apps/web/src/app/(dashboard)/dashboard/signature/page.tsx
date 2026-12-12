"use client";

import { EmailSignatureBuilder } from "@gmhlab/blocks";
import { useAccount } from "@gmhlab/data";
import { SITE_HOST, SITE_ORIGIN } from "../../../../site-origin";

/** The navy and Buff logos on white tiles, so they hold in light and dark
 *  inboxes (`pnpm --filter web email-logos` renders them). Copied signatures
 *  point at the live site, so they load from any inbox. */
const SIGNATURE_IMAGES = { mark: "/email/gmh-mark-tile.png", crest: "/email/gmh-crest-tile.png" };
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
