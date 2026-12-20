/** Fire a custom analytics event from any client component (the tracker batches and sends it). */
export function track(type: "search", label: string) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent("avina:track", { detail: { type, label } }))
}
