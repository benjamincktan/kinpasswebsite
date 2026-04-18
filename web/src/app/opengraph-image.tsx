import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "KINPASS — Discover & Book Children's Activities in Malaysia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [georgiaFont, interFont] = await Promise.all([
    fetch(
      new URL("../../public/fonts/Georgia-Bold.ttf", import.meta.url)
    ).then((res) => res.arrayBuffer()),
    fetch(
      new URL("../../public/fonts/Inter-Medium.ttf", import.meta.url)
    ).then((res) => res.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #5B21B6, #7C3AED, #8B5CF6)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontFamily: "Georgia",
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          KINPASS
        </div>
        <div
          style={{
            fontSize: 32,
            fontFamily: "Inter",
            fontWeight: 500,
            color: "rgba(255,255,255,0.85)",
            textAlign: "center",
            marginTop: 20,
            maxWidth: 800,
          }}
        >
          Discover & Book Children&apos;s Activities in Malaysia
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 40,
            fontFamily: "Inter",
          }}
        >
          {["Swimming", "Arts", "STEM", "Music", "Martial Arts"].map((cat) => (
            <div
              key={cat}
              style={{
                background: "rgba(255,255,255,0.2)",
                borderRadius: 24,
                padding: "8px 20px",
                fontSize: 18,
                fontWeight: 500,
                color: "white",
              }}
            >
              {cat}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Georgia",
          data: georgiaFont,
          style: "normal",
          weight: 700,
        },
        {
          name: "Inter",
          data: interFont,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
