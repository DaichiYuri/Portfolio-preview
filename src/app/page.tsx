import { getArt, getPosts, getProjects, getStories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { profile } from "@content/profile";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Journey } from "@/components/sections/journey";
import { Projects } from "@/components/sections/projects";
import { Gallery } from "@/components/sections/gallery";
import { Library } from "@/components/sections/library";
import { Contact } from "@/components/sections/contact";
import { SkyStage } from "@/components/three/sky-stage";
import { milestones } from "@content/milestones";
import { asset } from "@/lib/paths";

export const metadata = pageMeta({
  title: `${profile.name} — Software Engineer · Backend & AI agents`,
  description: `${profile.role} at ${profile.employer}. ${profile.headline} ${profile.lookingFor}`,
  path: "/",
});

export default function Home() {
  const projects = getProjects();
  const featured = getArt().filter((p) => p.featured);
  const content = { art: featured.map((a) => ({ src: asset(a.thumb), width: a.width, height: a.height })), projects: projects.length, lanterns: milestones.length };
  return (
    <main id="main" className="day-sky">
      <SkyStage content={content} />
      <Hero />
      <About />
      <Journey />
      <Projects projects={projects} />
      <Gallery pieces={featured} />
      <Library stories={getStories()} posts={getPosts()} />
      <Contact />
    </main>
  );
}
