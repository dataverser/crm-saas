/// <reference types="vite/client" />

// Typed access to the custom Vite environment variables used by Nexora.
// Keep these names in sync with `.env.example` and `src/lib/supabase.ts`.
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
