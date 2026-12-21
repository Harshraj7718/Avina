import "server-only"

import { dbEnabled, query } from "@/lib/db"
import { requireAdmin } from "@/lib/admin-auth"

export const adminDbReady = () => dbEnabled()

/* ───────── Products ───────── */

export type AdminProduct = {
  id: number
  code: string
  name: string
  kind: string
  collection: string
  category: "Earrings" | "Rings"
  theme: string | null
  image: string
  in_stock: boolean
  visible: boolean
  position: number
  specs: Record<string, string> | null
}

export async function listProducts() {
  await requireAdmin()
  return query<AdminProduct>("select id,code,name,kind,collection,category,theme,image,in_stock,visible,position,specs from products order by position, id")
}

export async function getProduct(id: number) {
  await requireAdmin()
  const rows = await query<AdminProduct>("select id,code,name,kind,collection,category,theme,image,in_stock,visible,position,specs from products where id=$1", [id])
  return rows[0] ?? null
}

/* ───────── Enquiries & buyers ───────── */

export type AdminEnquiry = {
  id: number
  reference: string
  name: string
  business_name: string
  phone: string
  email: string
  city: string
  gstin: string
  business_type: string
  requirement: string
  message: string
  status: "new" | "quoted" | "won" | "lost"
  quote_note: string
  created_at: string
  pieces: number
  designs: number
  total: string | null
}

export async function listEnquiries(status?: string) {
  await requireAdmin()
  return query<AdminEnquiry>(
    `select e.*, coalesce(sum(i.qty),0)::int as pieces, count(i.id)::int as designs,
            case when count(i.unit_price)=0 then null else sum(i.qty*coalesce(i.unit_price,0))::text end as total
     from enquiries e left join enquiry_items i on i.enquiry_id=e.id
     where ($1::text is null or e.status=$1)
     group by e.id order by e.created_at desc limit 300`,
    [status ?? null],
  )
}

export type AdminItem = { id: number; product_code: string; name: string; qty: number; unit_price: string | null }

export async function getEnquiry(id: number) {
  await requireAdmin()
  const rows = await query<AdminEnquiry>(
    `select e.*, 0::int as pieces, 0::int as designs, null::text as total from enquiries e where e.id=$1`,
    [id],
  )
  if (!rows[0]) return null
  const items = await query<AdminItem>("select id,product_code,name,qty,unit_price::text from enquiry_items where enquiry_id=$1 order by id", [id])
  return { enquiry: rows[0], items }
}

export type AdminBuyer = {
  id: number
  email: string
  name: string
  business_name: string
  gstin: string
  phone: string
  city: string
  business_type: string
  created_at: string
  enquiries: number
  pieces: number
}

export async function listBuyers() {
  await requireAdmin()
  return query<AdminBuyer>(
    `select b.*, count(distinct e.id)::int as enquiries, coalesce(sum(i.qty),0)::int as pieces
     from buyers b left join enquiries e on e.buyer_id=b.id left join enquiry_items i on i.enquiry_id=e.id
     group by b.id order by b.created_at desc limit 500`,
  )
}

/* ───────── Analytics ───────── */

const since = "at >= now() - make_interval(days => $1::int)"

