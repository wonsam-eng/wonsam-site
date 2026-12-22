-- 원샘영어 학습실: 학생 가입 정보 표
-- Supabase > SQL Editor 에 통째로 붙여 넣고 Run 을 한 번 누르면 됩니다.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  login_id text unique not null,
  name text not null,
  school text not null,
  phone text not null,
  parent_phone text not null,
  role text not null default 'student' check (role in ('student','admin')),
  status text not null default 'pending' check (status in ('pending','approved','stopped')),
  agreed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 가입하면 입력한 정보로 자동으로 한 줄이 생깁니다. 처음 상태는 '승인 대기'입니다.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, login_id, name, school, phone, parent_phone)
  values (
    new.id,
    split_part(new.email, '@', 1),
    coalesce(new.raw_user_meta_data->>'name', ''),
    coalesce(new.raw_user_meta_data->>'school', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'parent_phone', '')
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 원장님 계정인지 확인
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 보안 규칙: 학생은 자기 정보만 보고, 원장님은 전체를 보고 승인할 수 있습니다.
alter table public.profiles enable row level security;
drop policy if exists "own row" on public.profiles;
create policy "own row" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "admin update" on public.profiles;
create policy "admin update" on public.profiles for update using (public.is_admin());

-- 아이디 중복 확인용(다른 학생 정보는 보여 주지 않고 있다/없다만 알려 줌)
create or replace function public.login_id_taken(p text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where login_id = lower(p));
$$;
grant execute on function public.login_id_taken(text) to anon, authenticated;
