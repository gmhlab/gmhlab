import type { AuthService } from "@gmhlab/core";
import { DEMO_PASSWORD, mockWorkspaceAuthService as mock } from "@gmhlab/core/mocks";
import { WORKSPACE_DEMO_SEED } from "@/content/workspace-demo-accounts";

const norm = (s: string) => s.trim().toLowerCase().replace(/[\s_-]+/g, ".");

/**
 * The seeded team account a username names — by email, the email's local part,
 * the profile slug or the person's name ("Brandon Kohrt", "brandon.kohrt").
 */
function seededEmail(username: string): string | undefined {
  const key = norm(username);
  return WORKSPACE_DEMO_SEED.accounts.find(
    (a) =>
      norm(a.email) === key ||
      norm(a.email.split("@")[0]) === key ||
      (a.profileSlug && norm(a.profileSlug) === key) ||
      norm(a.name) === key,
  )?.email;
}

/** A display name for a username that names no one on the team. */
function nameFor(username: string) {
  const local = username.trim().split("@")[0];
  return local
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

/**
 * Sign-in for the site: any username with the shared password, checked on the
 * server (app/api/auth/login). The workspace itself is still the demo backend:
 * a username that names a team member opens their account, any other opens
 * (or creates) a member account under that username. Sign-up is closed.
 *
 * Once signed in, the dashboard's "view as" menu switches between the seeded
 * accounts with DEMO_PASSWORD — allowed only while a session exists, so the
 * demo accounts are never a way in.
 */
export const siteAuthService: AuthService = {
  async login({ email: username, password }) {
    if (password === DEMO_PASSWORD && (await mock.getCurrentUser())) {
      return mock.login({ email: username, password });
    }

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(body?.error ?? "That didn't work. Try again.");
    }

    const email = seededEmail(username) ?? username.trim().toLowerCase();
    try {
      return await mock.login({ email, password: DEMO_PASSWORD });
    } catch {
      return mock.register({ name: nameFor(username) || username.trim(), email, password: DEMO_PASSWORD });
    }
  },

  async register() {
    throw new Error("Sign-up is closed. Request an account from the sign-in page.");
  },

  logout: () => mock.logout(),
  getCurrentUser: () => mock.getCurrentUser(),
};
