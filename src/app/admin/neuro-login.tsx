"use client"

import { AvinaLogo } from "@/components/brand/avina-logo"
import { MatrixBackdrop } from "@/components/admin/matrix-backdrop"
import { NeuroField } from "@/components/admin/neuro-field"
import { adminLoginPassword } from "./actions"

/** The admin sign-in: brand title over the falling-silver backdrop, with the NeuroField password entry. */
export function NeuroLogin() {
  return (
    <main id="main" className="relative z-10 grid min-h-svh place-items-center px-5 py-10">
      <MatrixBackdrop variant="hero" />
      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <AvinaLogo decorative variant="compact" className="w-[clamp(120px,16vh,170px)] text-[#c9ccd1] drop-shadow-[0_2px_10px_rgba(201,204,209,0.35)]" />
        <h1 className="mt-2 mb-[clamp(28px,6vh,56px)] bg-gradient-to-b from-white via-[#d5d8dd] to-[#8b919b] bg-clip-text font-fleur text-[clamp(3.4rem,min(13vw,15vh),8.2rem)] leading-[1.05] text-transparent [filter:drop-shadow(0_2px_18px_rgba(201,204,209,0.35))]">
          Avina Admin
        </h1>
        <NeuroField
          successText="ACCESS GRANTED"
          onSubmit={async (password) => {
            const res = await adminLoginPassword(password)
            if (!res.ok) throw new Error(res.error)
          }}
        />
      </div>
    </main>
  )
}
