import { siteCredit } from "@/config/site"
import { cn } from "@/lib/utils"

/**
 * Running credit line at the foot of the site. Pure CSS marquee: the group is
 * rendered twice and slides by exactly one copy, so the loop is seamless.
 * Pauses on hover and stays still for visitors who prefer reduced motion.
 */
export function DemoCredit({
  variant = "footer",
  className,
}: {
  /** "footer": quiet navy strip · "hero": emerald strip over the hero image */
  variant?: "footer" | "hero"
  className?: string
}) {
  const hero = variant === "hero"
  const name = cn("font-lys text-[1.15em] normal-case tracking-[0.04em]", hero ? "text-white" : "text-ivory")
  const items = Array.from({ length: 4 })
  const group = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((_, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="px-8">{siteCredit.notice}</span>
          <Sparkle className={hero ? "text-[#c9f2d9]" : "text-ivory/60"} />
          <span className="px-8">
            Designed &amp; developed by <span className={name}>{siteCredit.studio}</span>
          </span>
          <Sparkle className={hero ? "text-[#c9f2d9]" : "text-ivory/60"} />
          <span className="px-8">
            Developer · <span className={name}>{siteCredit.developer}</span>
          </span>
          <Sparkle className={hero ? "text-[#c9f2d9]" : "text-ivory/60"} />
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className={cn(
        "group/credit relative overflow-hidden text-[10px] tracking-[0.32em] uppercase",
        hero
          ? "bg-[#0f6b45]/90 py-2.5 text-white/85 backdrop-blur-[2px]"
          : "border-t border-ivory/10 bg-navy-deep py-4 text-ivory/55",
        className,
      )}
    >
      <p className="sr-only">
        {siteCredit.notice}. Designed and developed by {siteCredit.studio}. Developer: {siteCredit.developer}.
      </p>
      <div aria-hidden className="credit-marquee flex w-max group-hover/credit:[animation-play-state:paused]">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 28" className={cn("h-3 w-2.5 shrink-0 fill-current", className)} aria-hidden>
      <path d="M10 0 Q11.3 12.2 20 14 Q11.3 15.8 10 28 Q8.7 15.8 0 14 Q8.7 12.2 10 0Z" />
    </svg>
  )
}
