create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('designer', 'family')),
  full_name text not null,
  whatsapp text not null,
  email text not null,
  state text not null,
  city text not null,
  specialization text,
  home_description text,
  consent boolean not null check (consent = true),
  created_at timestamptz not null default now(),
  constraint waitlist_specialization_format check (
    specialization is null
    or (
      specialization ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
      and char_length(specialization) between 2 and 60
    )
  ),
  constraint waitlist_home_description_length check (
    home_description is null or char_length(home_description) <= 1000
  ),
  constraint waitlist_type_fields check (
    (
      type = 'designer'
      and specialization is not null
      and home_description is null
    )
    or (type = 'family' and specialization is null)
  )
);

create unique index waitlist_signups_email_key
  on public.waitlist_signups (lower(email));

create table public.partner_requests (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  partnership_type text not null,
  created_at timestamptz not null default now()
);

alter table public.waitlist_signups enable row level security;
alter table public.partner_requests enable row level security;
