-- TheGrove.com — run once in Supabase → SQL Editor.
-- Public can: read the public view, and call claim/update/delete functions.
-- Public cannot: read emails or edit tokens, or touch the table directly.

create extension if not exists pgcrypto;

create table if not exists public.tents (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  name          text not null check (char_length(name) between 2 and 80),
  host          text not null check (char_length(host) between 2 and 80),
  hometown      text not null check (char_length(hometown) between 2 and 80),
  description   text check (char_length(description) <= 600),
  tier          text not null default 'free' check (tier in ('free','featured','prime')),
  lat           double precision not null check (lat between 34.36 and 34.37),
  lng           double precision not null check (lng between -89.54 and -89.52),
  owner_email   text not null check (owner_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  edit_token    uuid not null default gen_random_uuid(),
  consented_at  timestamptz not null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  removed_at    timestamptz
);
create index if not exists tents_live_idx on public.tents (created_at) where removed_at is null;

alter table public.tents enable row level security;
revoke all on public.tents from anon, authenticated;

-- What the site reads: no email, no token, no removed tents.
create or replace view public.tents_public as
  select id, slug, name, host, hometown, description, tier, lat, lng, created_at, updated_at
  from public.tents where removed_at is null;
grant select on public.tents_public to anon, authenticated;

-- Claim: inserts and hands back the edit token (stored on the claimer's device).
create or replace function public.claim_tent(
  p_slug text, p_name text, p_host text, p_hometown text, p_description text,
  p_tier text, p_lat double precision, p_lng double precision, p_email text, p_consented boolean
) returns uuid language plpgsql security definer set search_path = public as $$
declare v_token uuid;
begin
  if not coalesce(p_consented, false) then raise exception 'consent required'; end if;
  insert into tents (slug, name, host, hometown, description, tier, lat, lng, owner_email, consented_at)
  values (p_slug, p_name, p_host, p_hometown, nullif(p_description,''), coalesce(nullif(p_tier,''),'free'),
          p_lat, p_lng, lower(p_email), now())
  returning edit_token into v_token;
  return v_token;
end $$;

create or replace function public.update_tent(
  p_token uuid, p_name text, p_host text, p_hometown text, p_description text,
  p_tier text, p_lat double precision, p_lng double precision
) returns boolean language plpgsql security definer set search_path = public as $$
begin
  update tents set name=p_name, host=p_host, hometown=p_hometown, description=nullif(p_description,''),
    tier=coalesce(nullif(p_tier,''),'free'), lat=p_lat, lng=p_lng, updated_at=now()
  where edit_token = p_token and removed_at is null;
  return found;
end $$;

create or replace function public.delete_tent(p_token uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update tents set removed_at = now() where edit_token = p_token and removed_at is null;
  return found;
end $$;

revoke all on function public.claim_tent(text,text,text,text,text,text,double precision,double precision,text,boolean) from public;
revoke all on function public.update_tent(uuid,text,text,text,text,text,double precision,double precision) from public;
revoke all on function public.delete_tent(uuid) from public;
grant execute on function public.claim_tent(text,text,text,text,text,text,double precision,double precision,text,boolean) to anon, authenticated;
grant execute on function public.update_tent(uuid,text,text,text,text,text,double precision,double precision) to anon, authenticated;
grant execute on function public.delete_tent(uuid) to anon, authenticated;
