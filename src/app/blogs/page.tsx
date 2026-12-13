import { StaticRedirect } from "@/components/layout/redirect";
import { absUrl } from "@/lib/seo";

export const metadata = { title: "Blog", alternates: { canonical: absUrl("/blog/") }, robots: { index: false } };
export default function OldBlogs() { return <StaticRedirect to="/blog/" label="the blog" />; }
