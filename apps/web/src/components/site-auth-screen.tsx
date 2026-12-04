"use client";

import { type AuthMode, AuthScreen } from "@gmhlab/blocks";
import { useAuth } from "@gmhlab/data";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

/** Only same-site paths, so `?next=` can't bounce someone off-site. */
function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

/** The blocks AuthScreen bound to `useAuth` and the URL. */
export function SiteAuthScreen() {
  const { user, isReady, login, register } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  // Sign-up is closed: any username with the workspace password signs in.
  const mode: AuthMode = "signin";
  const next = safeNext(params.get("next"));

  // Already signed in (or just signed in): go on to the workspace.
  useEffect(() => {
    if (isReady && user) router.replace(next);
  }, [isReady, user, next, router]);

  return (
    <AuthScreen
      mode={mode}
      onModeChange={() => router.replace("/login", { scroll: false })}
      onSignIn={login}
      onRegister={register}
      allowSignUp={false}
      identifier="username"
    />
  );
}
