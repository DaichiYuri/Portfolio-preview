import { profile } from "@content/profile";

export function SiteFooter() {
  const links = [
    { href: profile.links.github, label: "GitHub" },
    { href: profile.links.linkedin, label: "LinkedIn" },
    { href: profile.links.instagram, label: "Instagram" },
    { href: profile.links.pinterest, label: "Pinterest" },
  ];
  return (
    <footer data-phase="night" className="relative z-10 px-5 py-10 text-sm" style={{ background: "var(--sky-top)" }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name} · Built with Next.js &amp; three.js · Hosted on GitHub Pages</p>
        <ul className="flex flex-wrap gap-4">
          {links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer me">{l.label}</a></li>)}
        </ul>
      </div>
    </footer>
  );
}
