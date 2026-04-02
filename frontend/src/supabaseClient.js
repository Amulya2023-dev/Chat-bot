import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rwbwrtvxzzbrnvmvdjog.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3YndydHZ4enpicm52bXZkam9nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2MTY4OTUsImV4cCI6MjA4NTE5Mjg5NX0.51BF6ZRZQfn9FYqNywdirVIA3VYypiave4F1CMLrZW8";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
//test