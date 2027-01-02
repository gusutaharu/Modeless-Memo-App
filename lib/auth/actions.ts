'use server';

import {
  type AuthActionResult,
  type AuthFormValues,
  createAuthFailure,
  createAuthSuccess,
  createAuthValidationFailure,
} from '@/lib/auth/error';
import { getSupabaseServerClient } from '@/lib/supabase/server';

import { loginSchema, signUpSchema } from './schemas';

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

  const parsed = signUpSchema.safeParse({
    username: rawUsername,
    email: rawEmail,
    password,
  });

  if (!parsed.success) {
    const usernameIssue = parsed.error.issues.find(
      (issue) => issue.path[0] === 'username',
    );
    const message =
      parsed.error.issues[0]?.message ?? '入力内容を確認してください。';

    if (usernameIssue) {
      const code =
        rawUsername.trim() === '' ? 'USERNAME_REQUIRED' : 'USERNAME_INVALID';
      return createAuthValidationFailure(message, values, code);
    }

    return createAuthValidationFailure(message, values, 'VALIDATION_ERROR');
  }

  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: { data: { username: parsed.data.username } },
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

  const parsed = loginSchema.safeParse({
    email: rawEmail,
    password,
  });

  if (!parsed.success) {
    const message =
      parsed.error.issues[0]?.message ?? '入力内容を確認してください。';
    return createAuthValidationFailure(message, values, 'VALIDATION_ERROR');
  }

  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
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
