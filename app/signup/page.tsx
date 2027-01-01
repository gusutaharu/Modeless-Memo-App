'use client';

import Link from 'next/link';
import { useActionState, useId } from 'react';

import styles from '@/features/auth/styles/AuthPage.module.scss';
import { signUpAction } from '@/lib/auth/actions';
import { AuthActionResult } from '@/lib/auth/error';

export default function SignupRoutePage() {
  const [state, formAction, isPending] = useActionState<
    AuthActionResult | null,
    FormData
  >(signUpAction, null);

  const userId = useId();
  const emailId = useId();
  const passwordId = useId();

  const initialUsername =
    state && !state.ok ? (state.values?.username ?? '') : '';
  const initialEmail = state && !state.ok ? (state.values?.email ?? '') : '';
  const displayedUserId = state?.ok ? state.userId : null;

  return (
    <div className={styles.layout}>
      <section className={styles.formArea}>
        <h1 className={styles.formTitle}>新規登録</h1>
        <form action={formAction}>
          <div className={styles.formItem}>
            <label htmlFor={userId}>ユーザー名</label>
            <input
              id={userId}
              type="text"
              name="username"
              autoComplete="username"
              defaultValue={initialUsername}
              disabled={isPending}
              required
              minLength={3}
              maxLength={20}
              pattern="^[a-zA-Z0-9_]+$"
            />
            <label htmlFor={emailId}>メールアドレス </label>
            <input
              key={`email-${state && !state.ok ? 'err' : 'ok'}`}
              id={emailId}
              type="email"
              name="email"
              autoComplete="email"
              defaultValue={initialEmail}
              disabled={isPending}
              required
            />

            <label htmlFor={passwordId}>パスワード</label>
            <input
              id={passwordId}
              type="password"
              name="password"
              autoComplete="current-password"
              disabled={isPending}
              required
              minLength={6}
            />

            {state && !state.ok && state.errorMessage && (
              <p className={styles.errorText} role="alert">
                <span>登録エラー</span>
                <br />
                {state.errorMessage}
              </p>
            )}

            <button
              className={styles.submitButton}
              type="submit"
              disabled={isPending}
            >
              {isPending ? '新規登録中...' : '新規登録'}
            </button>
          </div>
        </form>
        <div className={styles.signupGuide}>
          <span>登録済みの方はこちら</span>
          <Link href="/login" className={styles.moveButton}>
            ログイン画面へ移動
          </Link>
        </div>
        {displayedUserId && <p>ログインユーザー: {displayedUserId}</p>}
      </section>
    </div>
  );
}
