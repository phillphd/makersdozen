import { ImageResponse } from "next/og";
import { ACCENT_HEX, getAllInterviews, getInterview } from "@/lib/content";
import { OG_COLORS as C, OG_SIZE, loadGoogleFont } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllInterviews().map((i) => ({ slug: i.slug }));
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const interview = getInterview(slug);
  return [
    {
      id: "og",
      alt: interview
        ? `${interview.name} — Vol. ${interview.volumeLabel} of The Maker's Dozen`
        : "The Maker's Dozen",
      size: OG_SIZE,
      contentType: "image/png",
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const interview = getInterview(slug);
  if (!interview) return new Response("Not found", { status: 404 });

  const accent = ACCENT_HEX[interview.accent];
  const kicker = `THE MAKER'S DOZEN — VOL. ${interview.volumeLabel}`;
  const name = interview.name.toUpperCase();
  const footer = `${interview.discipline.toUpperCase()} · ${interview.dateLong} · 13 QUESTIONS, 13 ANSWERS`;

  const [oswald, yellowtail] = await Promise.all([
    loadGoogleFont("Oswald", 700, kicker + name + footer),
    loadGoogleFont("Yellowtail", 400, "featuring"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: C.cream,
          padding: "56px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Oswald",
              fontSize: 26,
              letterSpacing: 4,
              color: C.cream,
              background: C.ink,
              padding: "10px 22px",
              borderRadius: 12,
            }}
          >
            {kicker}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "Yellowtail",
              fontSize: 72,
              color: accent,
              transform: "rotate(-3deg)",
              marginBottom: -10,
              marginLeft: 6,
            }}
          >
            featuring
          </div>
          <div
            style={{
              fontFamily: "Oswald",
              fontSize: name.length > 16 ? 108 : 136,
              color: C.ink,
              lineHeight: 1.02,
              letterSpacing: -2,
              textShadow: `8px 8px 0 ${C.pink}`,
            }}
          >
            {name}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 13,
              background: accent,
              display: "flex",
            }}
          />
          <div
            style={{
              display: "flex",
              fontFamily: "Oswald",
              fontSize: 27,
              letterSpacing: 3,
              color: C.ink,
            }}
          >
            {footer}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Oswald", data: oswald, weight: 700, style: "normal" },
        { name: "Yellowtail", data: yellowtail, weight: 400, style: "normal" },
      ],
    }
  );
}