export async function loadAnalytics(days: number) {
  await requireAdmin()
  const d = [days]
  const n = (rows: { n: number }[]) => rows[0]?.n ?? 0

  const [views, sessions, visitors, homeSessions, cartSessions, enquiryCount, pieces] = await Promise.all([
    query<{ n: number }>(`select count(*)::int n from events where type='pageview' and ${since}`, d),
    query<{ n: number }>(`select count(distinct session)::int n from events where type='pageview' and ${since}`, d),
    query<{ n: number }>(`select count(distinct visitor)::int n from events where type='pageview' and visitor is not null and ${since}`, d),
    query<{ n: number }>(`select count(distinct session)::int n from events where type='pageview' and path='/' and ${since}`, d),
    query<{ n: number }>(`select count(distinct session)::int n from events where type='cart' and ${since}`, d),
    query<{ n: number }>(`select count(*)::int n from enquiries where ${since.replace("at", "created_at")}`, d),
    query<{ n: number }>(
      `select coalesce(sum(i.qty),0)::int n from enquiry_items i join enquiries e on e.id=i.enquiry_id where ${since.replace("at", "e.created_at")}`,
      d,
    ),
  ])

  const daily = await query<{ day: string; views: number; sessions: number; enquiries: number }>(
    `select to_char(g, 'YYYY-MM-DD') as day,
            coalesce(v.views,0)::int as views, coalesce(v.sessions,0)::int as sessions, coalesce(q.n,0)::int as enquiries
     from generate_series(((now() at time zone 'Asia/Kolkata')::date - ($1::int - 1)), (now() at time zone 'Asia/Kolkata')::date, interval '1 day') g
     left join (select (at at time zone 'Asia/Kolkata')::date as day, count(*) as views, count(distinct session) as sessions
                from events where type='pageview' and ${since} group by 1) v on v.day = g::date
     left join (select (created_at at time zone 'Asia/Kolkata')::date as day, count(*) as n
                from enquiries where created_at >= now() - make_interval(days => $1::int) group by 1) q on q.day = g::date
     order by g`,
    d,
  )

  const [pages, sections, clicks, searches, carts, devices, referrers, requested, statuses] = await Promise.all([
    query<{ path: string; views: number; sessions: number }>(
      `select path, count(*)::int views, count(distinct session)::int sessions from events where type='pageview' and ${since} group by path order by views desc limit 12`,
      d,
    ),
    query<{ label: string; reach: number; clicks: number }>(
      `select s.label, s.reach, coalesce(c.clicks,0)::int as clicks
       from (select section as label, count(distinct session)::int as reach, max(pos) as pos from events where type='section' and path='/' and ${since} group by section) s
       left join (select section as label, count(*)::int as clicks from events where type in ('click','cart') and path='/' and ${since} group by section) c on c.label = s.label
       order by s.pos`,
      d,
    ),
    query<{ label: string; href: string; section: string; n: number }>(
      `select label, href, max(section) as section, count(*)::int n from events where type='click' and ${since} group by label, href order by n desc limit 15`,
      d,
    ),
    query<{ label: string; n: number }>(
      `select lower(label) as label, count(*)::int n from events where type='search' and ${since} group by 1 order by n desc limit 12`,
      d,
    ),
    query<{ label: string; n: number }>(
      `select label, count(*)::int n from events where type='cart' and ${since} group by label order by n desc limit 12`,
      d,
    ),
    query<{ device: string; n: number }>(
      `select device, count(distinct session)::int n from events where type='pageview' and ${since} group by device order by n desc`,
      d,
    ),
    query<{ referrer: string; n: number }>(
      `select referrer, count(distinct session)::int n from events where type='pageview' and referrer<>'' and ${since} group by referrer order by n desc limit 8`,
      d,
    ),
    query<{ code: string; name: string; qty: number; enquiries: number; buyers: number }>(
      `select i.product_code as code, max(i.name) as name, sum(i.qty)::int as qty, count(distinct e.id)::int as enquiries,
              count(distinct coalesce(nullif(e.email,''), e.phone))::int as buyers
       from enquiry_items i join enquiries e on e.id=i.enquiry_id where ${since.replace("at", "e.created_at")}
       group by i.product_code order by qty desc limit 30`,
      d,
    ),
    query<{ status: string; n: number }>(`select status, count(*)::int n from enquiries where ${since.replace("at", "created_at")} group by status`, d),
  ])

  const recent = await query<{ id: number; reference: string; business_name: string; status: string; created_at: string; pieces: number }>(
    `select e.id, e.reference, e.business_name, e.status, e.created_at,
            (select coalesce(sum(i.qty),0)::int from enquiry_items i where i.enquiry_id = e.id) as pieces
     from enquiries e order by e.created_at desc limit 5`,
  )

  const [totals] = await Promise.all([
    query<{ buyers: number; products: number; hidden: number; out: number; enquiries: number }>(
      `select (select count(*) from buyers)::int buyers, (select count(*) from products where visible)::int products,
              (select count(*) from products where not visible)::int hidden, (select count(*) from products where visible and not in_stock)::int out,
              (select count(*) from enquiries)::int enquiries`,
    ),
  ])

  return {
    views: n(views),
    sessions: n(sessions),
    visitors: n(visitors),
    homeSessions: n(homeSessions),
    cartSessions: n(cartSessions),
    enquiries: n(enquiryCount),
    pieces: n(pieces),
    daily,
    pages,
    sections,
    clicks,
    searches,
    carts,
    devices,
    referrers,
    requested,
    statuses,
    recent,
    totals: totals[0],
  }
}
