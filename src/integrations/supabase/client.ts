
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Use hardcoded values for now since we already know them from the codebase
const SUPABASE_URL = 'https://xqnfoxqcfdqtoiakofad.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxbmZveHFjZmRxdG9pYWtvZmFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDYxOTM0NjMsImV4cCI6MjA2MTc2OTQ2M30.eLAnoP2gYVWDKDfIVg1ZEfg0hy178rJn9AcX8AYe7bQ';

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY);
