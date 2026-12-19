-- ResQ² Roadside Assistance Schema & Row Level Security

create table if not exists public.services_catalog (
  id text primary key,
  name text not null,
  short_desc text not null,
  eta text not null,
  price_range text not null,
  sort_order integer not null default 0
);

create table if not exists public.plans_catalog (
  id text primary key,
  name text not null,
  price text not null,
  numeric_price integer not null,
  duration text not null,
  badge text,
  badge_type text,
  is_dark boolean not null default false,
  features jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Sandeep Sah',
  phone text not null default '7011039707',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assistance_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  service_id text not null,
  service_name text not null,
  location text not null,
  details text not null default '',
  status text not null default 'In Progress',
  step integer not null default 1 check (step between 1 and 3),
  technician_name text not null default 'Rohit Kumar',
  technician_rating text not null default '4.8',
  technician_jobs text not null default '120+ jobs',
  technician_phone text not null default '8983870815',
  eta_minutes integer not null default 15,
  date_label text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_assistance_requests_user_created
  on public.assistance_requests (user_id, created_at desc);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null,
  plan_name text not null,
  price text not null,
  numeric_price integer not null,
  duration text not null,
  vehicle_no text not null,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create index if not exists idx_subscriptions_user_created
  on public.subscriptions (user_id, created_at desc);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  payment_code text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  date_label text not null,
  amount text not null,
  method text not null,
  status text not null default 'Paid',
  created_at timestamptz not null default now()
);

create index if not exists idx_payments_user_created
  on public.payments (user_id, created_at desc);

-- Enable Row Level Security on every exposed public table
alter table public.services_catalog enable row level security;
alter table public.plans_catalog enable row level security;
alter table public.profiles enable row level security;
alter table public.assistance_requests enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;

-- Public read-only policies for catalog tables
drop policy if exists "Public read services catalog" on public.services_catalog;
create policy "Public read services catalog"
  on public.services_catalog for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read plans catalog" on public.plans_catalog;
create policy "Public read plans catalog"
  on public.plans_catalog for select
  to anon, authenticated
  using (true);

-- Strict user-owned policies for profiles
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Strict user-owned policies for assistance_requests
drop policy if exists "Users read own requests" on public.assistance_requests;
create policy "Users read own requests"
  on public.assistance_requests for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users insert own requests" on public.assistance_requests;
create policy "Users insert own requests"
  on public.assistance_requests for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users update own requests" on public.assistance_requests;
create policy "Users update own requests"
  on public.assistance_requests for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Strict user-owned policies for subscriptions
drop policy if exists "Users read own subscriptions" on public.subscriptions;
create policy "Users read own subscriptions"
  on public.subscriptions for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users insert own subscriptions" on public.subscriptions;
create policy "Users insert own subscriptions"
  on public.subscriptions for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users update own subscriptions" on public.subscriptions;
create policy "Users update own subscriptions"
  on public.subscriptions for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Strict user-owned policies for payments
drop policy if exists "Users read own payments" on public.payments;
create policy "Users read own payments"
  on public.payments for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users insert own payments" on public.payments;
create policy "Users insert own payments"
  on public.payments for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- Seed services & plans catalog
insert into public.services_catalog (id, name, short_desc, eta, price_range, sort_order) values
  ('towing', 'Towing Service', 'Flatbed & wheel-lift emergency vehicle recovery', '15-20 min', 'Free under plan / ₹999 base', 1),
  ('battery', 'Battery Jump Start', 'Instant 12V/24V battery boost & terminal check', '12-18 min', 'Free under plan / ₹499 base', 2),
  ('fuel', 'Fuel Delivery', 'Emergency petrol or diesel delivered to your spot', '15-25 min', 'Free delivery + fuel cost', 3),
  ('tyre', 'Tyre Change', 'Spare wheel swap or instant puncture repair', '15-20 min', 'Free under plan / ₹449 base', 4),
  ('lockout', 'Lockout Assistance', 'Safe, damage-free car key & door unlocking', '20-25 min', 'Free under plan / ₹599 base', 5),
  ('repairs', 'Minor Repairs', 'On-spot mechanical & electrical troubleshooting', '15-25 min', 'Free under plan / ₹549 base', 6)
on conflict (id) do update set
  name = excluded.name,
  short_desc = excluded.short_desc,
  eta = excluded.eta,
  price_range = excluded.price_range,
  sort_order = excluded.sort_order;

insert into public.plans_catalog (id, name, price, numeric_price, duration, badge, badge_type, is_dark, features, sort_order) values
  ('plan-1y', '1 Year Plan', '₹799', 799, '/ for 1 year', 'Most Popular', 'gold-circle', false, '["24x7 Roadside Support","Unlimited Assistance","Vehicle Coverage"]'::jsonb, 1),
  ('plan-1y-qr', '1 Year Plan with QR', '₹999', 999, '/ for 1 year', null, null, false, '["24x7 Roadside Support","Unlimited Assistance","QR Based Service"]'::jsonb, 2),
  ('plan-5y', '5 Years Plan', '₹2,999', 2999, '/ for 5 years', 'Best Value', 'red-ribbon', true, '["24x7 Roadside Support","Unlimited Assistance","Long Term Benefits"]'::jsonb, 3)
on conflict (id) do update set
  name = excluded.name,
  price = excluded.price,
  numeric_price = excluded.numeric_price,
  duration = excluded.duration,
  badge = excluded.badge,
  badge_type = excluded.badge_type,
  is_dark = excluded.is_dark,
  features = excluded.features,
  sort_order = excluded.sort_order;
