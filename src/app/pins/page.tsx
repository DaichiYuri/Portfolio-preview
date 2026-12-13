import { profile } from "@content/profile";
import { getArt } from "@/lib/content";
import { PageShell } from "@/components/layout/page-shell";
import { ArtGallery } from "@/components/sections/art-gallery";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Pins: paintings", description: "Paintings, portraits and sketchbook pieces by Mahipal Rajpurohit (duh_vincing).", path: "/pins/" });

export default function PinsPage() {
  const art = getArt();
  const ordered = [...art.filter((a) => a.featured), ...art.filter((a) => !a.featured)];
  return (
    <PageShell phase="golden" eyebrow="Golden hour" title="Pins" intro={<p>Paintings, portraits and sketchbook pieces. More on <a href={profile.links.pinterest} target="_blank" rel="noopener noreferrer">Pinterest</a> and <a href={profile.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>}>
      <ArtGallery pieces={ordered} columns="sm:grid-cols-2 lg:grid-cols-3" />
    </PageShell>
  );
}
