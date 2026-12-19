/** Fired when something is added, so a header hidden by scrolling slides back into view. */
export const CART_ADD_EVENT = "avina:cart-add"

/**
 * A copy of the product photo arcs from where it is into the header cart, which
 * then gives a small bump. Purely decorative: skipped for reduced motion.
 */
export function flyToCart(source: Element | null | undefined, delay = 0) {
  window.dispatchEvent(new Event(CART_ADD_EVENT))
  if (!source || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const img = source instanceof HTMLImageElement ? source : source.querySelector("img")
  const target = document.querySelector<HTMLElement>("[data-cart-target]")
  if (!img || !target) return

  const from = img.parentElement!.getBoundingClientRect()
  if (from.bottom < 0 || from.top > window.innerHeight || from.right < 0 || from.left > window.innerWidth) return

  // Where the cart will be once the header is fully shown (it may be mid-slide or hidden)
  const to = target.getBoundingClientRect()
  const headerTop = target.closest("header")?.getBoundingClientRect().top ?? 0
  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top - headerTop + to.height / 2 - (from.top + from.height / 2)

  // Arc upwards only as far as there is room, so the photo stays on screen
  const centreY = from.top + from.height / 2
  const midY = Math.max(dy * 0.4 - 40, Math.min(0, from.height * 0.25 + 12 - centreY))

  const flyer = document.createElement("div")
  flyer.setAttribute("aria-hidden", "true")
  flyer.dataset.flyer = ""
  Object.assign(flyer.style, {
    position: "fixed",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    zIndex: "200",
    pointerEvents: "none",
    backgroundImage: `url("${img.currentSrc || img.src}")`,
    filter: "grayscale(1)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "0 24px 60px -20px rgba(10,20,40,0.55)",
  } satisfies Partial<CSSStyleDeclaration>)
  document.body.appendChild(flyer)

  const flight = flyer.animate(
    [
      { transform: "translate(0, 0) scale(1)", borderRadius: "0%", opacity: 1 },
      { transform: `translate(${dx * 0.35}px, ${midY}px) scale(0.45)`, borderRadius: "22%", opacity: 1, offset: 0.4 },
      { transform: `translate(${dx}px, ${dy}px) scale(${26 / from.width})`, borderRadius: "50%", opacity: 0.6 },
    ],
    { duration: 850, delay, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "forwards" },
  )
  flight.onfinish = () => {
    flyer.remove()
    target.animate([{ transform: "scale(1)" }, { transform: "scale(1.28)" }, { transform: "scale(1)" }], {
      duration: 380,
      easing: "ease-out",
    })
  }
}
