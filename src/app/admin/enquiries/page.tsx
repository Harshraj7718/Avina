import type { Metadata } from "next"
import { cookies } from "next/headers"
import { Suspense } from "react"

import { ADMIN_COOKIE, verifyAdmin } from "@/lib/access"
import { adminConfigured, adminUrl } from "@/lib/shopify/admin"
import { loadDashboard } from "@/lib/shopify/enquiries"
import { adminLogout } from "./actions"
import { LoginForm } from "./login-form"

export const metadata: Metadata = { title: "Enquiries (private)", robots: { index: false, follow: false } }

export default function EnquiriesPage() {
  return (
    <main id="main" className="min-h-svh bg-ivory px-4 py-10 text-navy md:px-10">
      <Suspense fallback={<p className="text-sm text-navy/60">Loading…</p>}>
        <Gate />
      </Suspense>
    </main>
  )
}

async function Gate() {
  if (!process.env.ENQUIRIES_ADMIN_PASSWORD) {
    return <p className="mx-auto max-w-md text-sm text-navy/70">Set ENQUIRIES_ADMIN_PASSWORD in the server environment to enable this page.</p>
  }
  if (!(await verifyAdmin((await cookies()).get(ADMIN_COOKIE)?.value))) {
    return (
      <div className="mx-auto mt-16 max-w-sm">
        <h1 className="font-display text-3xl font-light">Trade desk</h1>
        <p className="mt-2 text-sm text-navy/65">Private page. Enter the password to view buyers and enquiries.</p>
        <LoginForm />
      </div>
    )
  }
  return <Dashboard />
}

const statusStyle: Record<string, string> = {
  New: "bg-navy text-ivory",
  Priced: "bg-sand text-navy",
  "Quotation sent": "bg-white text-navy ring-1 ring-navy/30",
  Converted: "bg-white text-navy/60 ring-1 ring-navy/15",
}

async function Dashboard() {
  if (!adminConfigured()) {
    return <p className="mx-auto max-w-md text-sm text-navy/70">Shopify Admin access is not configured yet (SHOPIFY_ADMIN_TOKEN, or SHOPIFY_CLIENT_ID and SHOPIFY_CLIENT_SECRET).</p>
  }

  let data
  try {
    data = await loadDashboard()
  } catch (err) {
    console.error("Dashboard load failed", err)
    return <p className="mx-auto max-w-md text-sm text-red-700">Could not read from Shopify. Check the Admin credentials and that the app has customer and draft-order read access.</p>
  }
  const { buyers, enquiries, designs, totalPieces } = data

  return (
    <div className="mx-auto max-w-[1300px]">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.34em] text-navy/55 uppercase">AVINA DIRECT · trade desk</p>
          <h1 className="mt-2 font-display text-4xl font-light">Buyers &amp; enquiries</h1>
        </div>
        <form action={adminLogout}>
          <button className="text-[11px] tracking-[0.2em] text-navy/60 uppercase underline underline-offset-4">Sign out</button>
        </form>
      </header>

      <dl className="mt-8 grid grid-cols-2 gap-px bg-navy/10 md:grid-cols-4">
        {[
          ["Buyers", buyers.length],
          ["Enquiries", enquiries.length],
          ["Designs requested", designs.length],
          ["Total pieces requested", totalPieces.toLocaleString("en-IN")],
        ].map(([label, value]) => (
          <div key={label} className="bg-white p-5">
            <dt className="text-[10px] tracking-[0.24em] text-navy/55 uppercase">{label}</dt>
            <dd className="mt-2 font-display text-4xl font-light">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-12" aria-labelledby="enq-h">
        <h2 id="enq-h" className="font-display text-2xl font-light">Enquiries &amp; quotations</h2>
        <p className="mt-1 text-sm text-navy/60">Open one in Shopify to add trade prices and send the quotation to the buyer.</p>
        <ul className="mt-5 flex flex-col gap-3">
          {enquiries.length === 0 && <li className="bg-white p-5 text-sm text-navy/60">No enquiries yet.</li>}
          {enquiries.map((e) => (
            <li key={e.id} className="bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-medium">{e.name}</span>
                  <span className={`px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase ${statusStyle[e.status]}`}>{e.status}</span>
                  {e.total && <span className="text-sm">Quoted {e.total}</span>}
                </div>
                <div className="flex items-center gap-4 text-sm text-navy/60">
                  <time dateTime={e.createdAt}>{new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</time>
                  <a href={adminUrl(`draft_orders/${e.numericId}`)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open in Shopify</a>
                </div>
              </div>
              <p className="mt-3 text-sm">
                {e.buyer ? <strong className="font-medium">{e.buyer.name}</strong> : "Buyer without email"}
                {e.buyer?.email && <span className="text-navy/60"> · {e.buyer.email}</span>}
              </p>
              <p className="mt-1 text-sm whitespace-pre-line text-navy/60">{e.buyer?.note || e.note}</p>
              <table className="mt-4 w-full text-left text-sm">
                <thead className="text-[10px] tracking-[0.2em] text-navy/50 uppercase">
                  <tr><th className="py-1.5 font-normal">Design</th><th className="py-1.5 text-right font-normal">Qty</th></tr>
                </thead>
                <tbody>
                  {e.items.map((i, n) => (
                    <tr key={n} className="border-t border-navy/10"><td className="py-1.5">{i.title}</td><td className="py-1.5 text-right">{i.quantity}</td></tr>
                  ))}
                </tbody>
              </table>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="des-h">
        <h2 id="des-h" className="font-display text-2xl font-light">Requested by all clients</h2>
        <div className="mt-5 overflow-x-auto bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[10px] tracking-[0.2em] text-navy/50 uppercase">
              <tr><th className="p-3 font-normal">Design</th><th className="p-3 text-right font-normal">Pieces</th><th className="p-3 text-right font-normal">Enquiries</th><th className="p-3 text-right font-normal">Buyers</th></tr>
            </thead>
            <tbody>
              {designs.map((d) => (
                <tr key={d.sku + d.title} className="border-t border-navy/10">
                  <td className="p-3">{d.title}</td><td className="p-3 text-right">{d.quantity}</td><td className="p-3 text-right">{d.enquiries}</td><td className="p-3 text-right">{d.buyers}</td>
                </tr>
              ))}
              {designs.length === 0 && <tr><td colSpan={4} className="p-3 text-navy/60">Nothing requested yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="buy-h">
        <h2 id="buy-h" className="font-display text-2xl font-light">Buyer accounts</h2>
        <div className="mt-5 overflow-x-auto bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-[10px] tracking-[0.2em] text-navy/50 uppercase">
              <tr><th className="p-3 font-normal">Name</th><th className="p-3 font-normal">Contact</th><th className="p-3 font-normal">Business details</th><th className="p-3 font-normal">Joined</th></tr>
            </thead>
            <tbody>
              {buyers.map((b) => (
                <tr key={b.id} className="border-t border-navy/10 align-top">
                  <td className="p-3">{b.name}</td>
                  <td className="p-3">{b.email}<br />{b.phone}</td>
                  <td className="p-3 whitespace-pre-line text-navy/70">{b.note}</td>
                  <td className="p-3 whitespace-nowrap">{new Date(b.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}</td>
                </tr>
              ))}
              {buyers.length === 0 && <tr><td colSpan={4} className="p-3 text-navy/60">No buyers yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
