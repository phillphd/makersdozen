/** Site-wide constants used by metadata, the RSS feed, and the sitemap. */

export const SITE_NAME = "The Maker's Dozen";

export const SITE_TAGLINE = "Tasty bite-sized interviews, served fresh daily";

export const SITE_DESCRIPTION =
  "Tasty bite-sized interviews with creatives, served fresh daily. The same thirteen questions, a brand-new maker every day.";

/**
 * Canonical production URL. Set NEXT_PUBLIC_SITE_URL once a custom domain
 * exists; on Vercel the production URL is used as a fallback.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Buttondown newsletter embed endpoint (plain form POST, works without JS). */
export const BUTTONDOWN_SUBSCRIBE_URL =
  "https://buttondown.com/api/emails/embed-subscribe/mof1podcast";
