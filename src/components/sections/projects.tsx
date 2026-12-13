import Link from "next/link";
import type { Project } from "@/lib/content";
import { Section } from "./section";
import { ProjectCard } from "./project-card";
import { IsletSync } from "./islet-sync";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" phase="afternoon" eyebrow="Afternoon · Projects" title="An archipelago of things I’ve built">
      <IsletSync rootId="project-islets" />
      <ul id="project-islets" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
      </ul>
      <p className="mt-8"><Link href="/projects/" className="btn btn-ghost">All projects</Link></p>
    </Section>
  );
}
