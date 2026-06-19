import { createClient } from '@supabase/supabase-js';

// Replace these with your actual URL and Key from the Supabase Dashboard
const supabaseUrl = 'https://txofsynqjvhzofrswinb.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4b2ZzeW5xanZoem9mcnN3aW5iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1Mjc4MzEsImV4cCI6MjA5NzEwMzgzMX0.W2bVIlriytdy7eL8uY2xTOu9SN73o1nuI4Xb-gvKWz4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);