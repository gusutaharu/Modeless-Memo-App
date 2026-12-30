import { getSupabaseBrowserClient } from '@/lib/supabase/browser';

export type SignInResult = {
  userId: string | null;
};

export type SignUpInput = {
  email: string;
  password: string;
  username: string;
};

export type SignUpResult = {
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

export async function signUpWithEmailPassword({
  email,
  password,
  username,
}: SignUpInput) {
  const supabase = getSupabaseBrowserClient();
  const normalizedUsername = username.trim().toLowerCase();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username: normalizedUsername,
      },
    },
  });

  if (error) {
    const message = error.message ?? '';

    if (message.includes('USERNAME_REQUIRED')) {
      throw new Error('ユーザー名を入力してください。');
    }
    if (message.includes('USERNAME_TAKEN')) {
      throw new Error('そのユーザー名はすでに使われています。');
    }
    if (message.includes('USERNAME_INVALID')) {
      throw new Error(
        'ユーザー名は半角英小文字・数字・_ の3〜20文字で入力してください。',
      );
    }

    throw error;
  }

  return {
    userId: data.user?.id ?? null,
  };
}
