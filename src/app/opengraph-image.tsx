import { ImageResponse } from "next/og"

export const alt = "AVINA DIRECT — Manufacturer-direct 925 Sterling Silver Jewellery"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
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
          background: "#0f1d38",
          color: "#f7f3ec",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 132, letterSpacing: 36, fontWeight: 300 }}>AVINA</div>
        <div style={{ fontSize: 22, letterSpacing: 14, opacity: 0.6, marginTop: 12 }}>DIRECT · 925 SILVER</div>
        <div style={{ fontSize: 34, marginTop: 56, fontStyle: "italic", opacity: 0.85 }}>
          Your Jewellery Business. Our Manufacturing Expertise.
        </div>
      </div>
    ),
    size
  )
}
