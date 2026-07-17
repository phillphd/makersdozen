/**
 * Single source of truth for brand asset paths.
 *
 * Some entries currently point at SVG placeholders because the original
 * PNG exceeded the design-project export cap. When the real PNG lands in
 * /public/assets, flip the extension here and everything updates.
 */
export const ASSETS = {
  awning: "/assets/awning.svg",
  logoHorizontal: "/assets/logo-horizontal.svg",
  logoStacked: "/assets/logo-stacked.png",
  badgeBlack: "/assets/badge-black.svg",
  badgeFresh: "/assets/badge-fresh.svg",
  pennant: "/assets/pennant.svg",
  pinkbox: "/assets/pinkbox.svg",
  pencil: "/assets/pencil.png",
  tags13: "/assets/tags-13.svg",
  mascotSit: "/assets/mascot-sit.svg",
  mascotRun: "/assets/mascot-run.svg",
  mascotPresent: "/assets/mascot-present.svg",
  mascotBox: "/assets/mascot-box.svg",
} as const;
