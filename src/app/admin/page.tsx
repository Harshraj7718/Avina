import { isAdmin } from "@/lib/admin-auth"
import Link from "next/link"

import { loadAnalytics } from "@/lib/admin-data"
import { dbEnabled } from "@/lib/db"
import { statusLabel } from "./enquiries/page"
import { NoDb } from "./products/page"

const RANGES = [7, 30, 90]
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "—")

/** Private, signed-in-only pages: always rendered per request, never prerendered. */
export const instant = false

export default async function Overview({ searchParams }: PageProps<"/admin">) {
  if (!(await isAdmin())) return null // the layout shows the sign-in form
  if (!dbEnabled()) return <NoDb />
  const sp = await searchParams
  const days = RANGES.includes(Number(sp.days)) ? Number(sp.days) : 30
  const a = await loadAnalytics(days)
  const maxViews = Math.max(1, ...a.daily.map((d) => d.views))
  const empty = a.views === 0
  const peak = a.daily.reduce((m, d) => (d.views > m.views ? d : m), a.daily[0] ?? { day: "", views: 0 })

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="[text-shadow:0_0_18px_rgba(201,204,209,0.35)] font-display text-4xl font-light">Overview &amp; analytics</h1>
          <p className="mt-1 text-sm text-[#f7f3ec]/60">Last {days} days · everything visitors do on the website, and what buyers ask for.</p>
        </div>
        <div className="flex gap-2 text-[11px] tracking-[0.16em] uppercase">
          {RANGES.map((r) => (
            <Link key={r} href={`/admin?days=${r}`} className={`px-4 py-2 ${r === days ? "bg-[#f7f3ec] text-[#0f1d38]" : "bg-[#07101f]/80 backdrop-blur-md"}`}>{r} days</Link>
          ))}
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-[#c9ccd1]/10 md:grid-cols-4 xl:grid-cols-6">
        {[
          ["Visits", a.sessions],
          ["Page views", a.views],
          ["Added to cart", a.cartSessions, "visits"],
          ["Enquiries", a.enquiries],
          ["Pieces requested", a.pieces],
          ["Buyers (all time)", a.totals.buyers],
        ].map(([l, v, s]) => (
          <div key={String(l)} className="bg-[#07101f]/80 backdrop-blur-md p-4">
            <dt className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">{l}</dt>
            <dd className="mt-2 font-display text-4xl font-light">{Number(v).toLocaleString("en-IN")}{s && <span className="ml-1 text-xs text-[#f7f3ec]/45">{s}</span>}</dd>
          </div>
        ))}
      </dl>

      <p className="-mt-6 text-xs text-[#f7f3ec]/55">
        {a.totals.products} designs live · {a.totals.out} out of stock · {a.totals.hidden} hidden · {a.totals.enquiries} enquiries all time. {a.visitors > 0 && `${a.visitors} returning-identifiable visitors (accepted analytics cookies).`}
      </p>

      <div className="grid items-start gap-6 lg:grid-cols-[auto_minmax(0,1fr)]">
      <Card title="Visits per day" note="One spoke per day, clockwise from the top. Longer = more views.">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <svg viewBox="0 0 200 200" className="size-[132px] shrink-0" role="img" aria-label={`Page views per day over the last ${days} days, drawn as a ring`}>
            <circle cx="100" cy="100" r="46" fill="none" stroke="#c9ccd1" strokeOpacity="0.18" strokeWidth="0.75" />
            {a.daily.map((d, i) => {
              const ang = (i / a.daily.length) * Math.PI * 2 - Math.PI / 2
              const len = d.views ? 5 + Math.sqrt(d.views / maxViews) * 40 : 2 // square root so quieter days stay visible next to a spike
              const c = Math.cos(ang)
              const sn = Math.sin(ang)
              return (
                <line
                  key={d.day}
                  x1={100 + c * 50}
                  y1={100 + sn * 50}
                  x2={100 + c * (50 + len)}
                  y2={100 + sn * (50 + len)}
                  stroke={d.views ? "#e3e6ea" : "#c9ccd1"}
                  strokeOpacity={d.views ? 0.95 : 0.3}
                  strokeWidth={a.daily.length > 45 ? 1.6 : 2.6}
                  strokeLinecap="round"
                >
                  <title>{`${d.day}: ${d.views} views, ${d.sessions} visits, ${d.enquiries} enquiries`}</title>
                </line>
              )
            })}
            <text x="100" y="97" textAnchor="middle" fill="#f7f3ec" fontSize="22" fontFamily="var(--font-display), serif">{a.views.toLocaleString("en-IN")}</text>
            <text x="100" y="113" textAnchor="middle" fill="#c9ccd1" fontSize="7" letterSpacing="1.6">PAGE VIEWS</text>
          </svg>
          <dl className="grid gap-y-2 text-xs">
            <div><dt className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">Busiest day</dt><dd>{peak.views ? `${peak.day} · ${peak.views} views` : "—"}</dd></div>
            <div><dt className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">Average per day</dt><dd>{(a.views / Math.max(1, a.daily.length)).toFixed(1)} views</dd></div>
            <div><dt className="text-[10px] tracking-[0.2em] text-[#f7f3ec]/50 uppercase">Period</dt><dd>{a.daily[0]?.day.slice(5)} to {a.daily.at(-1)?.day.slice(5)}</dd></div>
          </dl>
        </div>
        {empty && <p className="mt-3 text-xs text-[#f7f3ec]/60">No visits recorded yet.</p>}
      </Card>

        <Card title="Latest enquiries" note="The five most recent. Open one to quote it.">
          <ul className="divide-y divide-[#c9ccd1]/15">
            {a.recent.map((e) => (
              <li key={e.id}>
                <Link href={`/admin/enquiries/${e.id}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5 hover:text-white">
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{e.business_name}</span>
                    <span className="font-mono text-[11px] text-[#f7f3ec]/50">{e.reference}</span>
                  </span>
                  <span className="flex items-center gap-3 text-xs">
                    <span className="text-[#f7f3ec]/60">{e.pieces} pcs</span>
                    <span className="bg-[#c9ccd1]/10 px-2 py-0.5 text-[10px] tracking-[0.14em] uppercase">{statusLabel[e.status as keyof typeof statusLabel] ?? e.status}</span>
                    <time dateTime={String(e.created_at)} className="text-[#f7f3ec]/50">{new Date(e.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</time>
                  </span>
                </Link>
              </li>
            ))}
            {a.recent.length === 0 && <li className="py-2 text-xs text-[#f7f3ec]/60">No enquiries yet.</li>}
          </ul>
        </Card>
      </div>

      <Card title="Buyer funnel" note="Share of home-page visits that go on to add a design and send an enquiry.">
        <ol className="grid gap-px bg-[#c9ccd1]/10 sm:grid-cols-3">
          {[
            ["Visited the website", a.sessions, "100%"],
            ["Added a design to the cart", a.cartSessions, pct(a.cartSessions, a.sessions)],
            ["Sent an enquiry", a.enquiries, pct(a.enquiries, a.sessions)],
          ].map(([l, v, p]) => (
            <li key={String(l)} className="bg-[#07101f]/80 backdrop-blur-md p-4"><p className="text-sm text-[#f7f3ec]/60">{l}</p><p className="mt-1 font-display text-4xl font-light">{Number(v).toLocaleString("en-IN")} <span className="text-sm text-[#f7f3ec]/45">{p}</span></p></li>
          ))}
        </ol>
      </Card>

      <div className="grid gap-10 lg:grid-cols-2">
        <Card title="Designs requested by all buyers" note="Total pieces across enquiries in this period.">
          <Table head={["Design", "Pieces", "Enquiries", "Buyers"]} right={[1, 2, 3]}
            rows={a.requested.map((r) => [<span key="n"><span className="font-mono text-xs">{r.code}</span> {r.name}</span>, r.qty, r.enquiries, r.buyers])} empty="No enquiries in this period." />
        </Card>
        <Card title="Most added to cart" note="Designs buyers tapped “Add to cart” on.">
          <Table head={["Design", "Adds"]} right={[1]} rows={a.carts.map((c) => [c.label.replace(/^Add (.*) to cart$/, "$1"), c.n])} empty="Nothing added yet." />
        </Card>
        <Card title="Enquiry status"><Table head={["Status", "Enquiries"]} right={[1]} rows={a.statuses.map((s) => [statusLabel[s.status as keyof typeof statusLabel] ?? s.status, s.n])} empty="No enquiries in this period." /></Card>
        <Card title="Devices"><Table head={["Device", "Visits"]} right={[1]} rows={a.devices.map((d) => [d.device || "unknown", d.n])} empty="No data yet." /></Card>
      </div>
    </div>
  )
}

function Card({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="bg-[#07101f]/80 backdrop-blur-md p-5">
      <h2 className="font-display text-2xl font-light">{title}</h2>
      {note && <p className="mt-1 mb-4 text-xs text-[#f7f3ec]/55">{note}</p>}
      {!note && <div className="mb-4" />}
      {children}
    </section>
  )
}

function Table({ head, rows, right = [], empty }: { head: string[]; rows: React.ReactNode[][]; right?: number[]; empty: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-[10px] tracking-[0.18em] text-[#f7f3ec]/50 uppercase">
          <tr>{head.map((h, i) => <th key={h} className={`pb-2 font-normal ${right.includes(i) ? "text-right" : ""}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-[#c9ccd1]/20">
              {r.map((c, j) => <td key={j} className={`py-2 pr-3 ${right.includes(j) ? "text-right" : "max-w-[260px] truncate"}`}>{c}</td>)}
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={head.length} className="py-3 text-[#f7f3ec]/55">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
