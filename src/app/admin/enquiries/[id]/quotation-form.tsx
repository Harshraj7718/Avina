"use client"

import { useActionState, useMemo, useState } from "react"

import type { AdminEnquiry, AdminItem } from "@/lib/admin-data"
import { saveQuotation } from "../../actions"

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`

export function QuotationForm({ enquiry, items }: { enquiry: AdminEnquiry; items: AdminItem[] }) {
  const [state, action, pending] = useActionState(saveQuotation, undefined)
  const [prices, setPrices] = useState<Record<number, string>>(Object.fromEntries(items.map((i) => [i.id, i.unit_price ?? ""])))

  const { total, pieces } = useMemo(() => {
    let total = 0
    let pieces = 0
    for (const i of items) {
      pieces += i.qty
      total += i.qty * (Number(prices[i.id]) || 0)
    }
    return { total, pieces }
  }, [items, prices])

  return (
    <form action={action} className="mt-6 bg-[#07101f]/80 backdrop-blur-md p-5">
      <input type="hidden" name="id" value={enquiry.id} />
      <h2 className="text-[10px] tracking-[0.22em] text-[#f7f3ec]/50 uppercase">Designs requested &amp; quotation</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">
            <tr><th className="py-2 font-normal">SKU</th><th className="py-2 font-normal">Design</th><th className="py-2 text-right font-normal">Qty</th><th className="py-2 text-right font-normal">Price / piece (₹)</th><th className="py-2 text-right font-normal">Amount</th></tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className="border-t border-[#c9ccd1]/20">
                <td className="py-2 font-mono text-xs">{i.product_code}</td>
                <td className="py-2">{i.name}</td>
                <td className="py-2 text-right">{i.qty}</td>
                <td className="py-2 text-right">
                  <input
                    name={`price_${i.id}`}
                    inputMode="decimal"
                    value={prices[i.id]}
                    onChange={(e) => setPrices((p) => ({ ...p, [i.id]: e.target.value }))}
                    aria-label={`Price per piece for ${i.product_code}`}
                    className="h-9 w-28 border border-[#c9ccd1]/30 px-2 text-right outline-none focus:border-[#c9ccd1]/70 print:border-0"
                  />
                </td>
                <td className="py-2 text-right">{Number(prices[i.id]) ? inr(i.qty * Number(prices[i.id])) : "—"}</td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={5} className="py-3 text-[#f7f3ec]/60">This enquiry has no designs (general enquiry).</td></tr>}
          </tbody>
          <tfoot>
            <tr className="border-t border-[#c9ccd1]/25 font-medium"><td colSpan={2} className="py-3">Total</td><td className="py-3 text-right">{pieces}</td><td /><td className="py-3 text-right">{total ? inr(total) : "—"}</td></tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_220px] print:hidden">
        <label className="flex flex-col gap-1.5 text-[11px] tracking-[0.18em] text-[#f7f3ec]/60 uppercase">Note for the buyer (lead time, terms…)
          <textarea name="quote_note" defaultValue={enquiry.quote_note} rows={3} maxLength={2000} className="border border-[#c9ccd1]/30 p-3 text-[15px] tracking-normal text-[#f7f3ec] normal-case outline-none focus:border-[#c9ccd1]/70" />
        </label>
        <label className="flex flex-col gap-1.5 text-[11px] tracking-[0.18em] text-[#f7f3ec]/60 uppercase">Status
          <select name="status" defaultValue={enquiry.status} className="h-11 border border-[#c9ccd1]/30 bg-[#07101f]/80 backdrop-blur-md px-3 text-[15px] tracking-normal normal-case">
            <option value="new">New</option><option value="quoted">Quotation sent</option><option value="won">Won</option><option value="lost">Lost</option>
          </select>
        </label>
      </div>
      {enquiry.quote_note && <p className="mt-4 hidden text-sm whitespace-pre-line print:block">Note: {enquiry.quote_note}</p>}
      {state?.error && <p role="alert" className="mt-4 text-sm text-red-400">{state.error}</p>}
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <button type="submit" disabled={pending} className="h-12 bg-[#f7f3ec] px-8 text-[11px] tracking-[0.22em] text-[#0f1d38] uppercase disabled:opacity-60">{pending ? "Saving…" : "Save quotation"}</button>
        <button type="button" onClick={() => window.print()} className="h-12 border border-[#c9ccd1]/30 px-6 text-[11px] tracking-[0.2em] uppercase">Print / save as PDF</button>
        {enquiry.email && <a href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Quotation ${enquiry.reference} — AVINA DIRECT`)}`} className="inline-flex h-12 items-center border border-[#c9ccd1]/30 px-6 text-[11px] tracking-[0.2em] uppercase">Email buyer</a>}
      </div>
    </form>
  )
}
