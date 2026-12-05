-- ManyHands — Phase 1 schema
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query).

create table campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id),
  slug text unique not null,
  title text not null,
  category text not null,
  category_label text not null,
  location text,
  icon text,
  goal numeric not null,
  raised numeric not null default 0,
  donors integer not null default 0,
  organizer text,
  relation text,
  summary text,
  story text,
  status text not null default 'pending_review', -- pending_review | live | closed
  created_at timestamptz not null default now()
);

alter table campaigns enable row level security;

create policy "Public can read live campaigns"
  on campaigns for select using (status = 'live');

create policy "Owners can read their own campaigns"
  on campaigns for select using (auth.uid() = owner_id);

create policy "Authenticated users can create their own campaigns"
  on campaigns for insert with check (auth.uid() = owner_id);

create policy "Owners can update their own campaigns"
  on campaigns for update using (auth.uid() = owner_id);
