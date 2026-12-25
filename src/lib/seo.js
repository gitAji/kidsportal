// ─── Single source of truth for site-wide SEO config ─────────────────────────
// Used by robots.js, sitemap.js, and the root layout's metadata.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://wonderpupil.com";
export const SITE_NAME = "WonderPupil";

// Netlify sets CONTEXT to "production", "deploy-preview", "branch-deploy", or
// "dev" at build time. Any non-production deploy (like the preview sites for
// open PRs) should never be indexed, so callers can gate on this.
export const IS_PREVIEW_DEPLOY =
  process.env.CONTEXT === "deploy-preview" || process.env.CONTEXT === "branch-deploy";

export const GRADE_RANGE = "Preschool to Grade 10";

// The pages search engines should index. The sitemap and the llms files are
// built from this list.
export const PUBLIC_PAGES = [
  { path: "/", name: "Home", summary: "Product overview, features and curriculum highlights." },
  { path: "/maths-practice", name: "Free maths practice", summary: "Addition, subtraction, multiplication and division for pre-school to Grade 10, with no account." },
  { path: "/pricing", name: "Pricing", summary: "Free trial, Premium plan and the AI Tutor add-on." },
  { path: "/gift", name: "Gift cards", summary: "Buy 1 month, 6 months or a year of Premium as a gift." },
  { path: "/learning", name: "Curriculum", summary: "Subjects and grades." },
  { path: "/about", name: "About", summary: `About ${SITE_NAME}.` },
  { path: "/safety", name: "Child safety", summary: "The ad-free approach, privacy and parental controls." },
  { path: "/help", name: "Help Center", summary: "Questions about accounts, devices and getting started." },
  { path: "/contact", name: "Contact", summary: `How to reach the ${SITE_NAME} team.` },
  { path: "/privacy", name: "Privacy Policy", summary: "What is collected and how it is used." },
  { path: "/cookies", name: "Cookie Settings", summary: "What is stored in the browser." },
  { path: "/terms", name: "Terms of Service", summary: "The terms for using the service." },
];

// A page's title, description, canonical address and link preview. Setting
// openGraph replaces the root layout's, so it is filled in completely here.
export function pageMetadata({ path, title, description }) {
  const shared = `${title} | ${SITE_NAME}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: shared, description, url: path, siteName: SITE_NAME, locale: "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: shared, description, images: [image.url] },
  };
}
