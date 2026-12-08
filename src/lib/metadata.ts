import type { Metadata } from "next";
import { profile } from "@/content/profile";

/**
 * The Open Graph block for a page, given its path.
 *
 * Every page needs one of these because `openGraph` does not merge: declare
 * it in a route and it REPLACES the root layout's entirely — the site name,
 * and the og:image that the `opengraph-image.png` file convention would
 * otherwise contribute, both vanish. A page that wants nothing but its own
 * og:url still has to restate the rest, so the restatement lives here.
 *
 * Leaving og:url off instead would be worse than it sounds: the root's URL is
 * inherited, so every project page would announce itself as the homepage and
 * a shared link would canonicalise to the wrong page.
 *
 * `title` and `description` are deliberately absent. Next fills og:title and
 * og:description from the page's own `title` and `description`, which is what
 * gives "Splizo — Hardi Shah" instead of the homepage's title on a project.
 */
export function openGraph(path: string): Metadata["openGraph"] {
  return {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    url: path,
    // Spelled out because the file convention does not survive this object.
    // Served as a real .png: a static export writes a generated
    // `opengraph-image.tsx` to an extensionless file, which hosts label
    // text/plain and every scraper then refuses.
    images: ["/opengraph-image.png"],
  };
}
