import Link from "next/link";
import { profile } from "@content/profile";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/paths";

export function Hero() {
  return (
    <section id="top" data-phase="dawn" aria-labelledby="hero-title" className="relative flex min-h-svh items-end overflow-hidden px-5 pb-[10vh] pt-28">
      {/* Painted still of the 3D dawn: the fallback for no-WebGL, reduced motion, low tier and résumé mode. */}
      <picture className="hero-still">
        <source media="(max-aspect-ratio: 4/5)" srcSet={asset("/hero/dawn-tall.webp")} />
        <img
          src={asset("/hero/dawn-wide.webp")}
          srcSet={`${asset("/hero/dawn-wide-1000.webp")} 1000w, ${asset("/hero/dawn-wide.webp")} 1600w`}
          sizes="100vw" alt="" width={1600} height={1000} fetchPriority="high" decoding="async"
        />
      </picture>
      <p className="daichi absolute z-[1] right-4 top-24 text-2xl opacity-80 sm:right-8 sm:text-3xl" aria-hidden="true" title="Daichi: great earth">大地</p>
      <div className="relative mx-auto w-full max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]">{profile.tagline}</p>
        <h1 id="hero-title" className="text-[clamp(3rem,10vw,7.5rem)]">{profile.name}</h1>
        <div className="panel mt-6 max-w-2xl p-6 sm:p-8">
          <p className="text-xl sm:text-2xl">
            <strong className="font-semibold">{profile.role} at {profile.employer}.</strong>{" "}
            {profile.headline}
          </p>
          <p className="mt-3 font-semibold" style={{ color: "var(--accent)" }}>{profile.lookingFor}</p>
          <p className="muted mt-2 text-sm">{profile.location}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild><Link href="/resume/">Résumé</Link></Button>
            <Button asChild variant="ghost"><a href={profile.links.github} target="_blank" rel="noopener noreferrer me">GitHub</a></Button>
            <Button asChild variant="ghost"><a href="#contact">Contact</a></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
