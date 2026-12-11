create table public.craft_partner_registrations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  specialization text not null,
  specialization_tags text[] not null,
  consent boolean not null check (consent = true),
  created_at timestamptz not null default now(),

  constraint craft_name_length check (char_length(name) between 2 and 120),
  constraint craft_contact_length check (char_length(contact_person) between 2 and 120),
  constraint craft_specialization_length check (char_length(specialization) between 2 and 200),
  constraint craft_tags_count check (cardinality(specialization_tags) between 1 and 10),
  constraint craft_tags_format check (
    array_position(specialization_tags, null) is null
    and array_to_string(specialization_tags, ',') ~ '^[a-z0-9]+(-[a-z0-9]+)*(,[a-z0-9]+(-[a-z0-9]+)*)*$'
    and array_to_string(specialization_tags, ',') !~ '(^|,)[a-z0-9](,|$)'
    and array_to_string(specialization_tags, ',') !~ '(^|,)[a-z0-9-]{41,}(,|$)'
  )
);

create unique index craft_partner_registrations_email_key
  on public.craft_partner_registrations (lower(email));

alter table public.craft_partner_registrations enable row level security;
