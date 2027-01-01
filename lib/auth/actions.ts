'use server';

import {
  type AuthActionResult,
  type AuthFormValues,
  createAuthFailure,
  createAuthSuccess,
} from '@/lib/auth/error';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function signUpAction(
  _prevState: AuthActionResult | null,
  formData: FormData,
): Promise<AuthActionResult> {
  const rawUsername = String(formData.get('username') ?? '');
  const rawEmail = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');

  const values: AuthFormValues = {
    username: rawUsername,
    email: rawEmail,
  };

  const username = rawUsername.trim();
  const email = rawEmail.trim();

  if (!username) {
    return createAuthFailure(new Error('USERNAME_REQUIRED'), values);
  }

  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } },
    });

    if (error) {
      return createAuthFailure(error, values);
    }

    return createAuthSuccess({ userId: data.user?.id ?? null });
  } catch (err) {
    return createAuthFailure(err, values);
  }
}
export async function signInWithEmailPasswordAction(
  _prevState: AuthActionResult | null,
  formData: FormData,
): Promise<AuthActionResult> {
  const rawEmail = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');

  const values: AuthFormValues = {
    email: rawEmail,
  };

  const email = rawEmail.trim();

  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return createAuthFailure(error, values);
    }

    return createAuthSuccess({ userId: data.user?.id ?? null });
  } catch (err) {
    return createAuthFailure(err, values);
  }
}

export async function signInAsDemoAction(): Promise<AuthActionResult> {
  const email = process.env.GEST_EMAIL;
  const password = process.env.GEST_PASSWORD;

  if (!email || !password) {
    return createAuthFailure(new Error('DEMO_CONFIG_MISSING'));
  }

  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return createAuthFailure(error);
    return createAuthSuccess({ userId: data.user?.id ?? null });
  } catch (err) {
    return createAuthFailure(err);
  }
}
