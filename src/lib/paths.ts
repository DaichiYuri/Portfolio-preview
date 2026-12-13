/** The deploy base path ("/Portfolio" or "/Portfolio-preview"); "" if unset. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public/ asset path with the base path. next/link adds it for routes; plain <img> does not. */
export function asset(path: string): string {
  return path.startsWith("http") ? path : `${BASE_PATH}${path}`;
}

export const IS_CANONICAL_DEPLOY = BASE_PATH === "/Portfolio";
