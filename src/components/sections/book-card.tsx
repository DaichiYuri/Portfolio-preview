import Link from "next/link";
import type { Post } from "@/lib/content";
import { asset } from "@/lib/paths";

/** A book on the dusk shelf: a blog post or a story. */
export function BookCard({ post, href, kind }: { post: Post; href: string; kind: "Story" | "Post" }) {
  return (
    <li className="panel reveal group relative flex gap-4 overflow-hidden p-4">
      <div className="book-spine" aria-hidden="true" />
      {post.cover && (
        <img src={asset(post.cover)} alt="" loading="lazy" decoding="async" className="h-28 w-24 flex-none rounded-md object-cover sm:h-32 sm:w-28" />
      )}
      <div className="min-w-0">
        <p className="muted text-xs font-semibold uppercase tracking-wider">
          {kind} · {post.genre} · {post.readingMinutes} min read
          {post.sample && " · Sample"}{post.stub && " · Draft"}
        </p>
        <h3 className="mt-1 text-xl sm:text-2xl">
          <Link href={href} className="no-underline after:absolute after:inset-0 after:content-['']" style={{ color: "var(--ink)" }}>{post.title}</Link>
        </h3>
        <p className="mt-1">{post.summary}</p>
      </div>
    </li>
  );
}
