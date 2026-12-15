-- הרץ את הקובץ הזה פעם אחת ב-Supabase: SQL Editor > New query > הדבק > Run
-- הוא יוצר את הטבלאות ומפעיל הרשאות (RLS) כך שכל משתמש רואה רק את המידע שלו.

-- 1) פניות מטופס "צור קשר" (גם אורחים יכולים לשלוח, אף אחד מבחוץ לא יכול לקרוא)
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (phone ~ '^[0-9+() -]{9,20}$'),
  business text check (char_length(business) <= 80),
  message text check (char_length(message) <= 1000)
);
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;
grant insert (name, phone, business, message) on public.messages to anon, authenticated;
drop policy if exists "anyone can send" on public.messages;
create policy "anyone can send" on public.messages for insert to anon, authenticated with check (true);
-- אין מדיניות select/update/delete: רק אתה (מלוח הבקרה של Supabase) רואה את הפניות.

-- 2) בקשות לאתר מהאזור האישי (כל משתמש רואה רק את שלו)
create table if not exists public.project_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  business text not null check (char_length(business) between 2 and 80),
  details text not null check (char_length(details) between 5 and 1000),
  status text not null default 'new' check (status in ('new','in_progress','done'))
);
alter table public.project_requests enable row level security;
revoke all on public.project_requests from anon, authenticated;
grant select on public.project_requests to authenticated;
grant insert (business, details) on public.project_requests to authenticated;
drop policy if exists "own requests: read" on public.project_requests;
create policy "own requests: read" on public.project_requests for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "own requests: create" on public.project_requests;
create policy "own requests: create" on public.project_requests for insert to authenticated with check (user_id = (select auth.uid()));
-- את הסטטוס (new / in_progress / done) אתה משנה מלוח הבקרה, משתמשים לא יכולים לשנות אותו.
