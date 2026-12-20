import { cn } from "@/lib/utils"

/** Stock marker shown wherever a design appears (stock is set per design in the admin panel). */
export function StockBadge({ className, inStock = true }: { className?: string; inStock?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 bg-ivory/95 px-2.5 py-1 text-[9px] tracking-[0.2em] whitespace-nowrap text-navy uppercase",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", inStock ? "bg-[#1f8a5b]" : "bg-navy/40")} aria-hidden />
      {inStock ? "In stock" : "Out of stock"}
    </span>
  )
}
