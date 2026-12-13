import Link from "next/link";
import type { ArtPiece } from "@/lib/content";
import { Section } from "./section";
import { ArtGallery } from "./art-gallery";

export function Gallery({ pieces }: { pieces: ArtPiece[] }) {
  return (
    <Section id="pins" phase="golden" eyebrow="Golden hour · Pins" title="Where pixels meet passion: a glimpse into my art">
      <ArtGallery pieces={pieces} />
      <p className="mt-10 flex flex-wrap gap-3">
        <Link href="/pins/" className="btn btn-primary">See all paintings</Link>
      </p>
    </Section>
  );
}
