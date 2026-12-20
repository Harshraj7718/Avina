import { NextResponse } from "next/server"
import { z } from "zod"

import { dbEnabled, query } from "@/lib/db"

const str = (n: number) => z.string().max(n).optional().default("")
const body = z.object({
  session: z.string().min(4).max(64),
  visitor: z.string().min(4).max(64).nullable().optional(),
  device: z.enum(["mobile", "tablet", "desktop"]).catch("desktop"),
  referrer: str(80),
  events: z
    .array(
      z.object({
        type: z.enum(["pageview", "section", "click", "cart", "search"]),
        path: z.string().max(200),
        section: str(80),
        label: str(100),
        href: str(160),
        pos: z.number().int().min(0).max(200).optional().default(0),
      }),
    )
    .min(1)
    .max(20),
})

// Best-effort flood guard (per server instance)
const hits = new Map<string, { n: number; reset: number }>()
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime/i

export async function POST(req: Request) {
  if (!dbEnabled()) return new NextResponse(null, { status: 204 })
  if (BOT.test(req.headers.get("user-agent") ?? "")) return new NextResponse(null, { status: 204 })

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim()
  const now = Date.now()
  const h = hits.get(ip)
  if (!h || h.reset < now) hits.set(ip, { n: 1, reset: now + 60_000 })
  else if (++h.n > 90) return new NextResponse(null, { status: 429 })
  if (hits.size > 5000) hits.clear()

  let parsed
  try {
    parsed = body.safeParse(JSON.parse(await req.text()))
  } catch {
    return new NextResponse(null, { status: 400 })
  }
  if (!parsed.success) return new NextResponse(null, { status: 400 })
  const { session, visitor, device, referrer, events } = parsed.data
  if (events.some((e) => e.path.startsWith("/admin"))) return new NextResponse(null, { status: 204 })

  try {
    for (const e of events) {
      await query(
        "insert into events (type,path,section,label,href,visitor,session,device,referrer,pos) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
        [e.type, e.path, e.section, e.label, e.href, visitor ?? null, session, device, referrer, e.pos],
      )
    }
  } catch (err) {
    console.error("track failed", err)
    return new NextResponse(null, { status: 500 })
  }
  return new NextResponse(null, { status: 204 })
}
