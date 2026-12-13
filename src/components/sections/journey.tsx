import { experience, education, awards } from "@content/experience";
import { milestones } from "@content/milestones";
import { Todo } from "@/components/ui/todo";
import { Section } from "./section";
import { Lanterns } from "./lanterns";

export function ExperienceList() {
  return (
    <ol className="grid gap-4">
      {experience.map((r) => (
        <li key={`${r.org}-${r.title}`} className="panel reveal p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-2xl">{r.title}</h3>
            <p className="muted text-sm font-semibold">{r.start} – {r.end}</p>
          </div>
          <p className="font-semibold" style={{ color: "var(--accent)" }}>{r.org}{r.team ? ` · ${r.team}` : ""}</p>
          {r.points.map((p) => <p key={p} className="mt-2">{p}</p>)}
          {r.todo && <Todo>{r.todo}</Todo>}
        </li>
      ))}
    </ol>
  );
}

export function Journey() {
  return (
    <Section id="journey" phase="noon" eyebrow="Noon · Experience & milestones" title="Every milestone is a story. Here’s mine.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h3 className="mb-4 text-2xl">Experience</h3>
          <ExperienceList />
          <div className="panel reveal mt-4 p-6">
            <h3 className="text-xl">Education</h3>
            <p className="mt-1">{education.degree}</p>
            <p className="muted">{education.school} · {education.start}–{education.end} · {education.grade}</p>
            <h3 className="mt-5 text-xl">Hackathons</h3>
            <ul className="mt-1">{awards.map((a) => <li key={a.title}><strong>{a.title}</strong> · {a.detail}</li>)}</ul>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-2xl">The lantern path</h3>
          <Lanterns items={milestones} />
        </div>
      </div>
    </Section>
  );
}
