import { getStories } from "@/lib/content";
import { PageShell } from "@/components/layout/page-shell";
import { BookCard } from "@/components/sections/book-card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Pulps: fiction", description: "Short fiction by Mahipal Rajpurohit: quiet sky fantasy and other tales.", path: "/pulps/" });

export default function PulpsPage() {
  return (
    <PageShell phase="dusk" eyebrow="Dusk" title="Pulps" intro={<p>Stories that breathe life into imagination.</p>}>
      <ul className="grid gap-5 md:grid-cols-2">{getStories().map((s) => <BookCard key={s.slug} post={s} href={`/pulps/${s.slug}/`} kind="Story" />)}</ul>
    </PageShell>
  );
}
