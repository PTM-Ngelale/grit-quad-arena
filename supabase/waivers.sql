-- Signed waivers from the /waiver page. Run once in the Supabase SQL editor.
-- Only the server (service-role key) reads or writes this table.

create table if not exists public.waivers (
  id               uuid primary key default gen_random_uuid(),
  age_category     text not null check (age_category in ('adult', 'minor')),
  -- Adult: the rider. Minor: the parent/guardian who signed.
  signer_name      text not null,
  phone            text not null,
  email            text,
  participant_name text,
  participant_age  integer check (participant_age between 1 and 17),
  -- The exact wording shown when they signed.
  waiver_title     text not null,
  waiver_text      text not null,
  waiver_version   text not null,
  signed_at        timestamptz not null default now(),
  ip_address       text,
  user_agent       text,
  created_at       timestamptz not null default now()
);

create index if not exists waivers_signed_at_idx on public.waivers (signed_at desc);
create index if not exists waivers_phone_idx on public.waivers (phone);

-- Row level security on with no policies: the public anon key can't read or
-- write signed waivers. The service-role key the site uses bypasses RLS.
alter table public.waivers enable row level security;
