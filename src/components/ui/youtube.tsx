"use client";
import { useState } from "react";
import { asset } from "@/lib/paths";

/** Click-to-load YouTube: no third-party requests until the reader asks for the video. */
export function YouTube({ id, title, poster }: { id: string; title: string; poster?: string }) {
  const [on, setOn] = useState(false);
  const url = `https://www.youtube.com/watch?v=${id}`;
  if (on) {
    return (
      <div className="video">
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      </div>
    );
  }
  return (
    <a className="video video-facade" href={url} onClick={(e) => { e.preventDefault(); setOn(true); }}>
      {poster && <img src={asset(poster)} alt="" loading="lazy" decoding="async" />}
      <span className="video-play" aria-hidden="true">▶</span>
      <span className="video-label">Play “{title}”</span>
    </a>
  );
}
