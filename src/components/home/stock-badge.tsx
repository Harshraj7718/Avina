import { cn } from "@/lib/utils"

/** "In stock" marker shown wherever a design appears. */
export function StockBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 bg-ivory/95 px-2.5 py-1 text-[9px] tracking-[0.2em] whitespace-nowrap text-navy uppercase",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-[#1f8a5b]" aria-hidden />
      In stock
    </span>
  )
}
