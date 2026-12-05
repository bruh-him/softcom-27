// Supabase sign-in. The two values come from the build environment, never from the repository.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Without the values the app opens with no sign-in, as before. */
export const authConfigured = Boolean(url && key);

// The session lives in sessionStorage, so closing the app or the website signs out.
// The one-time code for Google and emailed links stays in localStorage, because an emailed link opens a new tab.
const area = (name: string) => (name.endsWith('code-verifier') ? localStorage : sessionStorage);
const storage = {
  getItem: (name: string) => area(name).getItem(name),
  setItem: (name: string, value: string) => area(name).setItem(name, value),
  removeItem: (name: string) => area(name).removeItem(name),
};

let client: SupabaseClient | null = null;
export const supabase = () => (client ??= createClient(url!, key!, { auth: { flowType: 'pkce', storage, experimental: { passkey: true } } }));
