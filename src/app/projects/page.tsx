import { getProjects } from "@/lib/content";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectCard } from "@/components/sections/project-card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Projects", description: "AI agents and MCP servers, code-graph analysis, medical-imaging segmentation, a smart-glove VR workspace, and hackathon builds.", path: "/projects/" });

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <PageShell phase="afternoon" eyebrow="Afternoon" title="Projects" intro={<p>From enterprise AI agents to tumour segmentation and a glove that drives a virtual desktop.</p>}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}</ul>
    </PageShell>
  );
}
