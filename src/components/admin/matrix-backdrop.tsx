"use client"

import { useEffect, useRef } from "react"

/**
 * "key_math" ASCII-art look (21st.dev/community/ascii), matrix mode, drawn with Canvas2D,
 * dressed for a silver brand: jewellery and key glyphs fall in silver over the site's navy.
 * Pipeline: photo -> brightness / contrast / tint / spin blur -> sample luminance per cell -> tone curve ->
 * falling glyph streams whose field follows the photo -> scan lines, vignette, bloom.
 * Parameters are the recipe's; the photo is one of the site's own factory frames.
 */
const PHOTO = "/process/factory-02.jpg"
const P = {
  cellSize: 21,
  coverage: 0.91,
  brightness: 1.17,
  contrast: 1.77,
  tint: "rgba(20,20,20,0.17)",
  bgBlur: 2,
  bgOpacity: 0.73,
  spinAngle: 1.5, // blurType "spin", blurAmount 3
  vignette: 0.38,
  scanLines: 0.4,
  bloom: 0.25,
  speed: 0.69,
  flicker: 0.12,
  toneCurve: [
    { x: 0, y: 0 },
    { x: 0.1684, y: 0.2752 },
    { x: 0.3162, y: 0.1327 },
    { x: 0.5223, y: 0.7955 },
    { x: 0.6907, y: 0.4548 },
    { x: 1, y: 0.8884 },
  ],
}
// Rings, gems, stars, hearts, pearls and keys (⚷) in silver. Repeated glyphs are the more common ones.
const GLYPHS = "◇◆✦✧❖○◌♡♥∞◈✶✧◇◌○⚷⚷◆✦❂◇"

/** Cheap deterministic 0..1 hash so glyphs and column speeds are stable between frames. */
const hash = (a: number, b: number, c = 0) => {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0
  h = (h ^ (h >>> 13)) * 1274126177
  return (((h ^ (h >>> 16)) >>> 0) % 100000) / 100000
}

const curveLut = (() => {
  const pts = [...P.toneCurve].sort((a, b) => a.x - b.x)
  return Array.from({ length: 256 }, (_, i) => {
    const x = i / 255
    let k = 0
    while (k < pts.length - 2 && x > pts[k + 1].x) k++
    const a = pts[k]
    const b = pts[k + 1]
    const t = b.x === a.x ? 0 : (x - a.x) / (b.x - a.x)
    return Math.min(1, Math.max(0, a.y + (b.y - a.y) * Math.min(1, Math.max(0, t))))
  })
})()

type Variant = "hero" | "ambient"

