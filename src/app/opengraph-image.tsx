import { ImageResponse } from "next/og";

export const alt = "DateMarket — Premium Moroccan dates";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social-sharing card. Latin text only: next/og ships without Arabic glyphs.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #35200f 0%, #4f2f1b 100%)",
          color: "#f7f0e4",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -2, display: "flex" }}>
          Date<span style={{ color: "#d4b068" }}>Market</span>
        </div>
        <div style={{ marginTop: 20, fontSize: 38, color: "#e2cbb0", display: "flex" }}>
          Premium Moroccan Dates
        </div>
        <div style={{ marginTop: 40, width: 120, height: 3, background: "#d4b068", display: "flex" }} />
      </div>
    ),
    size
  );
}
