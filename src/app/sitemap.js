import { SITE_URL, IS_PREVIEW_DEPLOY, PUBLIC_PAGES } from "@/lib/seo";

// No lastModified, priority or changeFrequency: search engines ignore the last
// two, and a date that changes on every build teaches them to ignore the first.
export default function sitemap() {
  // Deploy previews aren't the real site — give them an empty sitemap
  // rather than one advertising a throwaway preview domain.
  if (IS_PREVIEW_DEPLOY) {
    return [];
  }

  return PUBLIC_PAGES.map(({ path }) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
