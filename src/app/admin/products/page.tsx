import { isAdmin } from "@/lib/admin-auth"
import Image from "next/image"
import Link from "next/link"

import { listProducts } from "@/lib/admin-data"
import { themeDefs } from "@/data/home"
import { dbEnabled } from "@/lib/db"
import { toggleProduct } from "../actions"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default async function ProductsAdmin() {
  if (!(await isAdmin())) return null // the layout shows the sign-in form
  if (!dbEnabled()) return <NoDb />
  const products = await listProducts()
  const themeName = (id: string | null) => themeDefs.find((t) => t.id === id)?.title ?? "—"

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] font-display text-4xl font-light">Products</h1>
          <p className="mt-1 text-sm text-[#f7f3ec]/60">{products.length} designs. Changes appear on the website within seconds.</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex h-11 items-center bg-[#f7f3ec] px-6 text-[11px] tracking-[0.2em] text-[#0f1d38] uppercase">+ Add design</Link>
      </div>

      <div className="mt-6 overflow-x-auto bg-[#07101f]/80 backdrop-blur-md">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">
            <tr>
              <th className="p-3 font-normal">Photo</th><th className="p-3 font-normal">SKU</th><th className="p-3 font-normal">Name</th>
              <th className="p-3 font-normal">Category</th><th className="p-3 font-normal">Collection</th>
              <th className="p-3 font-normal">Stock</th><th className="p-3 font-normal">On website</th><th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-[#c9ccd1]/20">
                <td className="p-3"><div className="relative size-14 overflow-hidden bg-[#c9ccd1]/5"><Image src={p.image} alt="" fill sizes="56px" className="object-cover" /></div></td>
                <td className="p-3 font-mono text-xs">{p.code}</td>
                <td className="p-3"><span className="font-medium">{p.name}</span><br /><span className="text-xs text-[#f7f3ec]/55">{p.kind}</span></td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">{themeName(p.theme)}</td>
                <td className="p-3"><Toggle id={p.id} field="in_stock" on={p.in_stock} onText="In stock" offText="Out of stock" /></td>
                <td className="p-3"><Toggle id={p.id} field="visible" on={p.visible} onText="Visible" offText="Hidden" /></td>
                <td className="p-3 text-right"><Link href={`/admin/products/${p.id}`} className="underline underline-offset-4">Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Toggle({ id, field, on, onText, offText }: { id: number; field: string; on: boolean; onText: string; offText: string }) {
  return (
    <form action={toggleProduct}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="field" value={field} />
      <button title="Click to change" className={`px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase ${on ? "bg-emerald-500/15 text-emerald-300" : "bg-[#c9ccd1]/10 text-[#f7f3ec]/60"}`}>
        {on ? onText : offText}
      </button>
    </form>
  )
}

export function NoDb() {
  return <p className="max-w-lg bg-[#07101f]/80 backdrop-blur-md p-6 text-sm text-[#f7f3ec]/70">No database is connected. Add <code>DATABASE_URL</code> (a PostgreSQL connection string) to the server environment, then reload.</p>
}
