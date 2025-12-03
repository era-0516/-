import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'YOUR_SUPABASE_URL' // SupabaseのURL
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY' // SupabaseのAPIキー

export const supabase = createClient(supabaseUrl, supabaseAnonKey)