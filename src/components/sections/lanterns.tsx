"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Milestone } from "@content/milestones";
import { Todo } from "@/components/ui/todo";
import { useSky } from "@/lib/store";

/**
 * The lantern path. Each milestone is a real list item with a button (keyboard + screen-reader friendly).
 * Lanterns light up as they scroll into view; hover, focus or click opens the blurb.
 * The 3D lanterns mirror `data-lit` / `data-open` (see three/Lanterns).
 */
export function Lanterns({ items }: { items: Milestone[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const i = items.findIndex((m) => m.id === open);
    useSky.setState({ lanternActive: i < 0 ? null : i });
  }, [open, items]);

  useEffect(() => {
    const lis = listRef.current?.querySelectorAll<HTMLElement>("li.lantern");
    if (!lis) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.dataset.lit = "true";
        const n = Number(el.dataset.lantern) + 1;
        if (n > useSky.getState().lanternsLit) useSky.setState({ lanternsLit: n });
      }
    }, { rootMargin: "0px 0px -35% 0px" });
    lis.forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={listRef} className="relative grid gap-3 sm:grid-cols-2" aria-label="Milestones, in order">
      {items.map((m, i) => {
        const isOpen = open === m.id;
        const panelId = `lantern-${m.id}`;
        return (
          <li
            key={m.id}
            className="lantern panel reveal p-4"
            data-open={isOpen}
            data-lit="false"
            data-lantern={i}
            onFocus={() => setOpen(m.id)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen((o) => (o === m.id ? null : o)); }}
          >
            <button
              type="button"
              className="flex w-full items-start gap-3 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : m.id)}
            >
              <span className="lantern-dot" aria-hidden="true" />
              <span>
                <span className="muted block text-xs font-semibold uppercase tracking-wider">{String(i + 1).padStart(2, "0")}{m.when ? ` · ${m.when}` : ""}</span>
                <span className="display block text-xl">{m.name}</span>
              </span>
            </button>
            <div id={panelId} className="lantern-blurb mt-3 pl-7 text-[0.97rem]">
              <p>{m.blurb}</p>
              {m.todo && <Todo>{m.todo}</Todo>}
              {m.project && <p className="mt-2"><Link href={`/projects/${m.project}/`}>See the project →</Link></p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
