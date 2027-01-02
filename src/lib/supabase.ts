import { createClient } from '@supabase/supabase-js'

/**
 * Validate and return the public Supabase configuration.
 *
 * Nexora talks to Supabase directly from the browser using the *publishable*
 * (anon) key, which is designed to be public. Both values are inlined by Vite
 * at dev/build time from `.env.local` (or `.env`).
 *
 * We fail fast with one actionable error here instead of letting
 * `createClient` throw an opaque "supabaseUrl is required" later. To fix it:
 *   1. Copy `.env.example` to `.env.local`.
 *   2. Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`
 *      from Supabase Dashboard -> Project Settings -> API.
 *   3. Restart the dev server or rebuild.
 */
function getSupabaseConfig(): {
  url: string
  publishableKey: string
} {
  const url = import.meta.env.VITE_SUPABASE_URL
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

  const missing: string[] = []
  if (!url) missing.push('VITE_SUPABASE_URL')
  if (!publishableKey) missing.push('VITE_SUPABASE_PUBLISHABLE_KEY')

  if (missing.length > 0) {
    throw new Error(
      `[Nexora] Missing required environment variable(s): ${missing.join(', ')}. ` +
        'Copy .env.example to .env.local, fill in the Supabase URL and ' +
        'publishable key (Project Settings -> API), then restart the dev server.',
    )
  }

  return { url, publishableKey }
}

const { url, publishableKey } = getSupabaseConfig()

export const supabase = createClient(url, publishableKey)
