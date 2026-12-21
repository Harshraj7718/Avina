import { isAdmin } from "@/lib/admin-auth"
import { listBuyers } from "@/lib/admin-data"
import { dbEnabled } from "@/lib/db"
import { NoDb } from "../products/page"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default async function BuyersAdmin() {
  if (!(await isAdmin())) return null // the layout shows the sign-in form
  if (!dbEnabled()) return <NoDb />
  const buyers = await listBuyers()
  return (
    <div>
      <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] font-display text-4xl font-light">Buyer accounts</h1>
      <p className="mt-1 text-sm text-[#f7f3ec]/60">{buyers.length} registered retailers. Every registered buyer can send enquiries.</p>
      <div className="mt-6 overflow-x-auto bg-[#07101f]/80 backdrop-blur-md">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">
            <tr><th className="p-3 font-normal">Business</th><th className="p-3 font-normal">Contact</th><th className="p-3 font-normal">GSTIN</th><th className="p-3 font-normal">City</th><th className="p-3 font-normal">Type</th><th className="p-3 text-right font-normal">Enquiries</th><th className="p-3 text-right font-normal">Pieces asked</th><th className="p-3 font-normal">Joined</th></tr>
          </thead>
          <tbody>
            {buyers.map((b) => (
              <tr key={b.id} className="border-t border-[#c9ccd1]/20 align-top">
                <td className="p-3"><strong className="font-medium">{b.business_name}</strong><br /><span className="text-xs text-[#f7f3ec]/60">{b.name}</span></td>
                <td className="p-3">{b.phone}<br /><a href={`mailto:${b.email}`} className="text-xs underline underline-offset-4">{b.email}</a></td>
                <td className="p-3 font-mono text-xs">{b.gstin}</td>
                <td className="p-3">{b.city}</td>
                <td className="p-3 text-xs">{b.business_type}</td>
                <td className="p-3 text-right">{b.enquiries}</td>
                <td className="p-3 text-right">{b.pieces}</td>
                <td className="p-3 whitespace-nowrap text-xs text-[#f7f3ec]/60">{new Date(b.created_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}</td>
              </tr>
            ))}
            {buyers.length === 0 && <tr><td colSpan={8} className="p-5 text-[#f7f3ec]/60">No buyers yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
