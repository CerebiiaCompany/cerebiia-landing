import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function isOpaqueKey(value: string) {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}

/** Cliente público del servidor: usa la llave publicable, respeta RLS. */
export function createPublicServerClient(): SupabaseClient<Database> {
  const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    throw new Error("Faltan variables de entorno de Lovable Cloud.");
  }

  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (isOpaqueKey(key) && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

/** Verifica que el usuario autenticado pueda ver el panel interno. */
export async function assertStaff(supabase: SupabaseClient<Database>, userId: string) {
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .in("role", ["admin", "staff"])
    .limit(1);

  if (!data || data.length === 0) {
    throw new Error("No tiene permisos para ver el panel interno.");
  }
}

// Límite de peticiones por IP en memoria (protección anti-spam en servidor)
const IP_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const IP_MAX_REQUESTS = 5;
const IP_MIN_INTERVAL_MS = 25_000; // 25 segundos entre envíos de la misma IP
const ipHits = new Map<string, number[]>();

export function assertIpRateLimit(request: Request | undefined) {
  if (!request) return;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip =
    request.headers.get("cf-connecting-ip")?.trim() ||
    forwarded ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown";

  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < IP_WINDOW_MS);

  const last = recent[recent.length - 1];
  if (last && now - last < IP_MIN_INTERVAL_MS) {
    throw new Error("Demasiadas solicitudes seguidas. Espere unos segundos e intente de nuevo.");
  }
  if (recent.length >= IP_MAX_REQUESTS) {
    throw new Error("Límite temporal de solicitudes alcanzado. Intente más tarde o use WhatsApp.");
  }

  recent.push(now);
  ipHits.set(ip, recent);

  // Limpieza defensiva si el mapa crece demasiado
  if (ipHits.size > 1000) {
    for (const [key, times] of ipHits) {
      if (times.every((t) => now - t >= IP_WINDOW_MS)) ipHits.delete(key);
    }
  }
}
