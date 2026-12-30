"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Hides the website's header, footer and popup inside the admin, which has its own menu. */
export default function PublicOnly({ children }: { children: ReactNode }) {
  const path = usePathname();
  return path?.startsWith("/admin") ? null : children;
}
