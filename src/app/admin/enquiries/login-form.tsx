"use client"

import { useActionState } from "react"

import { adminLogin } from "./actions"

export function LoginForm() {
  const [state, action, pending] = useActionState(adminLogin, undefined)
  return (
    <form action={action} className="mt-8 flex flex-col gap-4">
      <label className="flex flex-col gap-2 text-[11px] tracking-[0.2em] text-navy/60 uppercase">
        Password
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="h-12 border border-navy/25 bg-white px-4 text-base tracking-normal text-navy normal-case outline-none focus:border-navy"
        />
      </label>
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button type="submit" disabled={pending} className="h-12 bg-navy text-[11px] tracking-[0.24em] text-ivory uppercase disabled:opacity-60">
        {pending ? "Checking…" : "Open"}
      </button>
    </form>
  )
}
