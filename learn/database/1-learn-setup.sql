-- =====================================================================
-- PHANTOMIRE LEARN: run once in the main Phantomire project
-- Supabase > SQL Editor > paste everything > Run
--
-- PART 1  makes you the only admin
-- PART 2  adds the student tables beside your existing ones
--
-- It deletes nothing and changes no saved data. It runs as one piece:
-- if any line fails, nothing at all is changed.
-- =====================================================================
begin;

-- ---------------------------------------------------------------------
-- PART 1: only people on the admin list are admins
-- Before this, ANY logged-in person counted as an admin.
-- ---------------------------------------------------------------------
create schema if not exists private;

create table if not exists private.admins (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

-- Puts the one existing login (yours) on the list. Stops if there is not exactly one.
do $$
begin
  if not exists (select 1 from private.admins) then
    if (select count(*) from auth.users) <> 1 then
      raise exception 'Expected exactly 1 login but found %. Nothing was changed. Tell Claude.', (select count(*) from auth.users);
    end if;
    insert into private.admins (user_id) select id from auth.users;
  end if;
end $$;

create or replace function private.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from private.admins where user_id = (select auth.uid())) $$;

revoke all on schema private from public;
revoke all on all tables in schema private from public, anon, authenticated;
revoke all on function private.is_admin() from public;
grant usage on schema private to anon, authenticated;
grant execute on function private.is_admin() to anon, authenticated;

-- The same rules as before, now checking the admin list
alter policy "admin access" on public.form_payments using ((select private.is_admin()));
alter policy "admin access" on public.events        using ((select private.is_admin()));
alter policy "admin access" on public.courses       using ((select private.is_admin()));
alter policy "admin read buy" on public.buy_requests using ((select private.is_admin()));
alter policy "Admin can manage training_requests"   on public.training_requests using ((select private.is_admin()));
alter policy "Admin can view all training requests" on public.training_requests using ((select private.is_admin()));
alter policy "Admins manage ambassadors" on public.ambassadors
  using ((select private.is_admin())) with check ((select private.is_admin()));
alter policy "Public can read published ambassadors" on public.ambassadors
  using (published or (select private.is_admin()));

-- "settings" had no rules at all. Only the admin page uses it.
alter table public.settings enable row level security;
drop policy if exists "Admins manage settings" on public.settings;
create policy "Admins manage settings" on public.settings
  for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

-- Until now anyone on the internet could upload files to course-images
alter policy "Temporary allow all uploads to course-images" on storage.objects
  with check (bucket_id = 'course-images' and (select private.is_admin()));

-- ---------------------------------------------------------------------
-- PART 2: student accounts and progress
-- ---------------------------------------------------------------------
create table public.learn_students (
  id               uuid primary key references auth.users (id) on delete cascade,
  created_at       timestamptz not null default now(),
  full_name        text not null check (char_length(full_name) between 2 and 80),
  whatsapp         text not null unique check (whatsapp ~ '^[1-9][0-9]{9,14}$'),
  email            text not null,
  campus           text check (char_length(campus) <= 80),
  interested_in    text check (char_length(interested_in) <= 40),
  wants_live_class boolean not null default false,
  ambassador_code  text check (char_length(ambassador_code) <= 30),
  agreed_at        timestamptz not null default now()
);

create table public.learn_progress (
  student_id uuid not null default auth.uid() references public.learn_students (id) on delete cascade,
  lesson_id  text not null check (lesson_id ~ '^[a-z0-9-]+/[a-z0-9-]+$' and char_length(lesson_id) <= 100),
  attempts   int not null default 1 check (attempts between 1 and 9999),
  passed_at  timestamptz not null default now(),
  primary key (student_id, lesson_id)
);

-- Used only to slow down robots
create table public.learn_signup_attempts (
  id         bigint generated always as identity primary key,
  ip_hash    text not null,
  created_at timestamptz not null default now()
);
create index learn_signup_attempts_recent on public.learn_signup_attempts (ip_hash, created_at);

alter table public.learn_students enable row level security;
alter table public.learn_progress enable row level security;
alter table public.learn_signup_attempts enable row level security;

revoke all on public.learn_students, public.learn_progress, public.learn_signup_attempts from anon, authenticated;
grant all on public.learn_students, public.learn_progress, public.learn_signup_attempts to service_role;

-- A student sees only their own details, and may change only these three. You see everyone.
grant select on public.learn_students, public.learn_progress to authenticated;
grant update (campus, interested_in, wants_live_class) on public.learn_students to authenticated;
grant insert (lesson_id, attempts) on public.learn_progress to authenticated;

create policy "Read own details, admins read all" on public.learn_students
  for select to authenticated using ((select auth.uid()) = id or (select private.is_admin()));
create policy "Update own details" on public.learn_students
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "Read own progress, admins read all" on public.learn_progress
  for select to authenticated using ((select auth.uid()) = student_id or (select private.is_admin()));
create policy "Add own progress" on public.learn_progress
  for insert to authenticated with check ((select auth.uid()) = student_id);

commit;

-- The result should say: admins 1, student_tables 3
select (select count(*) from private.admins) as admins,
       (select count(*) from information_schema.tables where table_schema = 'public' and table_name like 'learn\_%') as student_tables;
