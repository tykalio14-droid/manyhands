/* MANYHANDS — Supabase client.
   SUPABASE_URL and SUPABASE_ANON_KEY are not secrets — they're the public
   client config. Real access control is enforced by Postgres Row Level
   Security (see supabase/schema.sql), not by hiding these values. */

const SUPABASE_URL = "https://nfvjmnxcfykjvltflwsy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_4wdQa_xU4WGj_mwKpeKgLQ_Em1gERni";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
