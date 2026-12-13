import Link from "next/link";
import { profile } from "@content/profile";
import { EmailActions } from "@/components/ui/email-actions";
import { Section } from "./section";

/** An original lily motif (百合, Yuri), drawn as simple petals. */
function Lily({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M60 138V70" />
      <path d="M60 104c-12-4-22-14-24-26 12 2 22 12 24 26z" />
      <path d="M60 70C48 56 46 30 60 6c14 24 12 50 0 64z" />
      <path d="M60 70C44 66 24 50 18 26c22 4 38 22 42 44z" />
      <path d="M60 70c16-4 36-20 42-44-22 4-38 22-42 44z" />
      <path d="M60 70c-4-10-4-20 0-30M60 70c6-8 10-16 12-26M60 70c-6-8-10-16-12-26" opacity=".6" />
    </svg>
  );
}

export function Contact() {
  const links = [
    { href: profile.links.github, label: "GitHub", sub: "DaichiYuri" },
    { href: profile.links.linkedin, label: "LinkedIn", sub: "Mahipal Rajpurohit" },
    { href: profile.links.instagram, label: "Instagram", sub: "@duh_vincing" },
    { href: profile.links.pinterest, label: "Pinterest", sub: "duh_vincing" },
  ];
  return (
    <Section id="contact" phase="night" eyebrow="Night · Contact" title="The stars are out. Say hello." className="min-h-svh">
      <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="panel reveal p-6 sm:p-8">
          <p className="text-xl">{profile.lookingFor}</p>
          <p className="muted mt-2">{profile.location}</p>
          <div className="mt-6"><EmailActions /></div>
          <p className="mt-6"><Link href="/resume/">Read the résumé →</Link></p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1" aria-label="Elsewhere">
          {links.map((l) => (
            <li key={l.href} className="panel reveal" data-constellation-target={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer me" className="flex items-baseline justify-between gap-3 p-4 no-underline">
                <span className="display text-xl" style={{ color: "var(--ink)" }}>{l.label}</span>
                <span className="muted text-sm">{l.sub}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Lily className="pointer-events-none absolute bottom-6 right-6 h-28 w-24 opacity-70 sm:h-40 sm:w-32" />
    </Section>
  );
}
