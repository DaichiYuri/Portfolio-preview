import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" data-phase="dusk" className="sky grid min-h-svh place-items-center px-5 pt-24">
      <div className="panel max-w-lg p-8 text-center">
        <p className="muted text-sm font-semibold uppercase tracking-widest">404</p>
        <h1 className="mt-2 text-4xl">Lost in the clouds</h1>
        <p className="mt-3">This page drifted off the map.</p>
        <p className="mt-6 flex justify-center gap-3"><Link className="btn btn-primary" href="/">Back to the sky</Link><Link className="btn btn-ghost" href="/resume/">Résumé</Link></p>
      </div>
    </main>
  );
}
