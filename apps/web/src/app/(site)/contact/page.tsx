import { ContactPage } from "@gmhlab/blocks";

import { INDEX_METADATA } from "@/page-metadata";
import { SiteContactForm } from "@/components/site-contact-form";
import {
  CENTER_LOCATION,
  CONTACT_HERO_IMAGE,
  CONTACT_REPLY_TIME,
  CONTACT_TOPICS,
} from "@/content";

export const metadata = INDEX_METADATA.contact;

/* A server component, unlike the other routes: every prop is data, and the
   form — the one piece that needs a function — arrives as a client element. */
export default function Page() {
  return (
    <ContactPage
      topics={CONTACT_TOPICS}
      location={CENTER_LOCATION}
      replyTime={CONTACT_REPLY_TIME}
      heroImage={CONTACT_HERO_IMAGE}
      form={<SiteContactForm />}
    />
  );
}
