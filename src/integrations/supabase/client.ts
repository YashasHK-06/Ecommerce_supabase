import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// We are hardcoding these just to test if the connection works
// UPDATE THIS LINE 👇
const SUPABASE_URL = "https://iywtpsczilzwqznjrwbf.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml5d3Rwc2N6aWx6d3F6bmpyd2JmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTg0MjUsImV4cCI6MjA3OTI5NDQyNX0.m9t4AcvUPB3Pc_g-SXL1KTN4LUkkX_FJjd7xVZJ3z7s";
console.log("⚠️ USING HARDCODED KEYS ⚠️");
console.log("URL:", SUPABASE_URL);
console.log("KEY:", SUPABASE_PUBLISHABLE_KEY);

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});