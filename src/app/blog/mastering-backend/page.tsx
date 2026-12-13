import { StaticRedirect } from "@/components/layout/redirect";
import { absUrl } from "@/lib/seo";

// The old site's only blog card linked here; that card was "Curry's Paradox".
export const metadata = { title: "Curry's Paradox", alternates: { canonical: absUrl("/blog/currys-paradox/") }, robots: { index: false } };
export default function OldPost() { return <StaticRedirect to="/blog/currys-paradox/" label="Curry's Paradox" />; }
