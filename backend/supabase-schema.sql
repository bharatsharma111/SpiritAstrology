-- ============================================================================
-- Production Supabase PostgreSQL Schema, Indexes & Row-Level Security (RLS)
-- Spirit Astrology by Abinash Sharma — Bilingual Consultation Portal
-- ============================================================================
-- Run this complete script in: Supabase Dashboard -> SQL Editor -> New query
--
-- Security Architecture:
-- 1. Public visitors ("anon" role):
--    - Can SELECT active services from public.services.
--    - Can ONLY INSERT new consultation requests into public.consultations
--      with initial status = 'Pending' and empty admin_notes.
--    - CANNOT SELECT, UPDATE, or DELETE any customer consultation records.
-- 2. Authenticated Admin ("authenticated" role + listed in public.admin_users):
--    - Can SELECT, UPDATE (status & admin_notes), and DELETE consultations.
--    - Even if public signups were accidentally left enabled in Auth, any
--      non-admin user cannot view or modify customer data.
-- ============================================================================

-- 1. Supporting table: Services catalog
create table if not exists public.services (
  id text primary key,
  slug text unique not null,
  title_en text not null,
  title_hi text not null,
  needs_birth_details boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

insert into public.services (id, slug, title_en, title_hi, needs_birth_details, is_active, sort_order)
values
  ('Single Service Consultation - ₹299', 'single-service-299', 'Single Service Consultation - ₹299', 'एकल सेवा परामर्श - ₹299', true, true, 1),
  ('Complete Janam Kundli Reading - ₹499', 'complete-janam-kundli-499', 'Complete Janam Kundli Reading - ₹499', 'संपूर्ण जन्म कुंडली पठन - ₹499', true, true, 2),
  ('All-in-One Complete Consultation - ₹999', 'all-in-one-999', 'All-in-One Complete Consultation - ₹999', 'ऑल-इन-वन संपूर्ण परामर्श - ₹999', true, true, 3),
  ('kundali', 'kundali', 'Kundali Analysis', 'कुंडली विश्लेषण', true, true, 11),
  ('vastu', 'vastu', 'Vastu Consultation', 'वास्तु परामर्श', false, true, 12),
  ('hastrekha', 'hastrekha', 'Hastrekha / Palmistry', 'हस्तरेखा परामर्श', false, true, 13),
  ('marriage', 'marriage', 'Marriage-related Consultation', 'विवाह संबंधी परामर्श', true, true, 14),
  ('karmakand', 'karmakand', 'Karmakand / Puja Services', 'कर्मकांड / पूजा सेवाएँ', false, true, 15),
  ('career', 'career', 'Career Guidance', 'करियर मार्गदर्शन', true, true, 16)
on conflict (id) do update
set
  slug = excluded.slug,
  title_en = excluded.title_en,
  title_hi = excluded.title_hi,
  needs_birth_details = excluded.needs_birth_details,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order;

-- 2. Supporting table: Authorized owner/admin accounts (prevents BOLA/IDOR)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'owner' check (role in ('owner', 'admin')),
  created_at timestamptz not null default now()
);

-- 3. Primary table: Client consultation & Kundali requests
create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  reference_id text unique not null default (
    'AS-' || to_char(now() at time zone 'utc', 'YYMMDD') || '-' ||
    upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 4))
  ),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  email text null check (
    email is null
    or email = ''
    or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  phone text not null check (
    char_length(regexp_replace(phone, '\D', '', 'g')) between 10 and 15
  ),
  service_type text not null references public.services(id) on update cascade on delete restrict,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'hi')),
  birth_date date null,
  birth_time time null,
  birth_place text null,
  notes text not null default '',
  admin_notes text not null default '',
  status text not null default 'Pending' check (
    status in ('Pending', 'Confirmed', 'Completed', 'Cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Automatic updated_at maintenance trigger
create or replace function public.set_consultations_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_consultations_updated_at on public.consultations;
create trigger trg_consultations_updated_at
  before update on public.consultations
  for each row
  execute function public.set_consultations_updated_at();

-- 5. Performance indexes for admin filtering, search, and ordering
create index if not exists consultations_created_at_idx
  on public.consultations (created_at desc);

create index if not exists consultations_status_created_at_idx
  on public.consultations (status, created_at desc);

create index if not exists consultations_service_type_idx
  on public.consultations (service_type);

create index if not exists consultations_phone_idx
  on public.consultations (phone);

create index if not exists consultations_email_partial_idx
  on public.consultations (lower(email))
  where email is not null and email <> '';

create index if not exists services_active_sort_idx
  on public.services (sort_order)
  where is_active = true;

-- 6. Explicit Data API role grants (Principle of Least Privilege)
grant usage on schema public to anon, authenticated;

revoke all on public.services from public, anon, authenticated;
grant select on public.services to anon, authenticated;

revoke all on public.admin_users from public, anon, authenticated;
grant select on public.admin_users to authenticated;

revoke all on public.consultations from public, anon, authenticated;
grant insert on public.consultations to anon, authenticated;
grant select, update, delete on public.consultations to authenticated;

-- 7. Enable Row Level Security (RLS) on every exposed table
alter table public.services enable row level security;
alter table public.admin_users enable row level security;
alter table public.consultations enable row level security;

-- 8. RLS Policies: public.services
drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services"
  on public.services
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Admins can manage services" on public.services;
drop policy if exists "Admins can insert services" on public.services;
create policy "Admins can insert services"
  on public.services
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update services" on public.services;
create policy "Admins can update services"
  on public.services
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete services" on public.services;
create policy "Admins can delete services"
  on public.services
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

-- 9. RLS Policies: public.admin_users
drop policy if exists "Authenticated users can check own admin record" on public.admin_users;
create policy "Authenticated users can check own admin record"
  on public.admin_users
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- 10. RLS Policies: public.consultations
-- Public visitors can ONLY submit new requests starting with status = 'Pending'
drop policy if exists "Public can submit consultation requests" on public.consultations;
create policy "Public can submit consultation requests"
  on public.consultations
  for insert
  to anon, authenticated
  with check (
    status = 'Pending'
    and admin_notes = ''
    and char_length(trim(full_name)) >= 2
    and char_length(regexp_replace(phone, '\D', '', 'g')) between 10 and 15
  );

-- Authenticated admins can read all consultation requests
drop policy if exists "Admins can read all consultations" on public.consultations;
create policy "Admins can read all consultations"
  on public.consultations
  for select
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

-- Authenticated admins can update status and internal notes
drop policy if exists "Admins can update consultations" on public.consultations;
create policy "Admins can update consultations"
  on public.consultations
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
    and status in ('Pending', 'Confirmed', 'Completed', 'Cancelled')
  );

-- Authenticated admins can delete consultation requests
drop policy if exists "Admins can delete consultations" on public.consultations;
create policy "Admins can delete consultations"
  on public.consultations
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

-- 11. Refresh PostgREST schema cache immediately
notify pgrst, 'reload schema';

-- ============================================================================
-- AFTER CREATING YOUR OWNER USER IN AUTHENTICATION -> USERS:
-- Run the following command (replace the email with your admin login email)
-- to grant dashboard access to that user:
--
-- insert into public.admin_users (user_id, email, role)
-- select id, email, 'owner'
-- from auth.users
-- where email = 'your-admin@example.com'
-- on conflict (user_id) do nothing;
-- ============================================================================
