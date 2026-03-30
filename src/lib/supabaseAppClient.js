import { createClient } from '@supabase/supabase-js'

/** @type {ReturnType<typeof createClient> | null} */
let appClient = null

/**
 * Ein gemeinsames Supabase-Client für Realtime + Arena-Bestenliste (gleiche Anon-Keys).
 * @returns {ReturnType<typeof createClient> | null}
 */
export function getSupabaseAppClient() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (typeof url !== 'string' || url.length === 0 || typeof key !== 'string' || key.length === 0) {
    return null
  }
  if (!appClient) {
    appClient = createClient(url, key)
  }
  return appClient
}
