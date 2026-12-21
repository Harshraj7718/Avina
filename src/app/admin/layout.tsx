import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { AvinaLogo } from "@/components/brand/avina-logo"
import { MatrixBackdrop } from "@/components/admin/matrix-backdrop"
import { isAdmin } from "@/lib/admin-auth"
import { adminLogout } from "./actions"
import { NeuroLogin } from "./neuro-login"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } }

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/buyers", label: "Buyers" },
]

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="admin-root relative min-h-svh bg-[#050b18] text-[#f7f3ec] [color-scheme:dark]">
      <Suspense fallback={<p className="p-8 text-sm text-[#c9ccd1]/70">Loading…</p>}>
        <Shell>{children}</Shell>
      </Suspense>
    </div>
  )
}

async function Shell({ children }: { children: React.ReactNode }) {
  if (!process.env.ADMIN_PASSWORD) {
    return (
      <>
        <MatrixBackdrop variant="hero" />
        <p className="relative z-10 mx-auto max-w-md p-8 text-sm text-[#f7f3ec]/70">Set ADMIN_PASSWORD in the server environment to enable the admin panel.</p>
      </>
    )
  }
  if (!(await isAdmin())) return <NeuroLogin />

  return (
    <>
      <MatrixBackdrop variant="ambient" />
      <header className="relative z-10 border-b border-[#c9ccd1]/20 bg-[#07101f]/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 md:px-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
            <Link href="/admin" aria-label="AVINA admin overview" className="flex items-center gap-3 py-1">
              <AvinaLogo decorative variant="compact" className="w-[112px] text-[#f7f3ec] md:w-[132px]" />
              <span className="border-l border-[#c9ccd1]/30 pl-3 text-[11px] tracking-[0.28em] text-[#c9ccd1] uppercase">Admin</span>
            </Link>
            <nav aria-label="Admin" className="flex flex-wrap gap-5 text-[12px] tracking-[0.16em] uppercase">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="py-2 text-[#f7f3ec]/70 hover:text-white">{n.label}</Link>
              ))}
              <a href="/" target="_blank" rel="noopener noreferrer" className="py-2 text-[#f7f3ec]/70 hover:text-white">View site ↗</a>
            </nav>
          </div>
          <form action={adminLogout}>
            <button className="text-[11px] tracking-[0.18em] text-[#f7f3ec]/60 uppercase underline underline-offset-4 hover:text-white">Sign out</button>
          </form>
        </div>
      </header>
      <main id="main" className="relative z-10 mx-auto max-w-[1300px] px-4 py-8 md:px-8 md:py-10">{children}</main>
    </>
  )
}
