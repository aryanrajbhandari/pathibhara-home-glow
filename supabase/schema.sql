-- ============================================================================
-- Pathibhara Home Decoration & Engineering Workshop
-- Supabase Schema, RLS Policies, and Free-Tier Storage Configuration
--
-- HOW TO RUN:
--   1. Open your Supabase Dashboard -> SQL Editor -> New Query
--   2. Paste this entire script and click "Run"
--   3. Create your admin login under Authentication -> Users -> Add user
--      (DISABLE public sign-ups under Authentication -> Providers -> Email!)
--   4. Copy that user's UUID and run the grant snippet at the bottom of this file.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Admin Allowlist (managed ONLY via SQL Editor / service role)
-- ----------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Security-definer helper for RLS checks (prevents recursive policy evaluation)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Users can only check their own row; nobody can self-promote via API.
drop policy if exists "admin_users_read_own" on public.admin_users;
create policy "admin_users_read_own"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 2. Categories
-- ----------------------------------------------------------------------------
create table if not exists public.categories (
  id text primary key,
  kind text not null check (kind in ('project', 'service')),
  slug text not null unique,
  name text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories for select
  using (true);

drop policy if exists "categories_admin_write" on public.categories;
create policy "categories_admin_write"
  on public.categories for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 3. Business Settings (single row id = 'default')
-- ----------------------------------------------------------------------------
create table if not exists public.business_settings (
  id text primary key default 'default',
  name text not null,
  short_name text not null,
  tagline text not null,
  description text not null,
  phone_display text not null,
  whatsapp_number text not null,
  email text,
  full_location_label text not null,
  street_address text,
  working_hours text not null,
  estimator_rates jsonb,
  updated_at timestamptz not null default now()
);

alter table public.business_settings
  add column if not exists estimator_rates jsonb;

alter table public.business_settings enable row level security;

drop policy if exists "business_settings_public_read" on public.business_settings;
create policy "business_settings_public_read"
  on public.business_settings for select
  using (true);

drop policy if exists "business_settings_admin_write" on public.business_settings;
create policy "business_settings_admin_write"
  on public.business_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. Services
-- ----------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text[] not null default '{}',
  highlights text[] not null default '{}',
  ideal_for text[] not null default '{}',
  category_id text references public.categories(id) on delete set null,
  image_url text not null,
  image_alt text not null,
  image_source text not null default 'illustrative' check (image_source in ('authentic', 'illustrative')),
  storage_path text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.services enable row level security;

drop policy if exists "services_public_read" on public.services;
create policy "services_public_read"
  on public.services for select
  using (is_published = true or public.is_admin());

drop policy if exists "services_admin_write" on public.services;
create policy "services_admin_write"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. Projects
-- ----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category_id text not null default 'residential',
  category_label text not null default 'Residential',
  summary text not null,
  description text[] not null default '{}',
  location text not null default 'Itahari, Sunsari, Nepal',
  scope text[] not null default '{}',
  materials text[] not null default '{}',
  status_note text,
  media_source text not null default 'authentic' check (media_source in ('authentic', 'illustrative')),
  related_service_slugs text[] not null default '{}',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "projects_public_read" on public.projects;
create policy "projects_public_read"
  on public.projects for select
  using (is_published = true or public.is_admin());

drop policy if exists "projects_admin_write" on public.projects;
create policy "projects_admin_write"
  on public.projects for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 6. Project Media (Photos + Videos: Uploaded OR Zero-Storage External URLs)
-- ----------------------------------------------------------------------------
create table if not exists public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  url text not null,
  thumbnail_url text,
  alt text not null,
  caption text,
  source text not null default 'authentic' check (source in ('authentic', 'illustrative')),
  storage_path text,
  file_size_bytes bigint not null default 0,
  external_provider text check (external_provider in ('youtube', 'vimeo', 'direct')),
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_media_project_id on public.project_media(project_id);

alter table public.project_media enable row level security;

drop policy if exists "project_media_public_read" on public.project_media;
create policy "project_media_public_read"
  on public.project_media for select
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_media.project_id
        and (p.is_published = true or public.is_admin())
    )
  );

drop policy if exists "project_media_admin_write" on public.project_media;
create policy "project_media_admin_write"
  on public.project_media for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 7. Testimonials (Verified Reviews Only)
