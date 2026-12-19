import "server-only"

import type { EnquiryInput } from "@/lib/validation"
import { admin } from "./admin"

type UserErrors = { userErrors: { field: string[] | null; message: string }[] }

export type BuyerProfile = {
  name: string
  businessName: string
  gstin: string
  phone: string
  email: string
  city: string
  businessType: string
}

const e164 = (phone: string) => {
  const d = phone.replace(/\D/g, "").slice(-10)
  return d.length === 10 ? `+91${d}` : undefined
}

/** Create or update the buyer's Shopify customer (keyed by email). Returns its id. */
export async function upsertBuyer(p: BuyerProfile): Promise<string | null> {
  if (!p.email) return null
  const [first, ...rest] = p.name.trim().split(/\s+/)
  const note = [`Business: ${p.businessName}`, `GSTIN: ${p.gstin || "—"}`, `Type: ${p.businessType}`, `City: ${p.city}`].join("\n")
  const mutation = `mutation($input: CustomerSetInput!, $identifier: CustomerSetIdentifiers!) {
    customerSet(input: $input, identifier: $identifier) { customer { id } userErrors { field message } }
  }`
  const base = { email: p.email, firstName: first, lastName: rest.join(" ") || undefined, note, tags: ["avina-trade"] }

  for (const phone of [e164(p.phone), undefined]) {
    const data = await admin<{ customerSet: UserErrors & { customer: { id: string } | null } }>(mutation, {
      identifier: { email: p.email },
      input: phone ? { ...base, phone } : base,
    })
    if (data.customerSet.customer) return data.customerSet.customer.id
    if (!phone) throw new Error(data.customerSet.userErrors.map((e) => e.message).join("; "))
  }
  return null
}

/** Save an enquiry as a Shopify draft order (price-less quotation request) linked to the buyer. */
export async function recordEnquiry(d: EnquiryInput, reference: string) {
  const customerId = await upsertBuyer({
    name: d.name,
    businessName: d.businessName,
    gstin: d.gstin,
    phone: d.phone,
    email: d.email,
    city: d.city,
    businessType: d.businessType,
  })

  const note = [
    `Reference: ${reference}`,
    `Looking for: ${d.requirement}`,
    `Buyer: ${d.name} · ${d.businessName} · ${d.city}`,
    `Phone: ${d.phone}${d.email ? ` · ${d.email}` : ""}${d.gstin ? ` · GSTIN ${d.gstin}` : ""}`,
    d.message ? `Message: ${d.message}` : "",
  ]
    .filter(Boolean)
    .join("\n")

  const lineItems = d.items.length
    ? d.items.map((i) => ({
        title: `${i.code} — ${i.name}`,
        sku: i.code,
        quantity: i.qty,
        originalUnitPrice: "0.00",
        requiresShipping: true,
        taxable: true,
      }))
    : [{ title: `General enquiry — ${d.requirement}`, quantity: 1, originalUnitPrice: "0.00", requiresShipping: false, taxable: false }]

  const data = await admin<{ draftOrderCreate: UserErrors & { draftOrder: { id: string } | null } }>(
    `mutation($input: DraftOrderInput!) {
      draftOrderCreate(input: $input) { draftOrder { id } userErrors { field message } }
    }`,
    {
      input: {
        ...(customerId ? { purchasingEntity: { customerId } } : {}),
        tags: ["avina-enquiry", d.requirement],
        note,
        customAttributes: [
          { key: "Enquiry reference", value: reference },
          { key: "Business", value: d.businessName },
        ],
        lineItems,
      },
    },
  )
  if (!data.draftOrderCreate.draftOrder) {
    throw new Error(data.draftOrderCreate.userErrors.map((e) => e.message).join("; "))
  }
}

/* ───────── Dashboard data ───────── */

export type DashboardBuyer = { id: string; name: string; email: string | null; phone: string | null; note: string; createdAt: string }
export type DashboardEnquiry = {
  id: string
  numericId: string
  name: string
  createdAt: string
  status: "New" | "Priced" | "Quotation sent" | "Converted"
  total: string | null
  buyer: { name: string; email: string | null; note: string } | null
  note: string
  items: { title: string; sku: string | null; quantity: number }[]
}
export type DashboardDesign = { sku: string; title: string; quantity: number; enquiries: number; buyers: number }

export async function loadDashboard() {
  const data = await admin<{
    customers: { nodes: { id: string; displayName: string; email: string | null; phone: string | null; note: string | null; createdAt: string }[] }
    draftOrders: {
      nodes: {
        id: string
        name: string
        createdAt: string
        status: string
        note2: string | null
        totalPriceSet: { shopMoney: { amount: string; currencyCode: string } }
        customer: { id: string; displayName: string; email: string | null; note: string | null } | null
        lineItems: { nodes: { title: string; sku: string | null; quantity: number }[] }
      }[]
    }
  }>(`{
    customers(first: 100, sortKey: CREATED_AT, reverse: true, query: "tag:avina-trade") {
      nodes { id displayName email phone note createdAt }
    }
    draftOrders(first: 100, sortKey: UPDATED_AT, reverse: true, query: "tag:avina-enquiry") {
      nodes {
        id name createdAt status note2
        totalPriceSet { shopMoney { amount currencyCode } }
        customer { id displayName email note }
        lineItems(first: 100) { nodes { title sku quantity } }
      }
    }
  }`)

  const buyers: DashboardBuyer[] = data.customers.nodes.map((c) => ({
    id: c.id,
    name: c.displayName,
    email: c.email,
    phone: c.phone,
    note: c.note ?? "",
    createdAt: c.createdAt,
  }))

  const enquiries: DashboardEnquiry[] = data.draftOrders.nodes.map((o) => {
    const { amount, currencyCode } = o.totalPriceSet.shopMoney
    const priced = Number(amount) > 0
    return {
      id: o.id,
      numericId: o.id.split("/").pop() ?? "",
      name: o.name,
      createdAt: o.createdAt,
      status: o.status === "COMPLETED" ? "Converted" : o.status === "INVOICE_SENT" ? "Quotation sent" : priced ? "Priced" : "New",
      total: priced ? `${currencyCode} ${Number(amount).toLocaleString("en-IN")}` : null,
      buyer: o.customer ? { name: o.customer.displayName, email: o.customer.email, note: o.customer.note ?? "" } : null,
      note: o.note2 ?? "",
      items: o.lineItems.nodes,
    }
  })

  const byDesign = new Map<string, DashboardDesign & { buyerSet: Set<string> }>()
  for (const e of enquiries) {
    for (const i of e.items) {
      const key = i.sku || i.title
      const row = byDesign.get(key) ?? { sku: i.sku ?? "—", title: i.title, quantity: 0, enquiries: 0, buyers: 0, buyerSet: new Set<string>() }
      row.quantity += i.quantity
      row.enquiries += 1
      row.buyerSet.add(e.buyer?.name ?? e.note)
      byDesign.set(key, row)
    }
  }
  const designs: DashboardDesign[] = [...byDesign.values()]
    .map(({ buyerSet, ...r }) => ({ ...r, buyers: buyerSet.size }))
    .sort((a, b) => b.quantity - a.quantity)

  return { buyers, enquiries, designs, totalPieces: designs.reduce((n, d) => n + d.quantity, 0) }
}
