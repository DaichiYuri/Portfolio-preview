"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { asset } from "@/lib/paths";

/** Static-host redirect: meta refresh (works without JS), client replace, and a visible link. */
export function StaticRedirect({ to, label }: { to: string; label: string }) {
  const router = useRouter();
  useEffect(() => { router.replace(to); }, [router, to]);
  return (
    <main id="main" data-phase="morning" className="sky grid min-h-svh place-items-center px-5">
      <meta httpEquiv="refresh" content={`0; url=${asset(to)}`} />
      <p className="panel p-6 text-lg">This page has moved to <Link href={to}>{label}</Link>.</p>
    </main>
  );
}
