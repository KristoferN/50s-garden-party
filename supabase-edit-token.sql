-- Edit response via link in confirmation email (no subpages – same page with ?token=...)
-- Run in Supabase: SQL Editor → New query → paste and run

-- Column for unique edit link (new rows get token on insert)
alter table public.rsvp
  add column if not exists edit_token text unique;

-- Existing rows can get a token on next update or stay null (then not editable)
create unique index if not exists rsvp_edit_token_key on public.rsvp (edit_token) where edit_token is not null;

-- RPC: fetch one response by token (anon only gets this row)
create or replace function public.get_rsvp_by_token(token text)
returns setof public.rsvp
language sql
security definer
set search_path = public
as $$
  select * from public.rsvp where edit_token = token limit 1;
$$;

grant execute on function public.get_rsvp_by_token(text) to anon;

-- RPC: update one response by token and return number of updated rows (0 = no match, 1 = ok)
create or replace function public.update_rsvp_by_token(
  p_token text,
  p_attendance text,
  p_number_of_people int,
  p_names jsonb,
  p_greeting text,
  p_email text,
  p_submitted_at timestamptz
)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_count int;
begin
  update public.rsvp
  set
    attendance = p_attendance,
    "numberOfPeople" = p_number_of_people,
    names = p_names,
    greeting = p_greeting,
    email = p_email,
    "submittedAt" = p_submitted_at
  where edit_token = p_token;
  get diagnostics updated_count = row_count;
  return updated_count;
end;
$$;

grant execute on function public.update_rsvp_by_token(text, text, int, jsonb, text, text, timestamptz) to anon;

-- RLS: anon may update rows that have edit_token (they can only match their own via .eq('edit_token', token))
create policy "Allow anonymous update by edit_token"
  on public.rsvp for update
  to anon
  using (edit_token is not null)
  with check (edit_token is not null);
