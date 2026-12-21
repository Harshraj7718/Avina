-- Buyer login: each buyer record is linked to a Supabase Auth account and must be approved
-- by the trade desk (admin panel) before they can send enquiries.
alter table buyers add column if not exists auth_user_id uuid unique;
alter table buyers add column if not exists approved boolean not null default false;
alter table buyers
  add constraint buyers_auth_user_fkey foreign key (auth_user_id) references auth.users (id) on delete set null;
