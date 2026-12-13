import { notFound } from "next/navigation";
import { getStories, getStory } from "@/lib/content";
import { Article } from "@/components/reader/article";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getStories().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/pulps/[slug]">) {
  const s = getStory((await params).slug);
  return s ? pageMeta({ title: s.title, description: s.summary, path: `/pulps/${s.slug}/`, image: `/og/pulps/${s.slug}.jpg`, type: "article" }) : {};
}

export default async function StoryPage({ params }: PageProps<"/pulps/[slug]">) {
  const s = getStory((await params).slug);
  if (!s) notFound();
  return <Article post={s} kind="story" back={{ href: "/pulps/", label: "All stories" }} />;
}
