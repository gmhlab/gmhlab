import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { EQUIP_ENABLED } from "@/content/dashboard-modules";

/**
 * EQUIP Academy's routes, behind the learning switch: with `EQUIP_ENABLED`
 * off, every `/dashboard/equip/*` URL goes to the workspace home instead.
 * The pages themselves are untouched.
 */
export default function EquipLayout({ children }: { children: ReactNode }) {
  if (!EQUIP_ENABLED) redirect("/dashboard");
  return children;
}
