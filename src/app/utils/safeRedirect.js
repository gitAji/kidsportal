// Only ever follow a ?redirect= that stays on this site. "//evil.com" and
// "/\evil.com" both leave it, so a single leading slash is not enough.
export function safeRedirect(value, fallback) {
  return typeof value === "string" && /^\/(?![/\\])[\w\-./?=&%]*$/.test(value) ? value : fallback;
}
