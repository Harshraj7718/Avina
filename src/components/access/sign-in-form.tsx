"use client"

import { useState, useTransition } from "react"
import { Loader2 } from "lucide-react"

import { requestPasswordReset, signInBuyer, updatePassword } from "@/app/access/actions"

const inputCls =
  "w-full border-0 border-b border-navy/25 bg-transparent px-0 pt-1 pb-2.5 text-[15px] text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-navy"
const btnCls = "inline-flex h-[54px] items-center justify-center gap-3 bg-navy px-8 text-[11px] tracking-[0.24em] text-ivory uppercase disabled:opacity-70"

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] tracking-[0.26em] text-navy/55 uppercase">{label}</span>
      {children}
    </label>
  )
}

/** Sign in, with a "forgot password" step that emails a reset link. */
export function SignInForm({ onSignedIn }: { onSignedIn: () => void }) {
  const [mode, setMode] = useState<"in" | "forgot">("in")
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, start] = useTransition()

  const submit = (fd: FormData) => {
    setMsg(null)
    const email = String(fd.get("email") ?? "")
    start(async () => {
      if (mode === "forgot") {
        const r = await requestPasswordReset({ email })
        setMsg({ ok: r.ok, text: r.ok ? (r.message ?? "Check your email.") : r.error })
        return
      }
      const r = await signInBuyer({ email, password: String(fd.get("password") ?? "") })
      if (r.ok) onSignedIn()
      else setMsg({ ok: false, text: r.error })
    })
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault() // not form action=: React would clear the fields after a failed attempt
        submit(new FormData(e.currentTarget))
      }}
      className="mt-9 flex flex-col gap-6"
    >
      <F label="Email">
        <input name="email" type="email" required autoComplete="email" className={inputCls} />
      </F>
      {mode === "in" && (
        <F label="Password">
          <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
        </F>
      )}
      {msg && (
        <p role={msg.ok ? "status" : "alert"} className={msg.ok ? "text-sm text-[#17694a]" : "text-sm text-red-700"}>
          {msg.text}
        </p>
      )}
      <button type="submit" disabled={pending} className={btnCls}>
        {pending && <Loader2 className="size-4 animate-spin" />}
        {mode === "in" ? "Sign in" : "Email me a reset link"}
      </button>
      <button type="button" onClick={() => { setMode(mode === "in" ? "forgot" : "in"); setMsg(null) }} className="self-start text-xs text-navy/60 underline underline-offset-4 hover:text-navy">
        {mode === "in" ? "Forgot your password?" : "Back to sign in"}
      </button>
    </form>
  )
}

/** Choose a new password after opening the reset link from the email. */
export function ResetPasswordForm({ onDone }: { onDone: () => void }) {
  const [msg, setMsg] = useState<string | null>(null)
  const [pending, start] = useTransition()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        setMsg(null)
        const password = String(fd.get("password") ?? "")
        if (password !== String(fd.get("confirm") ?? "")) return setMsg("Passwords do not match.")
        start(async () => {
          const r = await updatePassword({ password })
          if (r.ok) onDone()
          else setMsg(r.error)
        })
      }}
      className="mt-9 flex flex-col gap-6"
    >
      <F label="New password">
        <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className={inputCls} />
      </F>
      <F label="Confirm new password">
        <input name="confirm" type="password" required autoComplete="new-password" className={inputCls} />
      </F>
      {msg && <p role="alert" className="text-sm text-red-700">{msg}</p>}
      <button type="submit" disabled={pending} className={btnCls}>
        {pending && <Loader2 className="size-4 animate-spin" />}
        Save new password
      </button>
    </form>
  )
}
