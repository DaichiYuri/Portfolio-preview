import "server-only";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import mediaSizes from "@content/media/sizes.json";
import artManifest from "@content/art/manifest.json";

const ROOT = join(process.cwd(), "content");
const WPM = 220;

const image = { cover: z.string().optional(), coverAlt: z.string().optional() };

const projectSchema = z.object({
  title: z.string(),
  context: z.string(),
  year: z.coerce.string(),
  kind: z.enum(["work", "hackathon", "research", "academic"]),
  award: z.string().optional(),
  order: z.number(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  links: z.object({ repo: z.url().optional(), demo: z.url().optional() }).default({}),
  ...image,
  gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
});

const postSchema = z.object({
  title: z.string(),
  summary: z.string(),
  genre: z.string(),
  date: z.coerce.date().optional(),
  ...image,
  youtube: z.string().optional(),
  stub: z.boolean().default(false),
  draft: z.boolean().default(false),
  sample: z.boolean().default(false),
});

type WithBody<T> = T & { slug: string; body: string; words: number; readingMinutes: number };

function readCollection<S extends z.ZodType>(dir: string, schema: S): WithBody<z.infer<S>>[] {
  const folder = join(ROOT, dir);
  if (!existsSync(folder)) return [];
  return readdirSync(folder)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(readFileSync(join(folder, file), "utf8"));
      const parsed = schema.safeParse(data);
      if (!parsed.success) throw new Error(`Invalid frontmatter in content/${dir}/${file}:\n${z.prettifyError(parsed.error)}`);
      const words = content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
      return { ...(parsed.data as object), slug: file.replace(/\.mdx$/, ""), body: content, words, readingMinutes: Math.max(1, Math.round(words / WPM)) } as WithBody<z.infer<S>>;
    });
}

export type Project = WithBody<z.infer<typeof projectSchema>>;
export type Post = WithBody<z.infer<typeof postSchema>>;

export const getProjects = (): Project[] => readCollection("projects", projectSchema).sort((a, b) => a.order - b.order);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

const byDate = (a: Post, b: Post) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0) || a.title.localeCompare(b.title);
export const getPosts = (): Post[] => readCollection("blog", postSchema).sort(byDate);
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
export const getStories = (): Post[] => readCollection("pulps", postSchema).sort(byDate);
export const getStory = (slug: string) => getStories().find((p) => p.slug === slug);

export function imageSize(src: string): { width: number; height: number } | undefined {
  return (mediaSizes as Record<string, { width: number; height: number }>)[src];
}

const artSchema = z.object({
  pieces: z.array(z.object({
    id: z.string(),
    source: z.string(),
    title: z.string(),
    titleIsPlaceholder: z.boolean().default(false),
    year: z.number().nullable(),
    medium: z.string().nullable(),
    alt: z.string().min(10),
    label: z.string().optional(),
    pinterestUrl: z.url(),
    featured: z.boolean(),
    file: z.string(),
    thumb: z.string(),
    width: z.number(),
    height: z.number(),
  })),
});
export type ArtPiece = z.infer<typeof artSchema>["pieces"][number];
export const getArt = (): ArtPiece[] => artSchema.parse(artManifest).pieces;

export const resumePdfExists = (pdf: string) => existsSync(join(process.cwd(), "public", pdf));
