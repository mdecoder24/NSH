-- Phase 1 schema: lead tables, gallery, RLS and rate limiting (F-07).
create extension if not exists citext with schema extensions;
set search_path = public, extensions;

create type enquiry_status as enum ('new', 'contacted', 'in_progress', 'closed', 'spam');
create type mentor_status as enum ('new', 'shortlisted', 'onboarded', 'declined');
create type mentoring_mode as enum ('online', 'offline', 'both');
create type partner_type as enum ('school', 'college', 'corporate', 'ngo', 'investor', 'government', 'other');
create type request_type as enum ('school_program', 'masterclass', 'industry_partner', 'investment', 'other');
create type membership_type as enum ('student', 'professional', 'mentor', 'founder', 'institutional');
create type gallery_category as enum ('school_visit', 'workshop', 'masterclass', 'mentorship', 'institutional', 'pilot');

create table enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  organisation text,
  email citext not null,
  phone text not null,
  role text not null,
  interests text[] not null,
  message text not null check (char_length(message) between 10 and 2000),
  source_page text,
  consent boolean not null check (consent),
  status enquiry_status not null default 'new',
  ip_hash text
);

create table mentor_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email citext not null,
  phone text not null,
  linkedin_url text,
  "current_role" text not null,
  organisation text,
  expertise text[] not null,
  experience_years int not null check (experience_years between 0 and 60),
  mentoring_mode mentoring_mode not null,
  city text not null,
  bio text not null,
  consent boolean not null check (consent),
  status mentor_status not null default 'new',
  ip_hash text
);

create table partner_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  org_name text not null,
  contact_name text not null,
  email citext not null,
  phone text not null,
  partner_type partner_type not null,
  request_type request_type not null,
  city text not null,
  message text not null check (char_length(message) between 10 and 2000),
  consent boolean not null check (consent),
  status enquiry_status not null default 'new',
  ip_hash text
);

create table membership_interest (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email citext not null,
  phone text not null,
  membership_type membership_type not null,
  profession text not null,
  city text not null,
  interests text[] not null default '{}',
  message text,
  consent boolean not null check (consent),
  status enquiry_status not null default 'new',
  ip_hash text
);

create table gallery_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  location text,
  event_date date,
  description text,
  image_path text not null,
  category gallery_category not null,
  featured boolean not null default false,
  sort_order int not null default 0,
  published boolean not null default false,
  minors_consent boolean not null default false
);

create index on enquiries (ip_hash, created_at);
create index on mentor_applications (ip_hash, created_at);
create index on partner_requests (ip_hash, created_at);
create index on membership_interest (ip_hash, created_at);
create index on gallery_items (published, sort_order);

alter table enquiries enable row level security;
alter table mentor_applications enable row level security;
alter table partner_requests enable row level security;
alter table membership_interest enable row level security;
alter table gallery_items enable row level security;

revoke all on enquiries, mentor_applications, partner_requests, membership_interest from anon, authenticated;
revoke all on gallery_items from anon, authenticated;
grant select on gallery_items to anon, authenticated;
grant all on enquiries, mentor_applications, partner_requests, membership_interest, gallery_items to service_role;

create policy "Published gallery items are public" on gallery_items
  for select to anon, authenticated using (published = true);

create function check_rate_limit(p_table text, p_ip_hash text, p_window interval, p_max int)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent int;
begin
  if p_table not in ('enquiries', 'mentor_applications', 'partner_requests', 'membership_interest') then
    raise exception 'Unknown table %', p_table;
  end if;
  execute format('select count(*) from public.%I where ip_hash = $1 and created_at > now() - $2', p_table)
    into recent using p_ip_hash, p_window;
  return recent < p_max;
end;
$$;

-- IP hashes are kept for 30 days (FLOW §7). Schedule daily from the dashboard.
create function purge_ip_hashes()
returns void
language sql
security definer
set search_path = ''
as $$
  update public.enquiries set ip_hash = null where ip_hash is not null and created_at < now() - interval '30 days';
  update public.mentor_applications set ip_hash = null where ip_hash is not null and created_at < now() - interval '30 days';
  update public.partner_requests set ip_hash = null where ip_hash is not null and created_at < now() - interval '30 days';
  update public.membership_interest set ip_hash = null where ip_hash is not null and created_at < now() - interval '30 days';
$$;

revoke execute on function check_rate_limit(text, text, interval, int) from public, anon, authenticated;
revoke execute on function purge_ip_hashes() from public, anon, authenticated;
grant execute on function check_rate_limit(text, text, interval, int) to service_role;
grant execute on function purge_ip_hashes() to service_role;

insert into storage.buckets (id, name, public) values ('activities', 'activities', true)
on conflict (id) do nothing;
