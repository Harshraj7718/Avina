import "server-only"

import { allProducts, themeDefs } from "@/data/home"

/**
 * One tiny query interface over two engines:
 *  - production: PostgreSQL from DATABASE_URL (Neon, Supabase, …) through `pg`
 *  - local development: an embedded Postgres (PGlite) stored in .data/ — no setup needed
 * Without DATABASE_URL in production the site serves its built-in catalogue read-only.
 */
type Row = Record<string, unknown>
type Client = { query: (sql: string, params?: unknown[]) => Promise<Row[]>; exec: (sql: string) => Promise<void> }

export const dbEnabled = () => Boolean(process.env.DATABASE_URL) || process.env.NODE_ENV === "development"

const SCHEMA = `
create table if not exists products (
  id serial primary key,
  code text not null unique,
  name text not null,
  kind text not null default '',
  collection text not null default '',
  category text not null check (category in ('Earrings','Rings')),
  theme text,
  image text not null,
  in_stock boolean not null default true,
  visible boolean not null default true,
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists buyers (
  id serial primary key,
  email text not null unique,
  name text not null,
  business_name text not null,
  gstin text not null default '',
  phone text not null default '',
  city text not null default '',
  business_type text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists enquiries (
  id serial primary key,
  reference text not null unique,
  buyer_id int references buyers(id) on delete set null,
  name text not null,
  business_name text not null,
  phone text not null,
  email text not null default '',
  city text not null default '',
  gstin text not null default '',
  business_type text not null default '',
  requirement text not null default '',
  message text not null default '',
  status text not null default 'new' check (status in ('new','quoted','won','lost')),
  quote_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists enquiry_items (
  id serial primary key,
  enquiry_id int not null references enquiries(id) on delete cascade,
  product_code text not null,
  name text not null,
  qty int not null,
  unit_price numeric(12,2)
);
create table if not exists events (
  id bigserial primary key,
  at timestamptz not null default now(),
  type text not null,
  path text not null default '',
  section text not null default '',
  label text not null default '',
  href text not null default '',
  visitor text,
  session text not null default '',
  device text not null default '',
  referrer text not null default '',
  pos int not null default 0
);
create index if not exists events_at_idx on events (at);
create index if not exists events_type_idx on events (type, at);
create index if not exists enquiry_items_enquiry_idx on enquiry_items (enquiry_id);
alter table products enable row level security;
alter table buyers enable row level security;
alter table enquiries enable row level security;
alter table enquiry_items enable row level security;
alter table events enable row level security;
alter table buyers add column if not exists auth_user_id uuid unique;
alter table buyers add column if not exists approved boolean not null default false; -- no longer used
alter table products add column if not exists specs jsonb;
`

async function connect(): Promise<Client> {
  if (process.env.DATABASE_URL) {
    const { Pool } = await import("pg")
    // Parse the URL ourselves so a password containing "@" or "#" still works (split on the LAST "@").
    const m = process.env.DATABASE_URL.trim().match(/^postgres(?:ql)?:\/\/([^:/]+):(.*)@([^@/:]+):(\d+)\/([^?]+)/)
    if (!m) throw new Error("DATABASE_URL is not a valid PostgreSQL connection string")
    const local = ["localhost", "127.0.0.1"].includes(m[3])
    const decode = (v: string) => {
      try {
        return decodeURIComponent(v)
      } catch {
        return v
      }
    }
    const pool = new Pool({
      user: decode(m[1]),
      password: decode(m[2]),
      host: m[3],
      port: Number(m[4]),
      database: m[5],
      ssl: local ? undefined : { rejectUnauthorized: false },
      max: 3,
    })
    return {
      query: async (sql, params) => (await pool.query(sql, params as unknown[])).rows,
      exec: async (sql) => void (await pool.query(sql)),
    }
  }
  const { PGlite } = await import("@electric-sql/pglite")
  const pg = new PGlite(".data/pglite")
  await pg.waitReady
  return {
    query: async (sql, params) => (await pg.query(sql, params as unknown[])).rows as Row[],
    exec: async (sql) => void (await pg.exec(sql)),
  }
}

async function init(): Promise<Client> {
  const db = await connect()
  await db.exec(SCHEMA)
  const [{ n }] = (await db.query("select count(*)::int as n from products")) as { n: number }[]
  if (n === 0) {
    const themeOf = (code: string) => themeDefs.find((t) => (t.codes as readonly string[]).includes(code))?.id ?? null
    for (const [i, p] of allProducts.entries()) {
      await db.query(
        "insert into products (code,name,kind,collection,category,theme,image,position) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (code) do nothing",
        [p.code, p.name, p.kind, p.collection, p.category, themeOf(p.code), p.image, i],
      )
    }
  }
  return db
}

const g = globalThis as unknown as { __avinaDb?: Promise<Client> }

export function db(): Promise<Client> {
  if (!dbEnabled()) throw new Error("No database configured (set DATABASE_URL)")
  return (g.__avinaDb ??= init().catch((e) => {
    g.__avinaDb = undefined
    throw e
  }))
}

export async function query<T = Row>(sql: string, params: unknown[] = []): Promise<T[]> {
  return (await (await db()).query(sql, params)) as T[]
}
