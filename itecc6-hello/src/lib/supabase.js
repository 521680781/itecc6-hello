import { createClient } from '@supabase/supabase-js'
const supabaseURL = 'https://vagjwhlryzmysseonqfe.supabase.co'
const supabaseKey = 'sb_publishable_9u0ZQ7h3OfyYGUK096y0ag_k5OTEwnV'
export const supabase = createClient (supabaseURL, supabaseKey)