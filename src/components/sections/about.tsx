import { about, skills } from "@content/profile";
import { Section } from "./section";

export function SkillsList({ compact = false }: { compact?: boolean }) {
  return (
    <dl className={compact ? "grid gap-2" : "grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"}>
      {skills.map((s) => (
        <div key={s.group} className={compact ? "flex flex-wrap gap-x-2" : ""}>
          <dt className={compact ? "font-semibold after:content-[':']" : "display text-xl"}>{s.group}</dt>
          <dd className={compact ? "" : "muted mt-1"}>{s.items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}

export function About() {
  return (
    <Section id="about" phase="morning" eyebrow="Morning · About" title={<>Logic <span aria-hidden="true">+</span><span className="sr-only">and</span> Art</>}>
      <div className="grid gap-6 md:grid-cols-2">
        <article className="panel reveal p-6 sm:p-8">
          <h3 className="mb-3 text-2xl">The workshop</h3>
          {about.logic.map((p) => <p key={p} className="mt-3">{p}</p>)}
        </article>
        <article className="panel reveal p-6 sm:p-8">
          <h3 className="mb-3 text-2xl">The easel</h3>
          {about.art.map((p) => <p key={p} className="mt-3">{p}</p>)}
        </article>
      </div>
      <div className="panel reveal mt-6 p-6 sm:p-8">
        <h3 className="mb-5 text-2xl">Tools I reach for</h3>
        <SkillsList />
      </div>
    </Section>
  );
}
