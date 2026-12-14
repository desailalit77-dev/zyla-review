-- Run once in Supabase > SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  role text not null default 'sales' check (role in ('admin','sales','support','delivery','accounts')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references public.profiles(id),
  name text not null,
  category text not null default 'Business',
  mobile text not null,
  address text,
  logo_url text,
  slug text not null unique,
  place_id text,
  status text not null default 'trial' check (status in ('trial','active','trialexp','renewal','paidexp','inactive')),
  lead text not null default 'demo' check (lead in ('demo','call','int','not')),
  plan_type text,
  amount int not null default 0,
  delivery_stage int not null default 0 check (delivery_stage between 0 and 2),
  note text,
  settings jsonb not null default '{}'::jsonb,
  profile jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  expires_at date not null default (current_date + 14)
);
create index if not exists businesses_owner_idx on public.businesses(owner);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete set null,
  business_name text not null,
  plan text not null,
  amount int not null,
  coupon text,
  billing text not null default 'Yearly',
  status text not null default 'Success',
  gateway_ref text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin' and active)
$$;

create or replace function public.has_role(r text[]) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = any(r) and active)
$$;

-- Table privileges for logged-in users (RLS policies below decide which rows).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.businesses, public.payments to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.has_role(text[]) to authenticated;

-- Server-side (service role) access used by admin actions: employees, uploads, payments.
grant usage on schema public to service_role;
grant all on public.profiles, public.businesses, public.payments to service_role;
grant execute on function public.is_admin() to service_role;
grant execute on function public.has_role(text[]) to service_role;

alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.payments enable row level security;

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_admin_write on public.profiles;
create policy profiles_admin_write on public.profiles for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists biz_read on public.businesses;
create policy biz_read on public.businesses for select using (public.is_admin() or owner = auth.uid());
drop policy if exists biz_insert on public.businesses;
create policy biz_insert on public.businesses for insert with check (public.is_admin() or (owner = auth.uid() and public.has_role(array['sales'])));
drop policy if exists biz_update on public.businesses;
create policy biz_update on public.businesses for update using (public.is_admin() or owner = auth.uid());
drop policy if exists biz_delete on public.businesses;
create policy biz_delete on public.businesses for delete using (public.is_admin());

drop policy if exists pay_read on public.payments;
create policy pay_read on public.payments for select using (public.is_admin() or public.has_role(array['accounts']));
drop policy if exists pay_admin_write on public.payments;
create policy pay_admin_write on public.payments for all using (public.is_admin()) with check (public.is_admin());

-- After creating your own login in Authentication > Users, make yourself Super Admin
-- (replace the email):
-- insert into public.profiles (id, name, email, role)
-- select id, 'Lalit Desai', email, 'admin' from auth.users where email = 'YOUR_EMAIL';

-- ===== Add-business wizard (run this block once on an existing project) =====
alter table public.businesses add column if not exists mode text not null default 'review' check (mode in ('review','card','catalog'));
alter table public.businesses alter column expires_at set default (current_date + 3);
insert into storage.buckets (id, name, public) values ('logos', 'logos', true) on conflict (id) do nothing;

-- ===== Edit business page (run this block once on an existing project) =====
alter table public.businesses add column if not exists awb text;
alter table public.businesses add column if not exists amount_note text;

-- ===== WhatsApp settings per employee (run this block once on an existing project) =====
alter table public.profiles add column if not exists wa_enabled boolean not null default false;
alter table public.profiles add column if not exists wa_number text;
alter table public.profiles add column if not exists wa_demo text;
alter table public.profiles add column if not exists wa_up text;

-- ===== Security hardening (run once) =====
-- All writes now go through the app's server actions (service role). Logged-in users can only READ, and only
-- while their profile is active. This stops an employee from editing plan/expiry/status/owner straight through
-- the Supabase API with the public anon key.
revoke insert, update, delete on public.profiles, public.businesses, public.payments from authenticated;
grant select on public.profiles, public.businesses, public.payments to authenticated;

drop policy if exists biz_read on public.businesses;
create policy biz_read on public.businesses for select
  using (public.is_admin() or (owner = auth.uid() and public.has_role(array['sales','support','delivery','accounts'])));
drop policy if exists biz_insert on public.businesses;
drop policy if exists biz_update on public.businesses;
drop policy if exists biz_delete on public.businesses;
drop policy if exists profiles_admin_write on public.profiles;
drop policy if exists pay_admin_write on public.payments;
