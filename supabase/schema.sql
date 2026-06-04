-- Supabase schema for the "准大一30天大学开局训练营" MVP.
-- Run this in Supabase SQL Editor after creating a new project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text,
  phone text,
  role text not null default 'student' check (role in ('student', 'admin'))
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  city text,
  identity text not null,
  student_stage text not null,
  interest text,
  note text,
  lead_kind text not null check (lead_kind in ('free_pack', 'camp_apply', 'general_interest')),
  source text not null check (source in ('home', 'free', 'apply')),
  status text not null default 'new'
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  summary text,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  order_index integer not null default 0
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  summary text,
  order_index integer not null default 0
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'paused', 'completed', 'cancelled')),
  unique (user_id, course_id)
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  content jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'submitted', 'reviewed'))
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

drop trigger if exists submissions_touch_updated_at on public.submissions;
create trigger submissions_touch_updated_at
before update on public.submissions
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin(user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = user_id
      and p.role = 'admin'
  );
$$;

create or replace function public.is_enrolled(user_id uuid, course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.enrollments e
    where e.user_id = user_id
      and e.course_id = course_id
      and e.status in ('active', 'completed')
  );
$$;

alter table public.profiles enable row level security;
alter table public.leads enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.submissions enable row level security;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_admin(auth.uid()));

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
on public.profiles
for insert
to authenticated
with check (id = auth.uid());

drop policy if exists "profiles_update_own_or_admin" on public.profiles;
create policy "profiles_update_own_or_admin"
on public.profiles
for update
to authenticated
using (id = auth.uid() or public.is_admin(auth.uid()))
with check (id = auth.uid() or public.is_admin(auth.uid()));

drop policy if exists "profiles_delete_admin" on public.profiles;
create policy "profiles_delete_admin"
on public.profiles
for delete
to authenticated
using (public.is_admin(auth.uid()));

drop policy if exists "leads_insert_anonymous_or_authenticated" on public.leads;
create policy "leads_insert_anonymous_or_authenticated"
on public.leads
for insert
to anon, authenticated
with check (true);

drop policy if exists "leads_select_admin" on public.leads;
create policy "leads_select_admin"
on public.leads
for select
to authenticated
using (public.is_admin(auth.uid()));

drop policy if exists "leads_update_admin" on public.leads;
create policy "leads_update_admin"
on public.leads
for update
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

drop policy if exists "leads_delete_admin" on public.leads;
create policy "leads_delete_admin"
on public.leads
for delete
to authenticated
using (public.is_admin(auth.uid()));

drop policy if exists "courses_select_enrolled_or_admin" on public.courses;
create policy "courses_select_enrolled_or_admin"
on public.courses
for select
to authenticated
using (public.is_admin(auth.uid()) or public.is_enrolled(auth.uid(), id));

drop policy if exists "courses_manage_admin" on public.courses;
create policy "courses_manage_admin"
on public.courses
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

drop policy if exists "lessons_select_enrolled_or_admin" on public.lessons;
create policy "lessons_select_enrolled_or_admin"
on public.lessons
for select
to authenticated
using (public.is_admin(auth.uid()) or public.is_enrolled(auth.uid(), course_id));

drop policy if exists "lessons_manage_admin" on public.lessons;
create policy "lessons_manage_admin"
on public.lessons
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

drop policy if exists "enrollments_select_own_or_admin" on public.enrollments;
create policy "enrollments_select_own_or_admin"
on public.enrollments
for select
to authenticated
using (user_id = auth.uid() or public.is_admin(auth.uid()));

drop policy if exists "enrollments_manage_admin" on public.enrollments;
create policy "enrollments_manage_admin"
on public.enrollments
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

drop policy if exists "submissions_select_own_or_admin" on public.submissions;
create policy "submissions_select_own_or_admin"
on public.submissions
for select
to authenticated
using (user_id = auth.uid() or public.is_admin(auth.uid()));

drop policy if exists "submissions_insert_own_enrolled" on public.submissions;
create policy "submissions_insert_own_enrolled"
on public.submissions
for insert
to authenticated
with check (
  user_id = auth.uid()
  and exists (
    select 1
    from public.lessons l
    where l.id = lesson_id
      and public.is_enrolled(auth.uid(), l.course_id)
  )
);

drop policy if exists "submissions_update_own_or_admin" on public.submissions;
create policy "submissions_update_own_or_admin"
on public.submissions
for update
to authenticated
using (user_id = auth.uid() or public.is_admin(auth.uid()))
with check (user_id = auth.uid() or public.is_admin(auth.uid()));

drop policy if exists "submissions_delete_admin" on public.submissions;
create policy "submissions_delete_admin"
on public.submissions
for delete
to authenticated
using (public.is_admin(auth.uid()));

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_kind_status_idx on public.leads (lead_kind, status);
create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists lessons_course_idx on public.lessons (course_id, order_index);
create index if not exists enrollments_user_idx on public.enrollments (user_id);
create index if not exists enrollments_course_idx on public.enrollments (course_id);
create index if not exists submissions_user_idx on public.submissions (user_id);

insert into public.courses (title, summary, status, order_index)
values (
  '准大一30天大学开局训练营',
  '大学认知转换、表达力训练、AI工具使用与大学机会地图。',
  'active',
  1
)
on conflict do nothing;
