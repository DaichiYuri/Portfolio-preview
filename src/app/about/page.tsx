import { about, profile } from "@content/profile";
import { PageShell } from "@/components/layout/page-shell";
import { SkillsList } from "@/components/sections/about";
import { ExperienceList } from "@/components/sections/journey";
import { education } from "@content/experience";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About", description: `${profile.name}: engineer, painter and storyteller. ECE graduate building backend and AI agents.`, path: "/about/" });

export default function AboutPage() {
  return (
    <PageShell phase="morning" eyebrow="About" title={<>Logic <span aria-hidden="true">+</span><span className="sr-only">and</span> Art</>} intro={<p>{profile.tagline}</p>}>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="panel p-6 sm:p-8" aria-labelledby="logic"><h2 id="logic" className="text-3xl">Logic</h2>{about.logic.map((p) => <p key={p} className="mt-3">{p}</p>)}</section>
        <section className="panel p-6 sm:p-8" aria-labelledby="art"><h2 id="art" className="text-3xl">Art</h2>{about.art.map((p) => <p key={p} className="mt-3">{p}</p>)}</section>
      </div>
      <section className="mt-12" aria-labelledby="exp"><h2 id="exp" className="mb-4 text-3xl">Experience</h2><ExperienceList /></section>
      <section className="panel mt-12 p-6 sm:p-8" aria-labelledby="edu">
        <h2 id="edu" className="text-3xl">Education</h2>
        <p className="mt-2">{education.degree}</p>
        <p className="muted">{education.school} · {education.start}–{education.end} · {education.grade}</p>
      </section>
      <section className="panel mt-6 p-6 sm:p-8" aria-labelledby="skills"><h2 id="skills" className="mb-5 text-3xl">Skills</h2><SkillsList /></section>
    </PageShell>
  );
}
