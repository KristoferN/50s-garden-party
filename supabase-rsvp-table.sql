-- Run in Supabase: SQL Editor → New query → paste and run
-- Creates the "rsvp" table to store responses from the invite

create table if not exists public.rsvp (
  id uuid primary key default gen_random_uuid(),
  attendance text not null check (attendance in ('yes', 'maybe', 'no')),
  "numberOfPeople" int not null default 1,
  names jsonb not null default '[]',
  greeting text not null default '',
  email text not null,
  "submittedAt" timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- RLS: allow anonymous insert (anyone with the anon key can submit RSVP)
alter table public.rsvp enable row level security;

create policy "Allow anonymous insert"
  on public.rsvp for insert
  to anon
  with check (true);

-- If you want only authenticated users to read (optional)
-- create policy "Allow authenticated read"
--   on public.rsvp for select
--   to authenticated
--   using (true);
