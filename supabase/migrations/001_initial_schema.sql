-- ATB Spiritual Hub - Initial Database Schema
-- This migration creates all tables needed for the MVP

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  email text not null,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'admin')),
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Admin can view all profiles
create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================
-- SUBSCRIPTIONS
-- ============================================
create table public.subscriptions (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  plan text not null default 'free' check (plan in ('free', 'premium')),
  status text not null default 'active' check (status in ('active', 'canceled', 'past_due', 'trialing')),
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

alter table public.subscriptions enable row level security;

create policy "Users can view their own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);

create policy "Admins can view all subscriptions"
  on public.subscriptions for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================
-- TAROT READINGS
-- ============================================
create table public.tarot_readings (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  category text not null check (category in ('love', 'career', 'spirituality', 'financial', 'daily')),
  question text,
  cards jsonb not null default '[]'::jsonb,
  interpretation text not null default '',
  is_premium boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.tarot_readings enable row level security;

create policy "Users can view their own readings"
  on public.tarot_readings for select
  using (auth.uid() = user_id);

create policy "Users can insert their own readings"
  on public.tarot_readings for insert
  with check (auth.uid() = user_id);

create policy "Admins can view all readings"
  on public.tarot_readings for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Index for querying user readings efficiently
create index idx_tarot_readings_user_id on public.tarot_readings(user_id);
create index idx_tarot_readings_created_at on public.tarot_readings(created_at desc);

-- ============================================
-- JOURNAL ENTRIES
-- ============================================
create table public.journal_entries (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  content text not null,
  linked_reading_id uuid references public.tarot_readings(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.journal_entries enable row level security;

create policy "Users can view their own journal entries"
  on public.journal_entries for select
  using (auth.uid() = user_id);

create policy "Users can insert their own journal entries"
  on public.journal_entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own journal entries"
  on public.journal_entries for update
  using (auth.uid() = user_id);

create policy "Users can delete their own journal entries"
  on public.journal_entries for delete
  using (auth.uid() = user_id);

create index idx_journal_entries_user_id on public.journal_entries(user_id);

-- ============================================
-- ADMIN METRICS
-- ============================================
create table public.admin_metrics (
  id uuid not null default uuid_generate_v4() primary key,
  metric_key text not null,
  metric_value numeric not null default 0,
  created_at timestamptz not null default now()
);

alter table public.admin_metrics enable row level security;

create policy "Only admins can view metrics"
  on public.admin_metrics for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Only admins can insert metrics"
  on public.admin_metrics for insert
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================
-- FUNCTIONS
-- ============================================

-- Auto-create profile and free subscription on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );

  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active');

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at timestamp
create or replace function public.update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger update_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.update_updated_at();

create trigger update_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute procedure public.update_updated_at();

create trigger update_journal_entries_updated_at
  before update on public.journal_entries
  for each row execute procedure public.update_updated_at();
