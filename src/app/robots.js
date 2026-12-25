import { SITE_URL, IS_PREVIEW_DEPLOY } from "@/lib/seo";
import { CRAWLERS, humanCheckOn } from "@/lib/humanCheck";

const PRIVATE = [
  "/api/",
  "/dashboard",
  "/analytics",
  "/child-dashboard",
  "/child-profile",
  "/child-settings",
  "/billing",
  "/subscription-management",
  "/avatar-customizer",
  "/avatar-shop",
  "/sticker-book",
  "/payment",
  "/grades",
  "/support",
  "/profile",
  "/teacher-admin",
  "/super-admin",
  "/learning-zone",
];

export default function robots() {
  // Netlify deploy previews and branch deploys are not the real site —
  // never let them get indexed under their own preview domain.
  if (IS_PREVIEW_DEPLOY) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  // With the human check on, only the crawlers it lets in are welcome.
  const rules = humanCheckOn()
    ? [{ userAgent: CRAWLERS, allow: "/", disallow: PRIVATE }, { userAgent: "*", disallow: "/" }]
    : [{
      // AI search and assistant crawlers share the same rules. To keep one
      // out, move it to its own entry with disallow: "/".
      userAgent: ["*", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended"],
      allow: "/",
      disallow: PRIVATE,
    }];

  return {
    rules,
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
