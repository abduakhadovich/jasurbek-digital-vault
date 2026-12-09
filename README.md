# Jasurbek Digital Vault

Kiberxavfsizlik va server administratsiyasi bo'yicha portfolio sayti (React + Vite + Tailwind).
Admin panel **Supabase Auth** orqali himoyalangan: parol saytning kodida saqlanmaydi,
ma'lumotlarni esa Supabase'dagi **Row Level Security (RLS)** qoidalari himoya qiladi.

## Ishga tushirish

```sh
npm install
cp .env.example .env   # qiymatlarni to'ldiring (pastga qarang)
npm run dev            # http://localhost:8080
```

`npm test` — testlar, `npm run build` — production build.

## Admin panelni sozlash (bir martalik)

1. [supabase.com](https://supabase.com) da bepul loyiha yarating.
2. **SQL Editor** → `supabase/migrations/0001_admin_auth.sql` faylini to'liq nusxalab **Run** bosing.
   Bu `admins`, `site_settings`, `projects` jadvallarini va RLS qoidalarini yaratadi.
3. **Authentication → Users → Add user**: email va kuchli parol bilan admin foydalanuvchi yarating.
4. SQL Editor'da o'zingizni admin qiling:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'SIZNING@EMAIL.COM';
   ```
5. **Authentication → Sign In / Providers** → *Allow new users to sign up* ni **o'chiring**.
6. **Project Settings → API** dan `Project URL` va `anon` kalitni `.env` ga yozing:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
   Sayt joylashtirilgan hostingda ham shu ikki o'zgaruvchini kiriting.

> `anon` kalit brauzerga ochiq bo'lishi normal: yozish huquqini RLS faqat `admins`
> jadvalidagi foydalanuvchiga beradi. `service_role` kalitini hech qachon frontendga qo'ymang.

Supabase sozlanmagan bo'lsa ham sayt ishlaydi: sahifalar standart ma'lumotlarni ko'rsatadi,
`/admin` esa "sozlanmagan" xabarini chiqaradi.

## Xavfsizlik

- Login Supabase Auth orqali (parol bcrypt bilan serverda, so'rovlar soni cheklangan).
- Admin huquqi serverdagi `is_admin()` funksiyasi va RLS bilan tekshiriladi, brauzerda emas.
- Adminlar ro'yxatini faqat SQL Editor orqali o'zgartirish mumkin.
