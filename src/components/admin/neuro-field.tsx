"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

/**
 * NeuroField, the sign-in field. Rebuilt from the Framer "NeuroField" component and dressed in the
 * AVINA admin palette (navy, silver, ivory): a boxed input with crosshair corner marks, a pair of
 * scanning side bars and a docked button. Base -> sending -> success, where the field is replaced by
 * a scrambling "access granted" line and the page then refreshes into the dashboard.
 */
const SCRAMBLE = "abcdefghijklmnopqrstuvwxyz-.,+*!?@&%/="

function useScramble(text: string, run: boolean) {
  const [out, setOut] = React.useState(() => text.replace(/\S/g, "·"))
  // Only ever read after a click, so it is safe to look at the media query during render.
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (!run || reduced) return
    let i = 0
    const id = setInterval(() => {
      i += 5 / 6
      setOut(text.split("").map((ch, k) => (k < i || ch === " " ? ch : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)])).join(""))
      if (i >= text.length) clearInterval(id)
    }, 50)
    return () => clearInterval(id)
  }, [text, run, reduced])
  return reduced ? text : out
}

/** A 30 x 8 px gauge: a short bar scans up and down; it stretches on hover and slides out on success. */
function SideBar({ state }: { state: "idle" | "sending" | "success" | "error" }) {
  return (
    <span aria-hidden className="relative h-[30px] w-2 shrink-0 self-center overflow-hidden">
      <span
        className="absolute inset-x-0 bg-[#c9ccd1] data-[s=idle]:animate-[neuro-scan_2.8s_ease-in-out_infinite] data-[s=sending]:animate-[neuro-scan_0.7s_linear_infinite] group-hover/nf:data-[s=idle]:animate-none group-hover/nf:data-[s=idle]:inset-y-[1px] data-[s=error]:inset-y-[1px] data-[s=error]:bg-red-400/80 data-[s=success]:inset-y-[1px] data-[s=success]:bg-white"
        style={{ top: 0, height: 11 }}
        data-s={state}
      />
    </span>
  )
}

/** One corner: an L bracket inside the box and a small plus mark outside it. The bracket steps out on hover. */
function Corner({ x, y }: { x: "l" | "r"; y: "t" | "b" }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute z-10 size-6"
      style={{
        [y === "t" ? "top" : "bottom"]: -12,
        [x === "l" ? "left" : "right"]: -12,
        transform: `scale(${x === "r" ? -1 : 1}, ${y === "b" ? -1 : 1})`,
      }}
    >
      <svg viewBox="0 0 12 12" className="absolute right-0 bottom-0 size-3 text-[#c9ccd1] transition-all duration-500 ease-out group-hover/nf:right-1.5 group-hover/nf:bottom-1.5">
        <path d="M 0.5 10.5 L 0.5 0.5 L 10.5 0.5" fill="none" stroke="currentColor" strokeLinejoin="bevel" />
      </svg>
      <svg viewBox="0 0 10 10" className="absolute -top-[5px] -left-[5px] size-[10px] text-[#c9ccd1]/55">
        <path d="M 1.25 5 L 8.75 5 M 5 8.75 L 5 1.25" fill="none" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </span>
  )
}

export function NeuroField({
  onSubmit,
  placeholder = "ENTER PASSWORD",
  buttonLabel = "ENTER",
  successText = "ACCESS GRANTED",
  fieldLabel = "Admin password",
}: {
  /** Throw an Error to show its message under the field. Resolve to sign in. */
  onSubmit: (value: string) => Promise<void>
  placeholder?: string
  buttonLabel?: string
  successText?: string
  fieldLabel?: string
}) {
  const router = useRouter()
  const [state, setState] = React.useState<"idle" | "sending" | "success" | "error">("idle")
  const [message, setMessage] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const scrambled = useScramble(successText, state === "success")

  React.useEffect(() => {
    if (state !== "success") return
    const t = setTimeout(() => router.refresh(), 1600)
    return () => clearTimeout(t)
  }, [state, router])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const value = inputRef.current?.value ?? ""
    if (!value) {
      setState("error")
      setMessage("Enter the password")
      inputRef.current?.focus()
      return
    }
    setState("sending")
    setMessage("")
    try {
      await onSubmit(value)
      setState("success")
    } catch (err) {
      setState("error")
      setMessage(err instanceof Error && err.message ? err.message : "Something went wrong")
      inputRef.current?.select()
    }
  }

  const mono = "font-[family-name:var(--ff-spacemono),ui-monospace,monospace]"

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-[400px]">
      <p className={`mb-3 text-center text-[11px] tracking-[0.3em] text-[#c9ccd1]/70 uppercase ${mono}`}>Restricted · trade desk</p>
      <div
        className={`group/nf relative flex items-stretch gap-1 border bg-[#050b18]/85 p-[5px] backdrop-blur-sm transition-colors duration-300 hover:border-[#c9ccd1]/70 focus-within:border-[#e3e6ea] ${
          state === "error" ? "border-red-400/70" : "border-[#c9ccd1]/35"
        }`}
        data-state={state}
      >
        <SideBar state={state} />
        <div className="flex min-h-[50px] min-w-0 flex-1 items-center justify-center gap-2.5">
          {state === "success" ? (
            <p role="status" className={`text-sm tracking-[0.18em] text-[#f7f3ec] uppercase ${mono}`}>{scrambled}</p>
          ) : (
            <>
              <label htmlFor="neuro-password" className="sr-only">{fieldLabel}</label>
              <input
                ref={inputRef}
                id="neuro-password"
                name="password"
                type="password"
                autoComplete="current-password"
                autoFocus
                disabled={state === "sending"}
                placeholder={placeholder}
                aria-invalid={state === "error" || undefined}
                aria-describedby="neuro-note"
                onInput={() => state === "error" && (setState("idle"), setMessage(""))}
                className={`h-[50px] min-w-0 flex-1 bg-transparent px-3 text-sm tracking-[0.14em] text-[#f7f3ec] uppercase caret-[#e3e6ea] outline-none placeholder:text-[#f7f3ec]/30 ${mono}`}
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className={`h-[50px] w-[100px] shrink-0 bg-[#f7f3ec] text-sm tracking-[0.12em] text-[#0a1428] transition-colors hover:bg-white disabled:opacity-60 ${mono}`}
              >
                {state === "sending" ? "···" : buttonLabel}
              </button>
            </>
          )}
        </div>
        <SideBar state={state} />
        <Corner x="l" y="t" />
        <Corner x="r" y="t" />
        <Corner x="l" y="b" />
        <Corner x="r" y="b" />
      </div>
      <p id="neuro-note" role="alert" aria-live="polite" className={`mt-4 min-h-5 text-center text-[11px] tracking-[0.2em] text-red-300 uppercase ${mono}`}>
        {message}
      </p>
    </form>
  )
}
