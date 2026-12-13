"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSky } from "@/lib/store";
import { Switch } from "@/components/ui/switch";

/** Résumé mode: turns off WebGL, motion and the painted sky site-wide (persisted). */
export function ResumeModeToggle({ id }: { id: string }) {
  const resumeMode = useSky((s) => s.resumeMode);
  const setResumeMode = useSky((s) => s.setResumeMode);
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => { document.documentElement.classList.toggle("resume-mode", resumeMode); }, [resumeMode]);
  return (
    <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold">
      <Switch
        id={id}
        checked={resumeMode}
        onCheckedChange={(on) => {
          setResumeMode(on);
          if (on && pathname === "/") router.push("/resume/");
        }}
      />
      Résumé mode
    </label>
  );
}