export function MatrixBackdrop({ variant = "ambient" }: { variant?: Variant }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const ambient = variant === "ambient"
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let raf = 0
    let alive = true
    let w = 0
    let h = 0
    let cols = 0
    let rows = 0
    let lum = new Float32Array(0)
    let photo: HTMLCanvasElement | null = null
    let scan: CanvasPattern | null = null
    let vignette: CanvasGradient | null = null

    const img = new Image()
    img.src = PHOTO

    /** Everything that does not change per frame: photo fit + colour adjustments + spin blur + luminance grid. */
    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = Math.ceil(window.innerWidth)
      h = Math.ceil(window.innerHeight)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(w / P.cellSize)
      rows = Math.ceil(h / P.cellSize)

      // 1 · photo, covering the viewport
      const base = document.createElement("canvas")
      base.width = w
      base.height = h
      const b = base.getContext("2d")!
      if (img.complete && img.naturalWidth) {
        const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
        const iw = img.naturalWidth * s
        const ih = img.naturalHeight * s
        b.filter = `blur(${P.bgBlur}px) brightness(${P.brightness}) contrast(${P.contrast})`
        b.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
        b.filter = "none"
        // 4 · tint (multiply)
        b.globalCompositeOperation = "multiply"
        b.fillStyle = P.tint
        b.fillRect(0, 0, w, h)
        b.globalCompositeOperation = "source-over"
        // spin blur: average a few slightly rotated copies
        const copy = document.createElement("canvas")
        copy.width = w
        copy.height = h
        copy.getContext("2d")!.drawImage(base, 0, 0)
        b.clearRect(0, 0, w, h)
        ;[-1, 0, 1].forEach((k, i) => {
          b.save()
          b.globalAlpha = 1 / (i + 1)
          b.translate(w / 2, h / 2)
          b.rotate((k * P.spinAngle * Math.PI) / 180)
          b.drawImage(copy, -w / 2, -h / 2)
          b.restore()
        })
      }

      // 2 · average luminance per cell, through the tone curve
      const data = b.getImageData(0, 0, w, h).data
      lum = new Float32Array(cols * rows)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let sum = 0
          let n = 0
          for (let y = r * P.cellSize; y < Math.min(h, (r + 1) * P.cellSize); y += 4) {
            for (let x = c * P.cellSize; x < Math.min(w, (c + 1) * P.cellSize); x += 4) {
              const i = (y * w + x) * 4
              sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]
              n++
            }
          }
          lum[r * cols + c] = curveLut[Math.min(255, Math.round(n ? sum / n : 0))]
        }
      }

      // photo shown behind the effect, tinted to the palette
      photo = document.createElement("canvas")
      photo.width = w
      photo.height = h
      const p = photo.getContext("2d")!
      p.drawImage(base, 0, 0)
      p.globalCompositeOperation = "multiply"
      p.fillStyle = "#9fb2d4"
      p.fillRect(0, 0, w, h)

      // 5 · post effects that are static
      const sc = document.createElement("canvas")
      sc.width = 4
      sc.height = 4
      const s = sc.getContext("2d")!
      s.fillStyle = `rgba(2,6,16,${P.scanLines * 0.55})`
      s.fillRect(0, 0, 4, 1.4)
      scan = ctx.createPattern(sc, "repeat")
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.hypot(w, h) * 0.6)
      g.addColorStop(0, "rgba(0,0,0,0)")
      g.addColorStop(1, `rgba(2,5,14,${ambient ? 0.95 : 0.55 + P.vignette * 0.5})`)
      vignette = g
    }

    /** 3 · one frame of matrix mode */
    const frame = (t: number) => {
      ctx.fillStyle = "#050b18"
      ctx.fillRect(0, 0, w, h)
      if (photo) {
        ctx.globalAlpha = P.bgOpacity * (ambient ? 0.06 : 0.2)
        ctx.drawImage(photo, 0, 0)
        ctx.globalAlpha = 1
      }

      const cs = P.cellSize
      const fall = t * (0.6 + P.speed * 3.2) // rows per second, scaled per column below
      const tick = Math.floor(t * 9)
      const flick = Math.floor(t * 14)
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      for (let c = 0; c < cols; c++) {
        const colSpeed = 0.45 + hash(c, 1) * 1.15
        const len = 7 + Math.floor(hash(c, 2) * 16)
        const cycle = rows + len + 6
        const head = (fall * colSpeed + hash(c, 3) * cycle) % cycle
        for (let r = 0; r < rows; r++) {
          if (hash(c, r, 9) > P.coverage) continue
          const l = lum[r * cols + c]
          const behind = head - r
          const trail = behind >= 0 && behind < len ? 1 - behind / len : 0
          // the photo's subject shows through as a faint, always-on glyph field
          let a = l * 0.34 + trail * (0.3 + 0.7 * l + 0.25)
          if (a < 0.04) continue
          a *= 1 - P.flicker * hash(c, r, flick)
          a *= ambient ? 0.55 : 0.68 // darker overall
          const isHead = behind >= 0 && behind < 1.2
          const gi = Math.floor(hash(c, r, isHead || trail > 0 ? tick : 0) * GLYPHS.length)
          const size = cs * (0.62 + 0.38 * Math.min(1, l + trail * 0.5))
          ctx.font = `${size * 1.05}px "Segoe UI Symbol", "Apple Symbols", "DejaVu Sans", ui-sans-serif, sans-serif`
          if (isHead) {
            ctx.shadowColor = "rgba(210,218,232,0.95)"
            ctx.shadowBlur = 14 * (P.bloom * 4)
            ctx.fillStyle = `rgba(255,255,255,${Math.min(1, a + 0.35)})`
          } else {
            ctx.shadowBlur = 0
            ctx.fillStyle = `rgba(${Math.round(168 + 50 * trail)},${Math.round(176 + 44 * trail)},${Math.round(192 + 36 * l)},${Math.min(1, a)})`
          }
          ctx.fillText(GLYPHS[gi], c * cs + cs / 2, r * cs + cs / 2)
        }
      }
      ctx.shadowBlur = 0

      if (scan) {
        ctx.fillStyle = scan
        ctx.fillRect(0, 0, w, h)
      }
      if (vignette) {
        ctx.fillStyle = vignette
        ctx.fillRect(0, 0, w, h)
      }
    }

    let last = 0
    const loop = (now: number) => {
      if (!alive) return
      raf = requestAnimationFrame(loop)
      if (now - last < 33) return // ~30 fps is plenty for this look
      last = now
      frame(now / 1000)
    }

    const start = () => {
      build()
      cancelAnimationFrame(raf)
      if (reduced) frame(4)
      else raf = requestAnimationFrame(loop)
    }

    let resizeTimer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(start, 200)
    }
    img.onload = start
    start() // draws the rain straight away; the photo layer joins once it has loaded
    window.addEventListener("resize", onResize)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      window.removeEventListener("resize", onResize)
    }
  }, [variant])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 size-full" />
}
