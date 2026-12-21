"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"

import type { Product } from "@/data/home"
import type { BuyerAccount } from "@/lib/buyer-types"
import { EnquiryDrawer } from "./enquiry-drawer"

/**
 * AVINA DIRECT takes no orders online. Retailers collect designs into an
 * "enquiry list" and send it to the trade desk, which replies with a quotation.
 * The list is kept in localStorage so it survives page reloads.
 */

export const DEFAULT_QTY = 6 // pieces per design suggested by default (typical wholesale minimum)
const STORAGE_KEY = "avina-enquiry-list"

export type EnquiryLine = Pick<Product, "id" | "name" | "code" | "collection" | "image" | "category"> & { qty: number }

type EnquiryContextValue = {
  items: EnquiryLine[]
  count: number
  has: (id: string) => boolean
  add: (product: Product, qty?: number) => void
  addMany: (products: Product[]) => void
  toggle: (product: Product) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
  /** undefined = still checking, null = not signed in */
  account: BuyerAccount | null | undefined
  refreshAccount: () => Promise<void>
  isOpen: boolean
  open: () => void
  close: () => void
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null)

const toLine = (p: Product, qty = DEFAULT_QTY): EnquiryLine => ({
  id: p.id,
  name: p.name,
  code: p.code,
  collection: p.collection,
  image: p.image,
  category: p.category,
  qty,
})

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<EnquiryLine[]>([])
  const [loaded, setLoaded] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [account, setAccount] = useState<BuyerAccount | null | undefined>(undefined)

  const refreshAccount = useCallback(async () => {
    try {
      const res = await fetch("/api/session", { cache: "no-store" })
      setAccount((await res.json()).account ?? null)
    } catch {
      setAccount(null)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- check the signed-in buyer once on mount
    void refreshAccount()
  }, [refreshAccount])

  // Restore after hydration (server always renders an empty list)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore persisted list once on mount
      if (Array.isArray(saved)) setItems(saved)
    } catch {}
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {}
  }, [items, loaded])

  const add = useCallback((p: Product, qty?: number) => {
    setItems((prev) => (prev.some((l) => l.id === p.id) ? prev : [...prev, toLine(p, qty)]))
  }, [])

  const addMany = useCallback((products: Product[]) => {
    setItems((prev) => [...prev, ...products.filter((p) => !prev.some((l) => l.id === p.id)).map((p) => toLine(p))])
  }, [])

  const toggle = useCallback((p: Product) => {
    setItems((prev) => (prev.some((l) => l.id === p.id) ? prev.filter((l) => l.id !== p.id) : [...prev, toLine(p)]))
  }, [])

  const remove = useCallback((id: string) => setItems((prev) => prev.filter((l) => l.id !== id)), [])

  const setQty = useCallback((id: string, qty: number) => {
    const safe = Math.max(1, Math.min(10000, Math.round(qty) || 1))
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, qty: safe } : l)))
  }, [])

  const clear = useCallback(() => setItems([]), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items,
      count: items.length,
      has: (id) => items.some((l) => l.id === id),
      add,
      addMany,
      toggle,
      remove,
      setQty,
      clear,
      account,
      refreshAccount,
      isOpen,
      open,
      close,
    }),
    [items, add, addMany, toggle, remove, setQty, clear, account, refreshAccount, isOpen, open, close],
  )

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryDrawer />
    </EnquiryContext.Provider>
  )
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider")
  return ctx
}
