import { ImageResponse } from "next/og"

import { AVINA, DIGITS, RULES, TAGLINE, TM } from "@/components/brand/logo-paths"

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
        <svg width="620" height="247" viewBox="212 260 880 350" fill="#f7f3ec">
          <path d={AVINA} />
          <path d={TM} />
          <path d={DIGITS} />
          <path d={TAGLINE} />
          {RULES.map((r) => (
            <rect key={r.x} x={r.x} y={r.y} width={r.w} height={r.h} />
          ))}
        </svg>
        <div style={{ fontSize: 34, marginTop: 56, fontStyle: "italic", opacity: 0.85 }}>
          Your Jewellery Business. Our Manufacturing Expertise.
        </div>
      </div>
    ),
    size
  )
}
