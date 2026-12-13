import type { Phase } from "@/lib/phases";
import { cn } from "@/lib/utils";

/** Inner pages: one time of day, a painted sky band, content on paper. */
export function PageShell({ phase, eyebrow, title, intro, children, wide = true }: {
  phase: Phase; eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; children: React.ReactNode; wide?: boolean;
}) {
  return (
    <main id="main" data-phase={phase} className="sky min-h-svh px-5 pb-24 pt-32">
      <div className={cn("mx-auto", wide ? "max-w-6xl" : "max-w-3xl")}>
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">{eyebrow}</p>}
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        {intro && <div className="mt-4 max-w-2xl text-lg">{intro}</div>}
        <div className="mt-10">{children}</div>
      </div>
    </main>
  );
}
