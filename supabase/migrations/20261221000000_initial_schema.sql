-- AVINA DIRECT: products, buyers, enquiries, quotations and site analytics.
-- Row Level Security is ON with no policies: the public (anon) key can read nothing.
-- The website reads and writes these tables only from its server, using the database connection string.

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
