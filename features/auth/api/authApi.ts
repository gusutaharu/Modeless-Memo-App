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

export async function signInAsDemo(): Promise<SignInResult> {
  const email = process.env.NEXT_PUBLIC_GEST_EMAIL;
  const password = process.env.NEXT_PUBLIC_GEST_PASSWORD;

  if (!email || !password) {
    throw new Error('ゲストアカウントの環境変数が設定されていません。');
  }

  return signInWithEmailPassword(email, password);
}
