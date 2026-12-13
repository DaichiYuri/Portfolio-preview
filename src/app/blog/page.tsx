import { getPosts } from "@/lib/content";
import { PageShell } from "@/components/layout/page-shell";
import { BookCard } from "@/components/sections/book-card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Blog", description: "Notes on maths, engineering and the things I'm learning.", path: "/blog/" });

export default function BlogPage() {
  return (
    <PageShell phase="dusk" eyebrow="Dusk" title="Blog" intro={<p>Thoughts, insights and discoveries.</p>}>
      <ul className="grid gap-5 md:grid-cols-2">{getPosts().map((p) => <BookCard key={p.slug} post={p} href={`/blog/${p.slug}/`} kind="Post" />)}</ul>
    </PageShell>
  );
}
