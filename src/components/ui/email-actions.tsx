"use client";
import { useState, useSyncExternalStore } from "react";
import { emailAddress } from "@/lib/email";
import { Button } from "./button";
import { asset } from "@/lib/paths";

const noop = () => () => {};

/** "Email me" + "Copy email". The address is built in the browser, so it is never in the HTML. */
export function EmailActions({ size = "md" }: { size?: "md" | "sm" }) {
  // false during static render (so the address is never in HTML), true in the browser.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const href = hydrated ? `mailto:${emailAddress()}` : undefined;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(emailAddress());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${emailAddress()}`;
    }
  }

  return (
    <span className="inline-flex flex-wrap gap-3">
      {href ? (
        <Button asChild size={size}><a href={href}>Email me</a></Button>
      ) : (
        <noscript>
          <span className="muted">Email: enable JavaScript, or see the <a href={asset("/resume/")}>résumé</a>.</span>
        </noscript>
      )}
      <Button variant="ghost" size={size} onClick={copy} disabled={!href}>
        {copied ? "Copied ✓" : "Copy email"}
      </Button>
      <span aria-live="polite" className="sr-only">{copied ? "Email address copied to clipboard" : ""}</span>
    </span>
  );
}
