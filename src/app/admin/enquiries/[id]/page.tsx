import { isAdmin } from "@/lib/admin-auth"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getEnquiry } from "@/lib/admin-data"
import { QuotationForm } from "./quotation-form"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default async function EnquiryDetail({ params, searchParams }: PageProps<"/admin/enquiries/[id]">) {
  if (!(await isAdmin())) return null // the layout shows the sign-in form
  const { id } = await params
  const sp = await searchParams
  const data = Number.isInteger(Number(id)) ? await getEnquiry(Number(id)) : null
  if (!data) notFound()
  const { enquiry: e, items } = data

  return (
    <div>
      <Link href="/admin/enquiries" className="text-[11px] tracking-[0.18em] text-[#f7f3ec]/60 uppercase underline underline-offset-4 print:hidden">← All enquiries</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] font-display text-4xl font-light">Enquiry <span className="font-mono text-2xl">{e.reference}</span></h1>
        <time className="text-sm text-[#f7f3ec]/60" dateTime={e.created_at}>{new Date(e.created_at).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })}</time>
      </div>
      {sp.saved && <p role="status" className="mt-4 bg-[#e3f1ea] px-4 py-3 text-sm text-[#17694a] print:hidden">Saved.</p>}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="bg-[#07101f]/80 backdrop-blur-md p-5">
          <h2 className="text-[10px] tracking-[0.22em] text-[#f7f3ec]/50 uppercase">Buyer</h2>
          <p className="mt-2 text-lg">{e.business_name}</p>
          <p className="text-sm text-[#f7f3ec]/70">{e.name} · {e.business_type}</p>
          <p className="mt-2 text-sm">{e.phone}{e.email && <> · <a href={`mailto:${e.email}`} className="underline underline-offset-4">{e.email}</a></>}</p>
          <p className="text-sm text-[#f7f3ec]/70">{e.city}{e.gstin && ` · GSTIN ${e.gstin}`}</p>
        </section>
        <section className="bg-[#07101f]/80 backdrop-blur-md p-5">
          <h2 className="text-[10px] tracking-[0.22em] text-[#f7f3ec]/50 uppercase">Request</h2>
          <p className="mt-2 text-sm">{e.requirement}</p>
          <p className="mt-2 text-sm whitespace-pre-line text-[#f7f3ec]/70">{e.message || "No message."}</p>
        </section>
      </div>

      <QuotationForm enquiry={e} items={items} />
    </div>
  )
}
