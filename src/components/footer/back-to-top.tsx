"use client"

import { motion } from "motion/react"
import { ArrowUp } from "lucide-react"

export function BackToTop() {
  return (
    <motion.button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group inline-flex items-center gap-3 text-[10px] tracking-[0.26em] text-ivory/60 uppercase transition-colors hover:text-ivory"
      aria-label="Back to top"
    >
      Back to top
      <span className="grid size-9 place-items-center rounded-full border border-ivory/25 transition-colors group-hover:border-ivory">
        <ArrowUp className="size-3.5" strokeWidth={1.4} />
      </span>
    </motion.button>
  )
}
