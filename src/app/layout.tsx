import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { profile, SITE_URL } from "@content/profile";
import { phaseCss } from "@/lib/phases";
import { asset, IS_CANONICAL_DEPLOY } from "@/lib/paths";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Analytics } from "@/components/layout/analytics";
import { Reveal } from "@/components/layout/reveal";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--font-fraunces", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://daichiyuri.github.io"),
  title: { default: `${profile.name} — Software Engineer · Backend & AI agents`, template: `%s · ${profile.name}` },
  description: `${profile.name} (${profile.handle}): ${profile.role} at ${profile.employer}. ${profile.headline} Also a painter and fiction writer.`,
  icons: { icon: asset("/icon.svg") },
  robots: IS_CANONICAL_DEPLOY ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffd8b5", width: "device-width", initialScale: 1 };

// Runs before first paint: marks JS as available and restores résumé mode without a flash.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=JSON.parse(localStorage.getItem('sky-atlas')||'{}');if(s.state&&s.state.resumeMode)d.classList.add('resume-mode')}catch(e){}})();`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: [profile.shortName, profile.handle],
  url: `${SITE_URL}/`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.employer },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Puducherry Technological University" },
  knowsAbout: ["Java", "Spring Boot", "AI agents", "Model Context Protocol", "Python", "Three.js", "Painting", "Fiction"],
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.instagram, profile.links.pinterest],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const vars = `:root{--paper-tex:url(${asset("/textures/paper.webp")});--brush-mask:url(${asset("/textures/brush-wipe.svg")});--daichi-font:url(${asset("/fonts/daichi.woff2")})}${phaseCss()}`;
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`} data-phase="dawn" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <style dangerouslySetInnerHTML={{ __html: vars }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <ViewTransition name="page">{children}</ViewTransition>
        <SiteFooter />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
