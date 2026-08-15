/**
 * Single source of truth for brand asset paths.
 *
 * Sources (originals live in the design project / brand folder):
 * - Pure-vector brand files ship as SVG.
 * - Texture-heavy illustrations (grain effects embed multi-MB rasters in
 *   the source SVGs) ship as @2x PNG renders sized for their display slot.
 *   Re-render from the originals if a slot's display size grows.
 */
export const ASSETS = {
  /** Multicolor scalloped canopy strip (header, repeat-x @ 52px tall) */
  awning: "/assets/awning.webp",
  /** Script wordmark + tagline (header) */
  logoWordmark: "/assets/logo-wordmark.svg",
  /** Script wordmark without tagline (tight spots) */
  logoWordmarkShort: "/assets/logo-wordmark-short.svg",
  /** Stacked script lockup */
  logoStacked: "/assets/logo-stacked.svg",
  /** Scalloped circle badge with wordmark (footer) */
  logoBadge: "/assets/logo-badge.svg",
  /** "Always Fresh!" starburst sticker */
  badgeFresh: "/assets/badge-fresh.png",
  /** MAKER pennant sticker */
  pennant: "/assets/pennant.png",
  /** Open pink donut box */
  pinkbox: "/assets/pinkbox.png",
  /** Pencil sticker */
  pencil: "/assets/pencil.png",
  /** "13 questions / 13 answers" tag pair */
  tags13: "/assets/tags-13.png",
  /** Dozey walking with a pencil (archive hero) */
  mascotPencil: "/assets/mascot-pencil.webp",
  /** Dozey marching with the MAKER pennant (social section) */
  mascotPennant: "/assets/mascot-pennant.webp",
  /** Dozey mid-jump, celebrating (newsletter) */
  mascotJump: "/assets/mascot-jump.svg",
  /** Dozey presenting, ta-da (interview hero) */
  mascotGesture: "/assets/mascot-gesture.svg",
  /** Dozey holding the open (empty) box (outro, 404) */
  mascotBox: "/assets/mascot-box.webp",
  /** Four-color sprinkle bars (footer) */
  rainbow: "/assets/rainbow.png",
} as const;
