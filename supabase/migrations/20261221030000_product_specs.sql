-- Editable per-design details (purity, weight, stones, finish, origin). NULL = use the shop-wide defaults.
alter table products add column if not exists specs jsonb;
