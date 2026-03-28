-- ============================================================
-- Abide Studios — Initial Database Schema
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES
-- Extends Supabase auth.users with role and business info
-- ============================================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null default 'client' check (role in ('admin', 'client')),
  full_name   text not null default '',
  company_name text,
  phone       text,
  email       text not null default '',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Profiles RLS
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can update all profiles"
  on public.profiles for update
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- BOOKINGS
-- Inquiry / booking submissions from clients or website
-- ============================================================
create table public.bookings (
  id               uuid primary key default uuid_generate_v4(),
  client_name      text not null,
  client_email     text not null,
  client_phone     text not null,
  company_name     text,
  property_address text not null,
  services         text[] not null default '{}',
  addons           text[] not null default '{}',
  preferred_date   date,
  preferred_time   text,
  notes            text,
  status           text not null default 'pending'
                   check (status in ('pending','confirmed','in_progress','completed','cancelled')),
  user_id          uuid references public.profiles(id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Bookings RLS
create policy "Admins can do everything on bookings"
  on public.bookings for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Clients can view own bookings"
  on public.bookings for select
  using (user_id = auth.uid());

-- Public insert for booking form (no auth required)
create policy "Anyone can submit a booking"
  on public.bookings for insert
  with check (true);

-- ============================================================
-- PROJECTS
-- Delivery packages — each project has a client and assets
-- ============================================================
create table public.projects (
  id               uuid primary key default uuid_generate_v4(),
  booking_id       uuid references public.bookings(id) on delete set null,
  client_id        uuid not null references public.profiles(id) on delete cascade,
  title            text not null,
  property_address text not null,
  status           text not null default 'pending'
                   check (status in ('pending','scheduled','shooting','editing','delivered','archived')),
  notes            text,
  delivery_notes   text,
  tour_360_url     text,
  dropbox_url      text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  delivered_at     timestamptz
);

alter table public.projects enable row level security;

create policy "Admins can do everything on projects"
  on public.projects for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Clients can view own projects"
  on public.projects for select
  using (client_id = auth.uid());

-- ============================================================
-- PROJECT ASSETS
-- Photos, drone assets, floorplans, videos per project
-- ============================================================
create table public.project_assets (
  id             uuid primary key default uuid_generate_v4(),
  project_id     uuid not null references public.projects(id) on delete cascade,
  asset_type     text not null
                 check (asset_type in ('photo','drone_photo','drone_video','floorplan','video')),
  storage_path   text not null,
  public_url     text,
  filename       text not null,
  file_size      bigint,
  display_order  integer not null default 0,
  is_downloadable boolean not null default true,
  created_at     timestamptz not null default now()
);

alter table public.project_assets enable row level security;

create policy "Admins can do everything on assets"
  on public.project_assets for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Clients can view assets of own projects"
  on public.project_assets for select
  using (
    exists (
      select 1 from public.projects
      where id = project_id and client_id = auth.uid()
    )
  );

-- ============================================================
-- NOTIFICATIONS
-- Delivery alerts and system notifications per user
-- ============================================================
create table public.notifications (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  type       text not null,
  title      text not null,
  body       text not null default '',
  read_at    timestamptz,
  created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;

create policy "Users can view own notifications"
  on public.notifications for select
  using (user_id = auth.uid());

create policy "Users can update own notifications"
  on public.notifications for update
  using (user_id = auth.uid());

create policy "Admins can manage all notifications"
  on public.notifications for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================
-- UPDATED_AT trigger helper
-- ============================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_bookings_updated_at
  before update on public.bookings
  for each row execute procedure public.set_updated_at();

create trigger set_projects_updated_at
  before update on public.projects
  for each row execute procedure public.set_updated_at();

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- ============================================================
-- STORAGE BUCKETS
-- Run this in Supabase dashboard or via CLI
-- ============================================================
-- insert into storage.buckets (id, name, public)
-- values ('project-assets', 'project-assets', false);

-- Storage policy: admins can upload, clients can read their project assets
-- (Configure these in the Supabase dashboard Storage > Policies)
