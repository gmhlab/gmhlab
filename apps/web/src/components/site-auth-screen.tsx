"use client";

import { type AccountRequest, type AuthMode, AuthScreen } from "@gmhlab/blocks";
import { useAuth } from "@gmhlab/data";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

/** Only same-site paths, so `?next=` can't bounce someone off-site. */
function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

/** Emails an account request to the Center (app/api/auth/request). */
async function requestAccount(request: AccountRequest) {
  const res = await fetch("/api/auth/request", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? "Your request didn't go through. Please try again.");
  }
}

/** The blocks AuthScreen bound to `useAuth` and the URL. */
export function SiteAuthScreen() {
  const { user, isReady, login, register } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  // Sign-up is closed: any username with the workspace password signs in, and
  // newcomers request an account (?mode=request), which emails the Center.
  const mode: AuthMode = params.get("mode") === "request" ? "request" : "signin";
  const next = safeNext(params.get("next"));

  // Already signed in (or just signed in): go on to the workspace.
  useEffect(() => {
    if (isReady && user) router.replace(next);
  }, [isReady, user, next, router]);

  return (
    <AuthScreen
      mode={mode}
      onModeChange={(m) => router.replace(m === "request" ? "/login?mode=request" : "/login", { scroll: false })}
      onSignIn={login}
      onRegister={register}
      allowSignUp={false}
      onRequestAccount={requestAccount}
      identifier="username"
    />
  );
}
