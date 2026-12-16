import { cn } from "@/lib/utils"
import { AVINA, DIGITS, RULES, TAGLINE, TM } from "./logo-paths"

/**
 * The AVINA 925 logo, drawn as vector outlines so it is sharp at any size.
 * Colour follows `currentColor`.
 *
 * - lockup:   AVINA™ · — 925 — · STERLING SILVER JEWELLERY (the full logo)
 * - compact:  AVINA™ · — 925 —  (where the tagline would be too small to read)
 * - wordmark: AVINA only, for use inside a line of text
 *
 * Downloadable copies: /public/brand/avina-925-logo(-light).svg and .png
 */
const VIEWBOX = {
  lockup: "212 260 880 350",
  compact: "253 260 819 298",
  wordmark: "253 268 794 153",
} as const

export function AvinaLogo({
  className,
  variant = "lockup",
  title = "AVINA 925 — Sterling Silver Jewellery",
  decorative = false,
}: {
  className?: string
  variant?: keyof typeof VIEWBOX
  title?: string
  /** Hide from assistive tech when the surrounding link already names it. */
  decorative?: boolean
}) {
  return (
    <svg
      viewBox={VIEWBOX[variant]}
      fill="currentColor"
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": title })}
      className={cn("block h-auto", className)}
    >
      <path d={AVINA} />
      {variant !== "wordmark" && (
        <>
          <path d={TM} />
          <path d={DIGITS} />
          {RULES.map((r) => (
            <rect key={r.x} x={r.x} y={r.y} width={r.w} height={r.h} />
          ))}
        </>
      )}
      {variant === "lockup" && <path d={TAGLINE} />}
    </svg>
  )
}
