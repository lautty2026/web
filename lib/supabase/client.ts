import { createBrowserClient } from "@supabase/ssr";

/**
 * Devuelve un cliente de Supabase, o null si las variables de entorno no están
 * configuradas. Esto permite que el juego funcione perfectamente sin cuenta
 * (guardando sólo en localStorage) y que Supabase sea un extra, no un requisito.
 */
export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createBrowserClient(url, anonKey);
}

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
