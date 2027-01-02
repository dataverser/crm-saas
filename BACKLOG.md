# crm-saas backlog

Small, self-contained tasks for the daily agent. Pick the **first unchecked** item, finish it
completely (build + lint must pass), then tick it off with the date.

- [x] Fix the app entry: make `src/App.tsx` the real router with the auth guard (`RequireAuth`, `Layout`, `/auth` route), move the current contents of `src/pages/Auth.tsx` into their proper files, fix broken imports and file casing, delete leftover duplicate stubs, and get `npm run build` + `npm run lint` green. (done 2027-01-01)
- [x] Implement a real `Auth` page (`src/pages/Auth.tsx`): email + password sign in / sign up with Supabase, loading state, error messages, redirect to `/` when a session exists. (done 2027-01-01)
- [x] Add `.env.example` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`), typed `src/vite-env.d.ts`, and make `src/lib/supabase.ts` fail with a clear, documented error when env vars are missing. (done 2027-01-02)
- [x] Move the auth guard into `src/components/RequireAuth.tsx` and redirect back to the originally requested route after login. (done 2027-01-02)
- [ ] Add shared domain types in `src/lib/types.ts` (Contact, Company, Lead, Deal, Task) and pure formatting helpers in `src/lib/format.ts` (INR currency, short dates, initials) with `node --test` unit tests.
- [ ] Add `src/components/DataTable.tsx`: generic typed table with column config, sorting, empty state and loading skeleton.
- [ ] Add `src/components/EmptyState.tsx` and `src/components/ErrorBanner.tsx` and use them on the Dashboard.
- [ ] Implement the Contacts page: list, search box, add-contact form, delete action, loading/empty/error states, persisted to Supabase `contacts` table.
- [ ] Implement the Companies page: list, search, add-company form, persisted to Supabase `companies` table.
- [ ] Implement the Leads page: list with status filter (new / contacted / qualified / lost) and inline status change.
- [ ] Implement the Deals page: pipeline grouped by stage with per-stage totals and a total deal value.
- [ ] Implement the Tasks page: list, add task with due date, toggle done, persisted to Supabase `tasks` table.
- [ ] Add `supabase/schema.sql`: tables for contacts, companies, leads, deals, tasks with foreign keys, timestamps and row-level-security policies scoped to the owning user.
- [ ] Add `src/pages/NotFound.tsx` and a catch-all `*` route.
- [ ] Make the sidebar responsive: collapsible mobile navigation with an accessible toggle button and `aria-current` active links.
- [ ] Replace the Vite boilerplate `README.md` with real project docs: what Nexora is, stack, setup, env vars, Supabase schema steps, scripts.
- [ ] Add a `src/lib/supabase.ts` repository layer: `listContacts()`, `createContact()`, `deleteContact()` with error handling, used by the Contacts page.
- [ ] Add a lightweight toast/notification context (`src/components/Toast.tsx`) for success/error feedback and wire it to form submissions.
- [ ] Add a `src/hooks/useSupabaseQuery.ts` hook with loading/error/refetch state and use it on one page.
- [ ] Improve Dashboard: replace hard-coded numbers with live counts from Supabase where available and keep sample values as clearly labelled fallbacks.
- [ ] Add input validation helpers (`src/lib/validate.ts`: email, phone, required fields) with `node --test` unit tests and use them in the Auth page.
- [ ] Add a CI workflow `.github/workflows/ci.yml` that runs `npm ci`, `npm run lint` and `npm run build` on pushes and pull requests.
- [ ] Add keyboard/focus styles and aria labels pass across the sidebar, forms and buttons; verify lint stays clean.
- [ ] Add a `src/lib/csv.ts` export helper (contacts to CSV) with unit tests and an "Export CSV" button on the Contacts page.
