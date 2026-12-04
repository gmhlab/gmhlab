import { isEmailAddress } from "@gmhlab/core";
import { oneLine, sendMail } from "@/server/mail";

/**
 * An account request from the login screen, emailed to the Center's inbox.
 * Someone replies with the workspace sign-in; nothing is created here.
 * Reply-To is the requester.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const field = (key: string) =>
    typeof body?.[key] === "string" ? (body[key] as string).trim() : "";

  const name = field("name");
  const email = field("email");
  const note = field("note");

  if (!name || !isEmailAddress(email) || note.length > 2000) {
    return Response.json(
      { error: "Please check your name and email, then try again." },
      { status: 400 },
    );
  }

  try {
    await sendMail({
      subject: `[Website] Account request — ${oneLine(name, 80)}`,
      replyTo: email,
      text: [
        `${oneLine(name)} (${email}) asked for a workspace account.`,
        "",
        note || "(No note.)",
      ].join("\n"),
    });
  } catch (error) {
    console.error("account request: send failed", error);
    return Response.json(
      { error: "Your request didn't go through. Please try again, or email us directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
