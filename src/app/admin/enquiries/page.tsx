import { isAdmin } from "@/lib/admin-auth"
import Link from "next/link"

import { listEnquiries } from "@/lib/admin-data"
import { dbEnabled } from "@/lib/db"
import { NoDb } from "../products/page"

export const statusLabel = { new: "New", quoted: "Quotation sent", won: "Won", lost: "Lost" } as const
export const statusStyle: Record<string, string> = {
  new: "bg-[#f7f3ec] text-[#0f1d38]",
  quoted: "bg-amber-500/15 text-amber-300",
  won: "bg-emerald-500/15 text-emerald-300",
  lost: "bg-[#c9ccd1]/10 text-[#f7f3ec]/60",
}

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default async function EnquiriesAdmin({ searchParams }: PageProps<"/admin/enquiries">) {
  if (!(await isAdmin())) return null // the layout shows the sign-in form
  if (!dbEnabled()) return <NoDb />
  const sp = await searchParams
  const status = typeof sp.status === "string" && sp.status in statusLabel ? sp.status : undefined
  const rows = await listEnquiries(status)

  return (
    <div>
      <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] font-display text-4xl font-light">Trade enquiries</h1>
      <p className="mt-1 text-sm text-[#f7f3ec]/60">Open an enquiry to set prices and send the buyer a quotation.</p>
      <div className="mt-5 flex flex-wrap gap-2 text-[11px] tracking-[0.16em] uppercase">
        {[["", "All"], ...Object.entries(statusLabel)].map(([k, v]) => (
          <Link key={k} href={k ? `/admin/enquiries?status=${k}` : "/admin/enquiries"} className={`px-4 py-2 ${(status ?? "") === k ? "bg-[#f7f3ec] text-[#0f1d38]" : "bg-[#07101f]/80 backdrop-blur-md hover:bg-[#c9ccd1]/15"}`}>{v}</Link>
        ))}
      </div>
      <div className="mt-5 overflow-x-auto bg-[#07101f]/80 backdrop-blur-md">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">
            <tr><th className="p-3 font-normal">Reference</th><th className="p-3 font-normal">Buyer</th><th className="p-3 font-normal">Looking for</th><th className="p-3 text-right font-normal">Designs</th><th className="p-3 text-right font-normal">Pieces</th><th className="p-3 text-right font-normal">Quotation</th><th className="p-3 font-normal">Status</th><th className="p-3 font-normal">Received</th></tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id} className="border-t border-[#c9ccd1]/20 align-top hover:bg-[#c9ccd1]/10">
                <td className="p-3"><Link href={`/admin/enquiries/${e.id}`} className="font-mono text-xs underline underline-offset-4">{e.reference}</Link></td>
                <td className="p-3"><strong className="font-medium">{e.business_name}</strong><br /><span className="text-xs text-[#f7f3ec]/60">{e.name} · {e.city}</span></td>
                <td className="p-3 text-xs">{e.requirement}</td>
                <td className="p-3 text-right">{e.designs}</td>
                <td className="p-3 text-right">{e.pieces}</td>
                <td className="p-3 text-right">{e.total ? `₹${Number(e.total).toLocaleString("en-IN")}` : "—"}</td>
                <td className="p-3"><span className={`px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase ${statusStyle[e.status]}`}>{statusLabel[e.status]}</span></td>
                <td className="p-3 whitespace-nowrap text-xs text-[#f7f3ec]/60">{new Date(e.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={8} className="p-5 text-[#f7f3ec]/60">No enquiries yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
