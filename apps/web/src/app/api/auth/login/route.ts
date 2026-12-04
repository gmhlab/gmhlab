import { timingSafeEqual } from "node:crypto";

/**
 * Checks the workspace's shared password. Any username may sign in with it;
 * the password never reaches the browser bundle. Set SITE_PASSWORD in the
 * deployment to change it without a code change.
 */
const PASSWORD = process.env.SITE_PASSWORD || "nepali-soda";

function matches(given: string) {
  const a = Buffer.from(given);
  const b = Buffer.from(PASSWORD);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!username) {
    return Response.json({ error: "Enter a username." }, { status: 400 });
  }
  if (!matches(password)) {
    return Response.json({ error: "That password isn't right." }, { status: 401 });
  }
  return Response.json({ ok: true });
}