-- ----------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  location text not null,
  project_type text,
  quote text not null,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

drop policy if exists "testimonials_public_read_verified" on public.testimonials;
create policy "testimonials_public_read_verified"
  on public.testimonials for select
  using (verified = true or public.is_admin());

drop policy if exists "testimonials_admin_write" on public.testimonials;
create policy "testimonials_admin_write"
  on public.testimonials for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 8. Enquiries (Public INSERT-only; Admin-only READ/UPDATE/DELETE)
-- ----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 120),
  phone_number text not null check (char_length(trim(phone_number)) >= 7 and char_length(phone_number) <= 30),
  email text check (email is null or char_length(email) <= 160),
  service_interested_in text not null check (char_length(service_interested_in) <= 160),
  project_location text not null check (char_length(project_location) <= 160),
  message text not null check (char_length(trim(message)) >= 10 and char_length(message) <= 2000),
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'closed')),
  source text not null default 'website',
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

drop policy if exists "enquiries_public_insert" on public.enquiries;
create policy "enquiries_public_insert"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new' and source = 'website');

drop policy if exists "enquiries_admin_select" on public.enquiries;
create policy "enquiries_admin_select"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "enquiries_admin_update" on public.enquiries;
create policy "enquiries_admin_update"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "enquiries_admin_delete" on public.enquiries;
create policy "enquiries_admin_delete"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 9. Storage Bucket (Free-tier friendly: 20 MB cap + strict MIME allowlist)
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  20971520, -- 20 MB cap to protect the 1 GB Supabase Free Tier
  array['image/webp', 'image/jpeg', 'image/png', 'video/mp4', 'video/webm']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 20971520,
  allowed_mime_types = array['image/webp', 'image/jpeg', 'image/png', 'video/mp4', 'video/webm'];

drop policy if exists "portfolio_media_public_read" on storage.objects;
create policy "portfolio_media_public_read"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "portfolio_media_admin_insert" on storage.objects;
create policy "portfolio_media_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "portfolio_media_admin_update" on storage.objects;
create policy "portfolio_media_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin())
  with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "portfolio_media_admin_delete" on storage.objects;
create policy "portfolio_media_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin());

-- ----------------------------------------------------------------------------
-- 10. Seed Default Categories & Settings
-- ----------------------------------------------------------------------------
insert into public.categories (id, kind, slug, name, description, sort_order) values
  ('residential', 'project', 'residential', 'Residential', 'Homes, extensions, and panel-built living spaces.', 1),
  ('commercial', 'project', 'commercial', 'Commercial', 'Shopfronts, commercial buildings, and workplace exteriors.', 2),
  ('renovation', 'project', 'renovation', 'Renovation & Interiors', 'Ceiling work, structural upgrades, and interior transformations.', 3),
  ('interiors', 'service', 'interiors', 'Interior Solutions', 'Interior decoration, residential, and commercial interiors.', 1),
  ('panels', 'service', 'panels', 'Panel & Ceiling Systems', 'False ceilings, wall panels, and PVC/SY panel systems.', 2),
  ('engineering', 'service', 'engineering', 'Engineering & Workshop', 'Steel framing, stairs, railings, and custom fabrication.', 3)
on conflict (id) do nothing;

insert into public.business_settings (
  id, name, short_name, tagline, description, phone_display, whatsapp_number,
  email, full_location_label, street_address, working_hours
) values (
  'default',
  'Pathibhara Home Decoration and Engineering Workshop',
  'Pathibhara',
  'Transforming Spaces. Creating Experiences.',
  'Thoughtful interior decoration and engineering solutions for residential and commercial spaces in Itahari, Sunsari, Nepal.',
  '+977 981-1027478',
  '9779811027478',
  null,
  'Itahari, Sunsari, Nepal',
  'P74G+64, Itahari, Koshi Province',
  'Sun – Fri: 9:00 AM – 6:00 PM'
) on conflict (id) do nothing;

-- ============================================================================
-- FINAL STEP (run separately after creating your admin user in Auth -> Users):
--
--   insert into public.admin_users (user_id, email)
--   values ('YOUR-AUTH-USER-UUID-HERE', 'your-admin-email@example.com');
-- ============================================================================
