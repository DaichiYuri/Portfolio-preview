import Link from "next/link";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { ComponentProps } from "react";
import { Todo, Inferred } from "@/components/ui/todo";
import { YouTube } from "@/components/ui/youtube";
import { asset } from "@/lib/paths";

function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  if (href.startsWith("#")) return <a href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />;
}

function Img({ src = "", alt = "", ...rest }: ComponentProps<"img">) {
  return <img src={typeof src === "string" ? asset(src) : ""} alt={alt} loading="lazy" decoding="async" {...rest} />;
}

const components = { a: A, img: Img, Todo, Inferred, YouTube };

export function Mdx({ source, extra }: { source: string; extra?: Record<string, unknown> }) {
  return (
    <MDXRemote
      source={source}
      components={{ ...components, ...extra }}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
    />
  );
}
