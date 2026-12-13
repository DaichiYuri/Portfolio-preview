import Link from "next/link";
import type { Project } from "@/lib/content";
import { asset } from "@/lib/paths";

/** An "islet": one project. The whole card is a link to the project page. */
export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <li className="panel reveal group relative flex flex-col overflow-hidden" data-islet={index}>
      {p.cover ? (
        <div className="aspect-[16/9] overflow-hidden border-b" style={{ borderColor: "var(--line)", background: "#fff" }}>
          <img src={asset(p.cover)} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className="islet-art aspect-[16/9]" aria-hidden="true" data-seed={index} />
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="muted text-xs font-semibold uppercase tracking-wider">{p.context} · {p.year}</p>
        <h3 className="mt-1 text-2xl">
          <Link href={`/projects/${p.slug}/`} className="no-underline after:absolute after:inset-0 after:content-['']" style={{ color: "var(--ink)" }}>{p.title}</Link>
        </h3>
        {p.award && <p className="mt-1 text-sm font-semibold" style={{ color: "var(--accent)" }}>★ {p.award}</p>}
        <p className="mt-2 flex-1">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tags.slice(0, 5).map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
      </div>
    </li>
  );
}
