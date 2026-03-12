-- Kör i Supabase: SQL Editor → New query → klistra in och kör
-- Skapar tabellen "rsvp" för att lagra svar från inbjudan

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

-- RLS: tillåt anonym insert (alla som har anon-nyckeln kan skicka RSVP)
alter table public.rsvp enable row level security;

create policy "Allow anonymous insert"
  on public.rsvp for insert
  to anon
  with check (true);

-- Om du vill att bara inloggade användare ska kunna läsa (valfritt)
-- create policy "Allow authenticated read"
--   on public.rsvp for select
--   to authenticated
--   using (true);
