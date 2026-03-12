-- Redigera anmälan via länk i bekräftelsemailet (inga undersidor – samma sida med ?token=...)
-- Kör i Supabase: SQL Editor → New query → klistra in och kör

-- Kolumn för unik redigeringslänk (ny rader får token vid insert)
alter table public.rsvp
  add column if not exists edit_token text unique;

-- Befintliga rader kan få token vid nästa update eller lämnas null (då inte redigerbara)
create unique index if not exists rsvp_edit_token_key on public.rsvp (edit_token) where edit_token is not null;

-- RPC: hämta en anmälan via token (anon får bara denna rad)
create or replace function public.get_rsvp_by_token(token text)
returns setof public.rsvp
language sql
security definer
set search_path = public
as $$
  select * from public.rsvp where edit_token = token limit 1;
$$;

grant execute on function public.get_rsvp_by_token(text) to anon;

-- RPC: uppdatera en anmälan via token och returnera antal uppdaterade rader (0 = ingen träff, 1 = ok)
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

-- RLS: anon får uppdatera rader som har edit_token (de kan bara träffa sin egen via .eq('edit_token', token))
create policy "Allow anonymous update by edit_token"
  on public.rsvp for update
  to anon
  using (edit_token is not null)
  with check (edit_token is not null);
