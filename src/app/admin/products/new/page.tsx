import { dbEnabled } from "@/lib/db"
import { NoDb } from "../page"
import { ProductForm } from "../product-form"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default function NewProduct() {
  if (!dbEnabled()) return <NoDb />
  return (
    <div>
      <h1 className="mb-8 font-display text-3xl font-light">Add a design</h1>
      <ProductForm />
    </div>
  )
}
