import { cn } from "@/lib/utils"

/**
 * AVINA wordmark — high-contrast display capitals with crossbar-less "Λ" A's,
 * hairline serifs and a sparkle in place of the I's dot. Drawn as vector
 * shapes so it stays crisp at any size; colour follows `currentColor`.
 * Static copies: /public/brand/avina-wordmark.svg (navy) and -light.svg (ivory).
 */
export function AvinaLogo({
  className,
  title = "AVINA",
  decorative = false,
}: {
  className?: string
  title?: string
  /** Hide from assistive tech when the surrounding link already names it. */
  decorative?: boolean
}) {
  return (
    <svg viewBox="-4 -8 561 114" fill="currentColor" {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": title })} className={cn("block h-auto", className)}>
      <path d="M42.5 0 L45.5 -4 L49.5 0 L84 100 L73 100Z" />
      <path d="M42.5 0 L44.6 0 L8.4 100 L6.3 100Z" />
      <rect x="0" y="98.4" width="17" height="1.6" />
      <rect x="65" y="98.4" width="26" height="1.6" />
      <path d="M139 0 L150 0 L182.5 101 L177.5 103Z" />
      <path d="M216 0 L218.1 0 L182.5 101 L180.4 101Z" />
      <rect x="130" y="0" width="29" height="1.6" />
      <rect x="208" y="0" width="18" height="1.6" />
      <path d="M274 0 L284 0 L281.2 60 L276.8 60Z" />
      <rect x="267" y="0" width="24" height="1.6" />
      <path d="M279 69 Q280.3 81.2 288.5 82.5 Q280.3 83.8 279 96 Q277.7 83.8 269.5 82.5 Q277.7 81.2 279 69Z" />
      <rect x="346" y="0" width="2.1" height="100" />
      <rect x="412" y="0" width="2.1" height="101" />
      <path d="M344 0 L356 0 L414.1 101 L403 101Z" />
      <rect x="336" y="0" width="21" height="1.6" />
      <rect x="337" y="98.4" width="20" height="1.6" />
      <rect x="403" y="0" width="20" height="1.6" />
      <path d="M504.5 0 L507.5 -4 L511.5 0 L546 100 L535 100Z" />
      <path d="M504.5 0 L506.6 0 L470.4 100 L468.3 100Z" />
      <rect x="462" y="98.4" width="17" height="1.6" />
      <rect x="527" y="98.4" width="26" height="1.6" />
    </svg>
  )
}
