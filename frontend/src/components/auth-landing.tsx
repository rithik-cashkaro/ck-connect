"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { apiMode, sandboxApi } from "@/lib/api";

/**
 * Email sign-in links return to the site URL with tokens in the address. If that lands
 * on any page other than /sandbox, finish the sign-in and send the visitor there.
 */
export function AuthLanding() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (apiMode === "mock" || pathname === "/sandbox") return;
    const hash = window.location.hash;
    if (!hash.includes("access_token=") && !hash.includes("error_code=")) return;
    void sandboxApi.session().then(() => router.replace("/sandbox"));
  }, [pathname, router]);

  return null;
}
