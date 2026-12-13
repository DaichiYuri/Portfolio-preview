import { profile, skills } from "@content/profile";
import { experience, education, awards } from "@content/experience";
import { getProjects, resumePdfExists } from "@/lib/content";
import { asset } from "@/lib/paths";
import { pageMeta } from "@/lib/seo";
import { Todo } from "@/components/ui/todo";
import { PrintButton } from "@/components/reader/print-button";

export const metadata = pageMeta({ title: "Résumé", description: `${profile.name}: ${profile.role} at ${profile.employer}. Backend (Java/Spring Boot) and AI agents (Python, Google ADK, MCP).`, path: "/resume/" });

// Email is plain text here on purpose (Mahi's call): /resume is for recruiters and ATS parsers.
const EMAIL = ["mahipal.kbrp2001", "gmail.com"].join("@");

/** First bullet points of a project's MDX body, as plain text. */
function bullets(body: string, max = 3) {
  return body.split("\n").filter((l) => l.startsWith("- ")).slice(0, max)
    .map((l) => l.slice(2).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\(.+?\)/g, "$1"));
}

export default function ResumePage() {
  const hasPdf = resumePdfExists(profile.resumePdf);
  const projects = getProjects().filter((p) => p.kind !== "work");
  return (
    <main id="main" data-phase="morning" className="resume px-5 pb-20 pt-28">
      <article className="mx-auto max-w-[52rem] bg-white p-6 text-[#151515] shadow-sm sm:p-12 print:p-0 print:shadow-none">
        <header>
          <h1 className="font-sans text-4xl font-bold tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-lg">{profile.role}: backend (Java/Spring Boot) &amp; AI agents (Python, Google ADK, MCP)</p>
          <p className="mt-2 text-sm">
            {EMAIL} · <a href={profile.links.github}>github.com/DaichiYuri</a> · <a href={profile.links.linkedin}>linkedin.com/in/mahipal-rajpurohit-00b4601a7</a>
          </p>
          <p className="text-sm">{profile.location}</p>
          <div className="mt-4 flex flex-wrap gap-2 print:hidden">
            {hasPdf && <a className="btn btn-primary btn-sm" href={asset(profile.resumePdf)} download>Download PDF</a>}
            <PrintButton />
          </div>
        </header>

        <section aria-labelledby="r-summary">
          <h2 id="r-summary">Summary</h2>
          <p>{profile.role} at {profile.employer}. {profile.headline} {profile.lookingFor}</p>
        </section>

        <section aria-labelledby="r-exp">
          <h2 id="r-exp">Experience</h2>
          {experience.map((r) => (
            <div key={`${r.org}-${r.title}`} className="r-item">
              <h3>{r.title}, {r.org}{r.team ? ` (${r.team})` : ""}</h3>
              <p className="r-date">{r.start} – {r.end}</p>
              {r.points.length > 0 && <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              {r.todo && <Todo>{r.todo}</Todo>}
            </div>
          ))}
        </section>

        <section aria-labelledby="r-proj">
          <h2 id="r-proj">Projects</h2>
          {projects.map((p) => (
            <div key={p.slug} className="r-item">
              <h3>{p.title}{p.award ? ` (${p.award})` : ""}</h3>
              <p className="r-date">{p.context.includes(p.year) ? p.context : `${p.context} · ${p.year}`}</p>
              <ul>{(bullets(p.body).length ? bullets(p.body) : [p.summary]).map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="r-edu">
          <h2 id="r-edu">Education</h2>
          <div className="r-item">
            <h3>{education.degree}</h3>
            <p className="r-date">{education.start} – {education.end}</p>
            <p>{education.school} · {education.grade}</p>
          </div>
        </section>

        <section aria-labelledby="r-awards">
          <h2 id="r-awards">Hackathons</h2>
          <ul>{awards.map((a) => <li key={a.title}>{a.title}: {a.detail}</li>)}</ul>
        </section>

        <section aria-labelledby="r-skills">
          <h2 id="r-skills">Skills</h2>
          <ul>{skills.map((s) => <li key={s.group}><strong>{s.group}:</strong> {s.items.join(", ")}</li>)}</ul>
        </section>
      </article>
    </main>
  );
}
