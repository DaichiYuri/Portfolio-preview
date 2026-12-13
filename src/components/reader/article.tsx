import Link from "next/link";
import type { Post } from "@/lib/content";
import { Mdx } from "@/lib/mdx";
import { asset } from "@/lib/paths";
import { imageSize } from "@/lib/content";
import { YouTube } from "@/components/ui/youtube";
import { ReadingProgress } from "./reading-progress";

/** Shared reader for stories and posts: measure, rhythm, progress, reading time. */
export function Article({ post, kind, back }: { post: Post; kind: "story" | "post"; back: { href: string; label: string } }) {
  const size = post.cover ? imageSize(post.cover) : undefined;
  const dateLabel = post.date?.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
  return (
    <main id="main" data-phase="dusk" className="sky min-h-svh px-5 pb-24 pt-32">
      <ReadingProgress target="article" />
      <article id="article" className="panel mx-auto max-w-3xl p-6 sm:p-12">
        <header className="mb-10">
          <p className="muted text-sm font-semibold uppercase tracking-wider">
            {post.genre} · {post.readingMinutes} min read{dateLabel ? ` · ${dateLabel}` : ""}
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{post.title}</h1>
          <p className="muted mt-3 text-lg">{post.summary}</p>
          {(post.sample || post.draft) && (
            <p className="mt-4"><mark className="todo">{post.sample ? "Sample story (draft): replace with your own. " : "Draft. "}TODO(mahi)</mark></p>
          )}
          {post.cover && !post.youtube && (
            <img src={asset(post.cover)} alt={post.coverAlt ?? ""} width={size?.width} height={size?.height} className="mt-8 h-auto w-full rounded-xl" />
          )}
        </header>
        <div className={kind === "story" ? "prose reader" : "prose"}>
          <Mdx source={post.body} extra={{ YouTube: (p: { id: string; title: string }) => <YouTube {...p} poster={post.cover} /> }} />
        </div>
        <footer className="mt-14 border-t pt-6" style={{ borderColor: "var(--line)" }}>
          <Link href={back.href}>← {back.label}</Link>
        </footer>
      </article>
    </main>
  );
}
