import { createClient } from '@supabase/supabase-js';
import { config } from '@/config';

export type RSVPRow = {
  attendance: 'yes' | 'maybe' | 'no';
  numberOfPeople: number;
  names: string[];
  greeting: string;
  email: string;
  submittedAt: string;
  edit_token?: string;
};

export type RSVPRowFromDb = RSVPRow & { id?: string; created_at?: string };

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

/** Normaliserar rad från DB (Supabase kan returnera camelCase eller snake_case) */
function normalizeRsvpRow(row: Record<string, unknown> | null): RSVPRowFromDb | null {
  if (!row || typeof row !== 'object') return null;
  const get = (a: string, b: string) => (row[a] ?? row[b]) as unknown;
  const namesVal = row.names;
  const names = Array.isArray(namesVal) ? (namesVal as string[]) : [];
  return {
    attendance: get('attendance', 'attendance') as RSVPRow['attendance'],
    numberOfPeople: Number(get('numberOfPeople', 'number_of_people')) || 1,
    names,
    greeting: String(get('greeting', 'greeting') ?? ''),
    email: String(get('email', 'email') ?? ''),
    submittedAt: String(get('submittedAt', 'submitted_at') ?? ''),
    edit_token: row.edit_token as string | undefined,
    id: row.id as string | undefined,
    created_at: row.created_at as string | undefined,
  };
}

export async function getRsvpByToken(token: string): Promise<{ data: RSVPRowFromDb | null; error: unknown }> {
  const supabase = getSupabase();
  if (!supabase) {
    return { data: null, error: new Error('Supabase not configured') };
  }
  const { data, error } = await supabase.rpc('get_rsvp_by_token', { token });
  const raw = Array.isArray(data) ? data[0] : data;
  const row = normalizeRsvpRow(raw as Record<string, unknown> | null);
  return { data: row, error: error ?? null };
}

/** Tar ut läsbart felmeddelande ur Supabase/PostgREST-fel */
export function getErrorMessage(err: unknown): string {
  if (err && typeof err === 'object' && 'message' in err && typeof (err as { message: unknown }).message === 'string') {
    return (err as { message: string }).message;
  }
  if (err instanceof Error) return err.message;
  return String(err);
}

/** Resultatkod när RPC returnerar 0 uppdaterade rader */
export const UPDATE_NO_ROWS = 'NO_ROWS_UPDATED';

export async function updateRsvpByToken(
  token: string,
  data: Omit<RSVPRow, 'edit_token'>
): Promise<{ error: unknown; message?: string }> {
  const supabase = getSupabase();
  if (!supabase) {
    return { error: new Error('Supabase not configured'), message: 'Supabase not configured' };
  }

  // 1) Försök RPC som returnerar antal uppdaterade rader (kräver migration update_rsvp_by_token)
  const { data: rowCount, error: rpcError } = await supabase.rpc('update_rsvp_by_token', {
    p_token: token,
    p_attendance: data.attendance,
    p_number_of_people: data.numberOfPeople,
    p_names: data.names,
    p_greeting: data.greeting,
    p_email: data.email,
    p_submitted_at: data.submittedAt,
  });

  const functionNotFound =
    rpcError &&
    typeof (rpcError as { message?: string }).message === 'string' &&
    ((rpcError as { message: string }).message.includes('could not find the function') ||
      (rpcError as { message: string }).message.includes('schema cache'));

  if (!rpcError && typeof rowCount === 'number') {
    if (rowCount === 0) {
      return { error: new Error(UPDATE_NO_ROWS), message: UPDATE_NO_ROWS };
    }
    return { error: null };
  }

  if (rpcError && !functionNotFound) {
    return { error: rpcError, message: getErrorMessage(rpcError) };
  }

  // 2) Fallback: direkt UPDATE om RPC saknas (ingen verifiering av antal rader)
  const { error } = await supabase
    .from(config.supabaseTable)
    .update({
      attendance: data.attendance,
      numberOfPeople: data.numberOfPeople,
      names: data.names,
      greeting: data.greeting,
      email: data.email,
      submittedAt: data.submittedAt,
    })
    .eq('edit_token', token);
  if (error) {
    return { error, message: getErrorMessage(error) };
  }
  return { error: null };
}
