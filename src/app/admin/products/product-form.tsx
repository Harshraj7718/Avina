"use client"

import Image from "next/image"
import Link from "next/link"
import { useActionState, useState } from "react"

import { specFields, themeDefs } from "@/data/home"
import { saveProduct, deleteProduct } from "../actions"
import type { AdminProduct } from "@/lib/admin-data"

const field = "h-11 w-full border border-[#c9ccd1]/30 bg-[#07101f]/80 backdrop-blur-md px-3 text-[15px] outline-none focus:border-[#c9ccd1]/70"
const label = "flex flex-col gap-1.5 text-[11px] tracking-[0.18em] text-[#f7f3ec]/60 uppercase"

export function ProductForm({ product }: { product?: AdminProduct }) {
  const [state, action, pending] = useActionState(saveProduct, undefined)
  const [preview, setPreview] = useState<string | null>(null)
  const shown = preview ?? product?.image

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <form action={action} className="grid gap-5 sm:grid-cols-2">
        {product && <input type="hidden" name="id" value={product.id} />}
        <input type="hidden" name="image" value={product?.image ?? ""} />
        <label className={label}>SKU / design code
          <input name="code" required defaultValue={product?.code} placeholder="HSER013" className={`${field} font-mono uppercase`} />
        </label>
        <label className={label}>Design name
          <input name="name" required defaultValue={product?.name} placeholder="Moonlit Drop" className={`${field} normal-case tracking-normal`} />
        </label>
        <label className={`${label} sm:col-span-2`}>Description line
          <input name="kind" defaultValue={product?.kind} placeholder="925 Sterling Silver CZ Stud Earrings" className={`${field} normal-case tracking-normal`} />
        </label>
        <label className={label}>Category
          <select name="category" defaultValue={product?.category ?? "Earrings"} className={field}>
            <option>Earrings</option><option>Rings</option>
          </select>
        </label>
        <label className={label}>Homepage collection
          <select name="theme" defaultValue={product?.theme ?? ""} className={field}>
            <option value="">None</option>
            {themeDefs.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>Collection label shown on the design
          <input name="collection" defaultValue={product?.collection ?? "CZ Collection"} className={`${field} normal-case tracking-normal`} />
        </label>
        <fieldset className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
          <legend className="mb-3 text-[11px] tracking-[0.18em] text-[#f7f3ec]/60 uppercase">Design details shown on the website</legend>
          {specFields.map((f) => (
            <label key={f.key} className={label}>{f.label}
              <input name={`spec_${f.key}`} defaultValue={product?.specs?.[f.key] ?? f.value} maxLength={80} className={`${field} normal-case tracking-normal`} />
            </label>
          ))}
          <p className="text-[11px] tracking-normal text-[#f7f3ec]/50 normal-case sm:col-span-2">Pre-filled with the shop-wide defaults. Change the weight to this design&apos;s real weight, for example.</p>
        </fieldset>
        <label className={`${label} sm:col-span-2`}>Photo {product ? "(leave empty to keep the current one)" : ""}
          <input
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0]
              setPreview(f ? URL.createObjectURL(f) : null)
            }}
            className="block w-full border border-dashed border-[#c9ccd1]/30 bg-[#07101f]/80 backdrop-blur-md p-3 text-sm normal-case tracking-normal file:mr-4 file:border-0 file:bg-[#f7f3ec] file:px-4 file:py-2 file:text-[11px] file:tracking-[0.16em] file:text-[#0f1d38] file:uppercase"
          />
          <span className="text-[11px] tracking-normal text-[#f7f3ec]/50 normal-case">Square photo on a white background works best. JPG, PNG or WebP, up to 5 MB.</span>
        </label>
        <div className="flex flex-wrap gap-8 text-sm sm:col-span-2">
          <label className="flex items-center gap-2"><input type="checkbox" name="in_stock" defaultChecked={product?.in_stock ?? true} className="size-4 accent-[#c9ccd1]" /> In stock</label>
          <label className="flex items-center gap-2"><input type="checkbox" name="visible" defaultChecked={product?.visible ?? true} className="size-4 accent-[#c9ccd1]" /> Show on website</label>
        </div>
        {state?.error && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{state.error}</p>}
        <div className="flex gap-3 sm:col-span-2">
          <button type="submit" disabled={pending} className="h-12 bg-[#f7f3ec] px-8 text-[11px] tracking-[0.22em] text-[#0f1d38] uppercase disabled:opacity-60">{pending ? "Saving…" : product ? "Save changes" : "Add design"}</button>
          <Link href="/admin/products" className="inline-flex h-12 items-center border border-[#c9ccd1]/30 px-6 text-[11px] tracking-[0.2em] uppercase">Cancel</Link>
        </div>
      </form>

      <aside>
        <p className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">Preview</p>
        <div className="relative mt-2 aspect-square overflow-hidden border border-[#c9ccd1]/20 bg-[#07101f]/80 backdrop-blur-md">
          {shown ? <Image src={shown} alt="" fill sizes="320px" unoptimized={shown.startsWith("blob:")} className="object-cover" /> : <p className="grid h-full place-items-center text-sm text-[#f7f3ec]/40">No photo yet</p>}
        </div>
        {product && (
          <form action={deleteProduct} onSubmit={(e) => { if (!confirm(`Delete ${product.code} permanently? This cannot be undone. (To just hide it, untick "Show on website".)`)) e.preventDefault() }} className="mt-8">
            <input type="hidden" name="id" value={product.id} />
            <button className="text-[11px] tracking-[0.18em] text-red-400 uppercase underline underline-offset-4">Delete this design</button>
          </form>
        )}
      </aside>
    </div>
  )
}
