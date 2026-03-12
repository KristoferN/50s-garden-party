import { createClient } from '@supabase/supabase-js';
import { config } from '@/config';

export type RSVPRow = {
  attendance: 'yes' | 'maybe' | 'no';
  numberOfPeople: number;
  names: string[];
  greeting: string;
  email: string;
  submittedAt: string;
};

function getSupabase() {
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    return null;
  }
  return createClient(config.supabaseUrl, config.supabaseAnonKey);
}

export async function insertRSVP(data: RSVPRow): Promise<{ error: unknown }> {
  const supabase = getSupabase();
  if (!supabase) {
    return { error: new Error('Supabase not configured') };
  }
  const { error } = await supabase.from(config.supabaseTable).insert([data]);
  return { error: error ?? null };
}
