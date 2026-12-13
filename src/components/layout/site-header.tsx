"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NAV } from "./nav";
import { ResumeModeToggle } from "./resume-mode-toggle";

const MobileMenu = dynamic(() => import("./mobile-menu"), { ssr: false });

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false); // load the sheet's code on first open only
  return (
    <header data-phase="morning" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5" style={{ color: "var(--ink)" }}>
      <nav aria-label="Main" className="panel mx-auto flex max-w-6xl items-center gap-3 px-3 py-2 sm:px-4">
        <Link href="/" className="display mr-auto text-lg no-underline" style={{ color: "var(--ink)" }} aria-current={pathname === "/" ? "page" : undefined}>
          Mahi <span className="muted font-sans text-sm">· DaichiYuri</span>
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="btn btn-quiet btn-sm" aria-current={pathname === n.href ? "page" : undefined}>{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="hidden sm:block"><ResumeModeToggle id="resume-mode-desktop" /></div>
        <Button asChild size="sm"><Link href="/resume/">Résumé</Link></Button>
        <Button
          variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open}
          onClick={() => { setWanted(true); setOpen(true); }}
        >☰</Button>
        {wanted && <MobileMenu open={open} onOpenChange={setOpen} />}
      </nav>
    </header>
  );
}
