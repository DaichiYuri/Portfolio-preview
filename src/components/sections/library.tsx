import type { Post } from "@/lib/content";
import { Section } from "./section";
import { BookCard } from "./book-card";

export function Library({ stories, posts }: { stories: Post[]; posts: Post[] }) {
  return (
    <Section id="library" phase="dusk" eyebrow="Dusk · Pulps & blog" title="A lantern-lit study of stories and notes">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-2xl">Pulps: fiction</h3>
          <ul className="grid gap-4">{stories.map((s) => <BookCard key={s.slug} post={s} href={`/pulps/${s.slug}/`} kind="Story" />)}</ul>
        </div>
        <div>
          <h3 className="mb-4 text-2xl">Blog</h3>
          <ul className="grid gap-4">{posts.map((p) => <BookCard key={p.slug} post={p} href={`/blog/${p.slug}/`} kind="Post" />)}</ul>
        </div>
      </div>
    </Section>
  );
}
