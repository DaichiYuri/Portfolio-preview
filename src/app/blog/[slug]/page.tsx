import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/content";
import { Article } from "@/components/reader/article";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  return p ? pageMeta({ title: p.title, description: p.summary, path: `/blog/${p.slug}/`, image: `/og/blog/${p.slug}.jpg`, type: "article" }) : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return <Article post={p} kind="post" back={{ href: "/blog/", label: "All posts" }} />;
}
