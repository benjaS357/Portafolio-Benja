import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  console.info(
    'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY no configuradas en .env — ' +
    'usando datos locales de src/data/.'
  )
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        // El panel entra con VITE_ADMIN_PASSWORD, no con Supabase Auth: no hay
        // sesion que refrescar. Sin esto el cliente reintenta el refresh_token en
        // bucle (cada vez que la pestaña vuelve al frente) y llena la consola de
        // ERR_NAME_NOT_RESOLVED, tapando los avisos que si importan.
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false
      }
    })
  : null
