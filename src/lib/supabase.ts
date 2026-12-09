import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * Supabase mijozi. URL va anon kalit .env faylidan olinadi.
 * Anon kalit ochiq bo'lishi mumkin: ma'lumotlarni RLS qoidalari himoya qiladi.
 * Hech qachon service_role kalitini bu yerga qo'ymang.
 */
export const supabase: SupabaseClient | null =
  url && anonKey
    ? createClient(url, anonKey, {
        auth: { persistSession: true, autoRefreshToken: true },
      })
    : null;

export const isSupabaseConfigured = supabase !== null;
