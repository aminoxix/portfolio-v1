import { ImageResponse } from "next/og";
import { PERSON, SITE_NAME } from "./_components/lib/seo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, #03A9F433 0%, transparent 50%)",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#03A9F4",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {PERSON.handle}
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            marginTop: 20,
          }}
        >
          {PERSON.legalName}
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#9ca3af",
            marginTop: 20,
          }}
        >
          {PERSON.jobTitle}
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#059BE0",
            marginTop: 40,
          }}
        >
          {SITE_NAME}
        </div>
      </div>
    ),
    { ...size },
  );
}
