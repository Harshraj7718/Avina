import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { isAdmin } from "@/lib/admin-auth"
import { adminLogout } from "./actions"
import { LoginForm } from "./login-form"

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
    <div className="min-h-svh bg-[#f3f1ec] text-navy">
      <Suspense fallback={<p className="p-8 text-sm text-navy/60">Loading…</p>}>
        <Shell>{children}</Shell>
      </Suspense>
    </div>
  )
}

async function Shell({ children }: { children: React.ReactNode }) {
  if (!process.env.ADMIN_PASSWORD) {
    return <p className="mx-auto max-w-md p-8 text-sm text-navy/70">Set ADMIN_PASSWORD in the server environment to enable the admin panel.</p>
  }
  if (!(await isAdmin())) {
    return (
      <main className="mx-auto max-w-sm px-6 pt-28">
        <p className="text-[10px] tracking-[0.34em] text-navy/55 uppercase">AVINA DIRECT</p>
        <h1 className="mt-3 font-display text-4xl font-light">Admin panel</h1>
        <p className="mt-2 text-sm text-navy/65">Private. Enter the password to manage products, enquiries and analytics.</p>
        <LoginForm />
      </main>
    )
  }
  return (
    <>
      <header className="border-b border-navy/10 bg-white print:hidden">
        <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 md:px-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
            <span className="font-display text-xl">AVINA DIRECT <span className="text-sm text-navy/50">admin</span></span>
            <nav aria-label="Admin" className="flex flex-wrap gap-5 text-[12px] tracking-[0.16em] uppercase">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="py-2 text-navy/70 hover:text-navy">{n.label}</Link>
              ))}
              <a href="/" target="_blank" rel="noopener noreferrer" className="py-2 text-navy/70 hover:text-navy">View site ↗</a>
            </nav>
          </div>
          <form action={adminLogout}>
            <button className="text-[11px] tracking-[0.18em] text-navy/60 uppercase underline underline-offset-4">Sign out</button>
          </form>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-[1300px] px-4 py-8 md:px-8 md:py-10">{children}</main>
    </>
  )
}
