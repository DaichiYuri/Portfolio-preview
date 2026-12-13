import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects, imageSize } from "@/lib/content";
import { Mdx } from "@/lib/mdx";
import { asset } from "@/lib/paths";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  return p ? pageMeta({ title: p.title, description: p.summary, path: `/projects/${p.slug}/`, image: `/og/projects/${p.slug}.jpg`, type: "article" }) : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const all = getProjects();
  const i = all.findIndex((x) => x.slug === p.slug);
  const next = all[(i + 1) % all.length]!;
  const size = p.cover ? imageSize(p.cover) : undefined;

  return (
    <PageShell phase="afternoon" eyebrow={`${p.context} · ${p.year}`} title={p.title} intro={<p>{p.summary}</p>}>
      <article className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="panel p-6 sm:p-8">
          {p.cover && (
            <img src={asset(p.cover)} alt={p.coverAlt ?? ""} width={size?.width} height={size?.height} className="mb-8 h-auto w-full rounded-xl bg-white" />
          )}
          <div className="prose"><Mdx source={p.body} /></div>
          {p.gallery.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {p.gallery.map((g) => {
                const s = imageSize(g.src);
                return <img key={g.src} src={asset(g.src)} alt={g.alt} width={s?.width} height={s?.height} loading="lazy" className="h-auto w-full rounded-xl bg-white" />;
              })}
            </div>
          )}
        </div>
        <aside className="grid content-start gap-4">
          <div className="panel p-6">
            {p.award && <p className="mb-3 font-semibold" style={{ color: "var(--accent)" }}>★ {p.award}</p>}
            <h2 className="text-xl">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
            {(p.links.repo || p.links.demo) && (
              <div className="mt-6 flex flex-wrap gap-2">
                {p.links.repo && <Button asChild size="sm"><a href={p.links.repo} target="_blank" rel="noopener noreferrer">Code</a></Button>}
                {p.links.demo && <Button asChild size="sm" variant="ghost"><a href={p.links.demo} target="_blank" rel="noopener noreferrer">Devpost</a></Button>}
              </div>
            )}
          </div>
          <nav aria-label="More projects" className="panel p-6">
            <p className="muted text-sm">Next islet</p>
            <Link href={`/projects/${next.slug}/`} className="display text-xl">{next.title} →</Link>
            <p className="mt-4"><Link href="/projects/">All projects</Link></p>
          </nav>
        </aside>
      </article>
    </PageShell>
  );
}
