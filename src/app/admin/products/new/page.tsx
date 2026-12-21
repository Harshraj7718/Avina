import { dbEnabled } from "@/lib/db"
import { NoDb } from "../page"
import { ProductForm } from "../product-form"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default function NewProduct() {
  if (!dbEnabled()) return <NoDb />
  return (
    <div>
      <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] mb-8 font-display text-4xl font-light">Add a design</h1>
      <ProductForm />
    </div>
  )
}
