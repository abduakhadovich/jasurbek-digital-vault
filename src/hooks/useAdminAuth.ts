import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export type AuthState = "loading" | "signed-out" | "not-admin" | "admin";

async function checkIsAdmin(): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase.rpc("is_admin");
  if (error) return false;
  return data === true;
}

/**
 * Supabase Auth sessiyasini kuzatadi va foydalanuvchi `admins` jadvalida
 * bor-yo'qligini serverdan tekshiradi. Parol hech qachon kodda saqlanmaydi.
 */
export function useAdminAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [state, setState] = useState<AuthState>(supabase ? "loading" : "signed-out");

  const resolve = useCallback(async (next: Session | null) => {
    setSession(next);
    if (!next) {
      setState("signed-out");
      return;
    }
    setState((await checkIsAdmin()) ? "admin" : "not-admin");
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) void resolve(data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      // Supabase tavsiyasi: callback ichida boshqa so'rovni darhol chaqirmaslik
      setTimeout(() => {
        if (active) void resolve(next);
      }, 0);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [resolve]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) throw new Error("Supabase sozlanmagan");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  return { session, state, signIn, signOut };
}
