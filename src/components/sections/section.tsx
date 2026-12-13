import type { Phase } from "@/lib/phases";
import { cn } from "@/lib/utils";

/** A home-page "time of day". The phase sets text colours; the sky behind comes from the canvas or the CSS day gradient. */
export function Section({ id, phase, title, eyebrow, children, className }: {
  id: string; phase: Phase; title: React.ReactNode; eyebrow: string; children: React.ReactNode; className?: string;
}) {
  return (
    <section id={id} data-phase={phase} aria-labelledby={`${id}-title`} className={cn("relative scroll-mt-24 px-5 py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-6xl">
        <p className="reveal mb-3 text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--ink)" }}>{eyebrow}</p>
        <h2 id={`${id}-title`} className="reveal mb-10 max-w-3xl text-4xl sm:text-6xl" style={{ color: "var(--ink)" }}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
