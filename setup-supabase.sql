-- Run in your own Supabase SQL Editor. No secret keys in the web application.
create table if not exists public.wordtrail_events (
 id uuid primary key,
 owner_id uuid not null references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<8192 and payload->>'id'=id::text),
 created_at timestamptz not null default now()
);
create index if not exists wordtrail_events_owner_id_idx on public.wordtrail_events(owner_id,id);
create table if not exists public.wordtrail_family (
 parent_id uuid primary key references auth.users(id) on delete cascade,
 student_id uuid not null references auth.users(id) on delete cascade,
 check(parent_id<>student_id)
);
alter table public.wordtrail_events enable row level security;
alter table public.wordtrail_family enable row level security;
revoke all on public.wordtrail_events, public.wordtrail_family from anon, authenticated;
grant select, insert on public.wordtrail_events to authenticated;
grant select on public.wordtrail_family to authenticated;
drop policy if exists wordtrail_family_read on public.wordtrail_family;
create policy wordtrail_family_read on public.wordtrail_family for select to authenticated using (parent_id=(select auth.uid()));
drop policy if exists wordtrail_events_read on public.wordtrail_events;
create policy wordtrail_events_read on public.wordtrail_events for select to authenticated using (owner_id=(select auth.uid()) or exists(select 1 from public.wordtrail_family f where f.parent_id=(select auth.uid()) and f.student_id=owner_id));
drop policy if exists wordtrail_events_insert on public.wordtrail_events;
create policy wordtrail_events_insert on public.wordtrail_events for insert to authenticated with check (owner_id=(select auth.uid()) and not exists(select 1 from public.wordtrail_family f where f.parent_id=(select auth.uid())));
-- After creating student and parent in Authentication > Users, link them:
-- insert into public.wordtrail_family(parent_id,student_id) values ('PARENT_UUID','STUDENT_UUID');
