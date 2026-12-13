"use client";
import { useEffect, useState } from "react";
import { useSky } from "@/lib/store";
import type { ArtPiece } from "@/lib/content";
import { asset } from "@/lib/paths";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

function caption(p: ArtPiece) {
  return [p.label, p.year, p.medium].filter(Boolean).join(" · ");
}

/** Framed canvases. Without JS each frame links to the full image; with JS it opens a lightbox with a soft dolly-in. */
export function ArtGallery({ pieces, columns = "sm:grid-cols-2 lg:grid-cols-4" }: { pieces: ArtPiece[]; columns?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : pieces[active];
  useEffect(() => { useSky.setState({ artActive: active }); }, [active]);
  const step = (d: number) => setActive((i) => (i === null ? i : (i + d + pieces.length) % pieces.length));

  return (
    <>
      <ul className={`grid items-start gap-6 ${columns}`}>
        {pieces.map((p, i) => (
          <li key={p.id} className="reveal">
            <figure>
              <a
                href={asset(p.file)}
                className="frame block"
                data-frame={i}
                onClick={(e) => { e.preventDefault(); setActive(i); }}
                aria-label={`Open “${p.title}” full screen`}
              >
                <img src={asset(p.thumb)} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" className="h-auto w-full" />
              </a>
              <figcaption className="panel mt-3 px-3 py-2">
                <span className="display block text-lg">{p.title}</span>
                <span className="muted block text-sm">{caption(p) || <mark className="todo todo-inline">TODO(mahi): title, year, medium</mark>}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog open={current !== null} onOpenChange={(o) => !o && setActive(null)}>
        {current && (
          <DialogContent onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
            <div className="relative min-h-0">
              <img src={asset(current.file)} alt={current.alt} className="absolute inset-0 h-full w-full object-contain" />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3 pr-14">
              <div>
                <DialogTitle className="display text-2xl">{current.title}</DialogTitle>
                <DialogDescription className="max-w-3xl text-sm opacity-85">{current.alt}</DialogDescription>
              </div>
              <div className="flex gap-2" style={{ ["--paper" as string]: "#241c3a", ["--ink" as string]: "#f7efe8" }}>
                <button className="btn btn-ghost btn-sm" onClick={() => step(-1)} aria-label="Previous painting">←</button>
                <button className="btn btn-ghost btn-sm" onClick={() => step(1)} aria-label="Next painting">→</button>
                <a className="btn btn-ghost btn-sm" href={current.pinterestUrl} target="_blank" rel="noopener noreferrer">Pinterest</a>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
