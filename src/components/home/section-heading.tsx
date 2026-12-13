import Link from "next/link"
import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  tone = "dark",
  link,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  text?: string
  align?: "center" | "left"
  tone?: "dark" | "light"
  link?: { label: string; href: string }
  className?: string
}) {
  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        tone === "light" ? "text-ivory" : "text-navy",
        className
      )}
    >
      {eyebrow && <p data-split="eyebrow" className="text-[10px] tracking-[0.38em] uppercase opacity-60">{eyebrow}</p>}
      <h2 data-split="heading" className="max-w-3xl font-display text-4xl leading-[1.05] font-light md:text-[3.4rem]">{title}</h2>
      {text && <p data-split="text" className="max-w-xl text-sm leading-relaxed opacity-65 md:text-[15px]">{text}</p>}
      {link && (
        <Link href={link.href} className="footer-link mt-2 text-[11px] tracking-[0.26em] uppercase">
          {link.label}
        </Link>
      )}
    </div>
  )
}
