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

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-light">Overview &amp; analytics</h1>
          <p className="mt-1 text-sm text-navy/60">Last {days} days · everything visitors do on the website, and what buyers ask for.</p>
        </div>
        <div className="flex gap-2 text-[11px] tracking-[0.16em] uppercase">
          {RANGES.map((r) => (
            <Link key={r} href={`/admin?days=${r}`} className={`px-4 py-2 ${r === days ? "bg-navy text-ivory" : "bg-white"}`}>{r} days</Link>
          ))}
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-navy/10 md:grid-cols-4 xl:grid-cols-6">
        {[
          ["Visits", a.sessions],
          ["Page views", a.views],
          ["Added to cart", a.cartSessions, "visits"],
          ["Enquiries", a.enquiries],
          ["Pieces requested", a.pieces],
          ["Buyers (all time)", a.totals.buyers],
        ].map(([l, v, s]) => (
          <div key={String(l)} className="bg-white p-4">
            <dt className="text-[10px] tracking-[0.2em] text-navy/50 uppercase">{l}</dt>
            <dd className="mt-2 font-display text-4xl font-light">{Number(v).toLocaleString("en-IN")}{s && <span className="ml-1 text-xs text-navy/45">{s}</span>}</dd>
          </div>
        ))}
      </dl>

      <p className="-mt-6 text-xs text-navy/55">
        {a.totals.products} designs live · {a.totals.out} out of stock · {a.totals.hidden} hidden · {a.totals.enquiries} enquiries all time. {a.visitors > 0 && `${a.visitors} returning-identifiable visitors (accepted analytics cookies).`}
      </p>

      <Card title="Visits per day" note="Each bar is one day of page views. Hover a bar for visits and enquiries.">
        <div className="flex h-44 items-end gap-[3px]" role="img" aria-label="Daily page views">
          {a.daily.map((d) => (
            <div key={d.day} className="group relative flex h-full flex-1 flex-col justify-end" title={`${d.day}: ${d.views} views, ${d.sessions} visits, ${d.enquiries} enquiries`}>
              <div className="bg-navy/80 group-hover:bg-navy" style={{ height: `${(d.views / maxViews) * 100}%`, minHeight: d.views ? 2 : 0 }} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-navy/50"><span>{a.daily[0]?.day}</span><span>{a.daily.at(-1)?.day}</span></div>
        {empty && <p className="mt-4 text-sm text-navy/60">No visits recorded yet. Browse the public site (with the admin panel signed in or not) and numbers appear here.</p>}
      </Card>

      <Card title="Buyer funnel" note="Share of home-page visits that go on to add a design and send an enquiry.">
        <ol className="grid gap-px bg-navy/10 sm:grid-cols-3">
          {[
            ["Visited the website", a.sessions, "100%"],
            ["Added a design to the cart", a.cartSessions, pct(a.cartSessions, a.sessions)],
            ["Sent an enquiry", a.enquiries, pct(a.enquiries, a.sessions)],
          ].map(([l, v, p]) => (
            <li key={String(l)} className="bg-white p-4"><p className="text-sm text-navy/60">{l}</p><p className="mt-1 font-display text-3xl font-light">{Number(v).toLocaleString("en-IN")} <span className="text-sm text-navy/45">{p}</span></p></li>
          ))}
        </ol>
      </Card>

      <Card title="Home page, section by section" note="Reach = share of home-page visits that scrolled to the section. Clicks = taps on buttons and links inside it.">
        <Table head={["Section (top to bottom)", "Visits that saw it", "Reach", "Clicks inside"]} right={[1, 2, 3]}
          rows={a.sections.map((s) => [s.label, s.reach, <Bar key="b" value={s.reach} max={a.homeSessions} text={pct(s.reach, a.homeSessions)} />, s.clicks])}
          empty="No section data yet." />
      </Card>

      <div className="grid gap-10 lg:grid-cols-2">
        <Card title="Designs requested by all buyers" note="Total pieces across enquiries in this period.">
          <Table head={["Design", "Pieces", "Enquiries", "Buyers"]} right={[1, 2, 3]}
            rows={a.requested.map((r) => [<span key="n"><span className="font-mono text-xs">{r.code}</span> {r.name}</span>, r.qty, r.enquiries, r.buyers])} empty="No enquiries in this period." />
        </Card>
        <Card title="Most added to cart" note="Designs buyers tapped “Add to cart” on.">
          <Table head={["Design", "Adds"]} right={[1]} rows={a.carts.map((c) => [c.label.replace(/^Add (.*) to cart$/, "$1"), c.n])} empty="Nothing added yet." />
        </Card>
        <Card title="Top pages"><Table head={["Page", "Views", "Visits"]} right={[1, 2]} rows={a.pages.map((p) => [p.path, p.views, p.sessions])} empty="No data yet." /></Card>
        <Card title="Most clicked buttons & links"><Table head={["Button / link", "Where", "Clicks"]} right={[2]} rows={a.clicks.map((c) => [c.label, c.href || c.section || "—", c.n])} empty="No clicks yet." /></Card>
        <Card title="What buyers search for"><Table head={["Search", "Times"]} right={[1]} rows={a.searches.map((s) => [s.label, s.n])} empty="No searches yet." /></Card>
        <Card title="Enquiry status"><Table head={["Status", "Enquiries"]} right={[1]} rows={a.statuses.map((s) => [statusLabel[s.status as keyof typeof statusLabel] ?? s.status, s.n])} empty="No enquiries in this period." /></Card>
        <Card title="Devices"><Table head={["Device", "Visits"]} right={[1]} rows={a.devices.map((d) => [d.device || "unknown", d.n])} empty="No data yet." /></Card>
        <Card title="Where visitors come from"><Table head={["Referrer", "Visits"]} right={[1]} rows={a.referrers.map((r) => [r.referrer, r.n])} empty="Mostly direct visits so far." /></Card>
      </div>
    </div>
  )
}

function Card({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="bg-white p-5">
      <h2 className="font-display text-xl font-light">{title}</h2>
      {note && <p className="mt-1 mb-4 text-xs text-navy/55">{note}</p>}
      {!note && <div className="mb-4" />}
      {children}
    </section>
  )
}

function Bar({ value, max, text }: { value: number; max: number; text: string }) {
  return (
    <span className="flex items-center justify-end gap-2">
      <span className="h-1.5 w-24 bg-navy/10"><span className="block h-full bg-navy" style={{ width: `${max ? Math.min(100, (value / max) * 100) : 0}%` }} /></span>
      <span className="w-9 text-right">{text}</span>
    </span>
  )
}

function Table({ head, rows, right = [], empty }: { head: string[]; rows: React.ReactNode[][]; right?: number[]; empty: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-[10px] tracking-[0.18em] text-navy/50 uppercase">
          <tr>{head.map((h, i) => <th key={h} className={`pb-2 font-normal ${right.includes(i) ? "text-right" : ""}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-navy/10">
              {r.map((c, j) => <td key={j} className={`py-2 pr-3 ${right.includes(j) ? "text-right" : "max-w-[260px] truncate"}`}>{c}</td>)}
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={head.length} className="py-3 text-navy/55">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
