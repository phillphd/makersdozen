/** Helpers for generating Open Graph images with next/og (satori). */

export const OG_SIZE = { width: 1200, height: 630 };

export const OG_COLORS = {
  cream: "#faf7ec",
  ink: "#262624",
  pink: "#ffb4d1",
  blue: "#01a6c4",
  purple: "#b380b9",
  green: "#19be55",
  gold: "#e7b031",
  muted: "#6e6b62",
};

/**
 * Fetch a TTF subset from Google Fonts for exactly the glyphs used.
 * Satori doesn't support woff2; fetching without a browser UA makes
 * Google return truetype sources.
 */
export async function loadGoogleFont(
  family: string,
  weight: number,
  text: string
): Promise<ArrayBuffer> {
  const url = `https://fonts.googleapis.com/css2?family=${family.replaceAll(
    " ",
    "+"
  )}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
  if (!match) throw new Error(`Could not resolve font source for ${family}`);
  return (await fetch(match[1])).arrayBuffer();
}
