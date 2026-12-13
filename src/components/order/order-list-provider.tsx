"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

/**
 * Lightweight client-side "order list" (B2B cart) used by the header badge and
 * product cards. Replace with the real ordering engine / API later.
 */
type OrderListContextValue = {
  items: Record<string, number>
  count: number
  add: (id: string) => void
  has: (id: string) => boolean
}

const OrderListContext = createContext<OrderListContextValue | null>(null)

export function OrderListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({})

  const add = useCallback((id: string) => {
    setItems((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }, [])

  const value = useMemo<OrderListContextValue>(
    () => ({
      items,
      count: Object.keys(items).length,
      add,
      has: (id) => id in items,
    }),
    [items, add]
  )

  return <OrderListContext.Provider value={value}>{children}</OrderListContext.Provider>
}

export function useOrderList() {
  const ctx = useContext(OrderListContext)
  if (!ctx) throw new Error("useOrderList must be used within OrderListProvider")
  return ctx
}
