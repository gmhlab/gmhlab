"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Vercel Web Analytics and Speed Insights, with a per-browser opt-out so the
 * team's own browsing is not counted. Cookieless, so no consent banner.
 * They report only from Vercel deployments, to the project's Analytics and
 * Speed Insights tabs. Web Analytics' script exists only on deployments
 * made after it was enabled in the dashboard.
 *
 * Opt out: open any page with `?analytics=off` once in each browser (it sets
 * `va-disable` in localStorage, Vercel's documented key); `?analytics=on`
 * opts back in. Clearing the site's data also opts back in.
 *
 * A client file because `beforeSend` is a function, which the server root
 * layout cannot pass to a client component.
 */

const OPT_OUT_KEY = "va-disable";

function optedOut(url: string): boolean {
  try {
    const choice = new URL(url).searchParams.get("analytics");
    if (choice === "off") localStorage.setItem(OPT_OUT_KEY, "1");
    if (choice === "on") localStorage.removeItem(OPT_OUT_KEY);
    return localStorage.getItem(OPT_OUT_KEY) !== null;
  } catch {
    // Storage blocked (some private modes): count the visit.
    return false;
  }
}

function beforeSend<E extends { url: string }>(event: E): E | null {
  return optedOut(event.url) ? null : event;
}

export function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={beforeSend} />
      <SpeedInsights beforeSend={beforeSend} />
    </>
  );
}
