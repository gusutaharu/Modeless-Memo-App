import { getSupabaseBrowserClient } from '@/lib/supabase/browser';

export type SignInResult = {
  userId: string | null;
};

export async function signInWithEmailPassword(
  email: string,
  password: string,
): Promise<SignInResult> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw error;

  return { userId: data.user?.id ?? null };
}
