-- =====================================================================
-- Admin panel uchun jadvallar va xavfsizlik (RLS) qoidalari
-- Supabase Dashboard -> SQL Editor ga to'liq nusxalab, "Run" bosing.
-- =====================================================================

-- 1) Adminlar ro'yxati: faqat shu jadvaldagi foydalanuvchilar yoza oladi
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Foydalanuvchi faqat o'zining admin ekanini tekshira oladi
drop policy if exists "admins: read own row" on public.admins;
create policy "admins: read own row" on public.admins
  for select to authenticated
  using (user_id = auth.uid());
-- insert/update/delete siyosati yo'q => mijoz tomondan adminlar ro'yxatini
-- o'zgartirib bo'lmaydi. Admin faqat SQL Editor orqali qo'shiladi.

-- 2) Joriy foydalanuvchi admin-mi?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 3) Sayt sozlamalari (bitta qator)
create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  title text not null,
  description text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "site_settings: public read" on public.site_settings;
create policy "site_settings: public read" on public.site_settings
  for select to anon, authenticated using (true);

drop policy if exists "site_settings: admin update" on public.site_settings;
create policy "site_settings: admin update" on public.site_settings
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

insert into public.site_settings (id, title, description)
values (
  1,
  'Jasurbek Norpulatov',
  'Cyber Security & Server Administration mutaxassisi. Windows Server 2022 muhitida xavfsiz infratuzilma loyihalash va boshqarish.'
)
on conflict (id) do nothing;

-- 4) Loyihalar
create table if not exists public.projects (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 120),
  category text not null default '' check (char_length(category) <= 60),
  description text not null default '' check (char_length(description) <= 1000),
  tags text[] not null default '{}',
  status text not null default 'Completed' check (status in ('Completed', 'Active')),
  icon text not null default 'shield' check (icon in ('shield', 'lock', 'server', 'network')),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "projects: public read" on public.projects;
create policy "projects: public read" on public.projects
  for select to anon, authenticated using (true);

drop policy if exists "projects: admin insert" on public.projects;
create policy "projects: admin insert" on public.projects
  for insert to authenticated with check (public.is_admin());

drop policy if exists "projects: admin update" on public.projects;
create policy "projects: admin update" on public.projects
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "projects: admin delete" on public.projects;
create policy "projects: admin delete" on public.projects
  for delete to authenticated using (public.is_admin());

-- Boshlang'ich loyihalar (jadval bo'sh bo'lsa)
insert into public.projects (title, category, description, tags, status, icon, sort_order)
select * from (values
  ('AD Certificate Services', 'PKI / CA',
   'Active Directory Certificate Services o''rnatish va Enterprise CA konfiguratsiyasi. Sertifikat shablonlarini yaratish va boshqarish.',
   array['AD CS', 'Enterprise CA', 'Certificate Templates'], 'Completed', 'shield', 1),
  ('SSL/TLS Sertifikat Deploy', 'Security',
   'IIS web server uchun SSL sertifikat so''rash, tasdiqlash va bog''lash. HTTPS binding sozlash va HTTP → HTTPS redirect.',
   array['SSL', 'IIS Binding', 'HTTPS', 'TLS 1.3'], 'Completed', 'lock', 2),
  ('IIS Web Server Konfiguratsiya', 'Infrastructure',
   'Windows Server 2022 da IIS web server o''rnatish, sayt yaratish, application pool sozlash va xavfsizlik siyosatlarini qo''llash.',
   array['IIS', 'Windows Server', 'App Pool'], 'Completed', 'server', 3),
  ('Domain va DNS Integratsiya', 'Networking',
   'jasurbek.local domeni uchun DNS zone yaratish, A record qo''shish va Active Directory bilan integratsiya qilish.',
   array['DNS', 'Active Directory', 'Domain'], 'Active', 'network', 4)
) as v(title, category, description, tags, status, icon, sort_order)
where not exists (select 1 from public.projects);

-- 5) Data API ruxsatlari (loyihada "Grant API access automatically"
--    o'chiq bo'lsa ham ishlashi uchun). Qaysi qator kimga ko'rinishini
--    baribir yuqoridagi RLS qoidalari hal qiladi.
grant usage on schema public to anon, authenticated;
grant select on public.site_settings, public.projects to anon, authenticated;
grant update (title, description, updated_at) on public.site_settings to authenticated;
grant insert, update, delete on public.projects to authenticated;
grant select on public.admins to authenticated;

-- =====================================================================
-- 6) O'ZINGIZNI ADMIN QILISH
--    Avval Dashboard -> Authentication -> Users -> "Add user" orqali
--    email + kuchli parol bilan foydalanuvchi yarating, so'ng quyidagini
--    o'z emailingiz bilan ishga tushiring:
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'SIZNING@EMAIL.COM';
-- =====================================================================
