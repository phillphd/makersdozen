import { ImageResponse } from "next/og";
import { OG_COLORS as C, OG_SIZE, loadGoogleFont } from "@/lib/og";

export const dynamic = "force-static";
export const alt =
  "The Maker's Dozen — tasty bite-sized interviews, served fresh daily";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const title = "THE MAKER'S DOZEN";
  const script = "tasty bite-sized interviews";
  const kicker = "13 QUESTIONS · 13 ANSWERS · A NEW MAKER EVERY DAY";

  const [oswald, yellowtail] = await Promise.all([
    loadGoogleFont("Oswald", 700, title + kicker),
    loadGoogleFont("Yellowtail", 400, script),
  ]);

  const stripe = [C.blue, C.purple, C.green, C.gold];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: C.cream,
        }}
      >
        <div style={{ display: "flex", height: 26, width: "100%" }}>
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} style={{ flex: 1, background: stripe[i % 4] }} />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "Yellowtail",
              fontSize: 64,
              color: C.blue,
              transform: "rotate(-3deg)",
              marginBottom: -6,
            }}
          >
            {script}
          </div>
          <div
            style={{
              fontFamily: "Oswald",
              fontSize: 128,
              color: C.ink,
              textShadow: `8px 8px 0 ${C.pink}`,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: "Oswald",
              fontSize: 28,
              color: C.ink,
              letterSpacing: 6,
              marginTop: 28,
            }}
          >
            {kicker}
          </div>
        </div>
        <div style={{ display: "flex", height: 26, width: "100%" }}>
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} style={{ flex: 1, background: stripe[i % 4] }} />
          ))}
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
