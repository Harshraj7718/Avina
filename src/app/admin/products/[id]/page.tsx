import { isAdmin } from "@/lib/admin-auth"
import { notFound } from "next/navigation"

import { getProduct } from "@/lib/admin-data"
import { ProductForm } from "../product-form"

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default async function EditProduct({ params }: PageProps<"/admin/products/[id]">) {
  if (!(await isAdmin())) return null // the layout shows the sign-in form
  const { id } = await params
  const product = Number.isInteger(Number(id)) ? await getProduct(Number(id)) : null
  if (!product) notFound()
  return (
    <div>
      <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] mb-8 font-display text-4xl font-light">Edit {product.code}</h1>
      <ProductForm product={product} />
    </div>
  )
}
