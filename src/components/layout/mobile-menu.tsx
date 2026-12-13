"use client";
import Link from "next/link";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { NAV } from "./nav";
import { ResumeModeToggle } from "./resume-mode-toggle";

/** The mobile navigation sheet. Loaded on first open, so Radix Dialog isn't in every page's initial JS. */
export default function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent aria-describedby={undefined}>
        <SheetTitle className="display mb-4 text-2xl">Menu</SheetTitle>
        <ul className="flex flex-col gap-1">
          {[{ href: "/", label: "Home" }, ...NAV, { href: "/resume/", label: "Résumé" }].map((n) => (
            <li key={n.href}>
              <Link href={n.href} onClick={() => onOpenChange(false)} className="display block py-2 text-xl no-underline" style={{ color: "var(--ink)" }}>{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-6"><ResumeModeToggle id="resume-mode-mobile" /></div>
      </SheetContent>
    </Sheet>
  );
}
