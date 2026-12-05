// Supabase sign-in. The two values come from the build environment, never from the repository.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Without the values the app opens with no sign-in, as before. */
export const authConfigured = Boolean(url && key);

let client: SupabaseClient | null = null;
export const supabase = () => (client ??= createClient(url!, key!, { auth: { flowType: 'pkce' } }));
