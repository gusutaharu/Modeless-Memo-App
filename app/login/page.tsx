'use client';

import Link from 'next/link';
import { useActionState, useId, useState, useTransition } from 'react';

import styles from '@/features/auth/styles/AuthPage.module.scss';
import {
  signInAsDemoAction,
  signInWithEmailPasswordAction,
} from '@/lib/auth/actions';
import { AuthActionResult } from '@/lib/auth/error';

export default function LoginRoutePage() {
  const [state, formAction, isPending] = useActionState<
    AuthActionResult | null,
    FormData
  >(signInWithEmailPasswordAction, null);
  const [guestState, setGuestState] = useState<AuthActionResult | null>(null);
  const [isGuestPending, startGuestTransition] = useTransition();

  const handleGuestLogin = () => {
    startGuestTransition(async () => {
      const result = await signInAsDemoAction();
      setGuestState(result);
    });
  };

  const emailId = useId();
  const passwordId = useId();

  const initialEmail = state && !state.ok ? (state.values?.email ?? '') : '';
  const displayedUserId = state?.ok ? state.userId : null;

  return (
    <div className={styles.layout}>
      <section className={styles.formArea}>
        <h1 className={styles.formTitle}>ログイン</h1>
        <form action={formAction}>
          <div className={styles.formItem}>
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
              {isPending ? 'ログイン中...' : 'ログイン'}
            </button>
          </div>
        </form>
        <div className={styles.signupGuide}>
          <span>アカウントをお持ちでない方はこちら</span>
          <Link href="/signup" className={styles.moveButton}>
            新規登録へ進む
          </Link>
        </div>
        <div className={styles.gestGuide}>
          <span>
            ゲストログインでは登録不要で
            <br />
            サービスをお試しいただけます
          </span>
          <button
            type="button"
            className={styles.gestButton}
            onClick={handleGuestLogin}
            disabled={isPending || isGuestPending}
          >
            {isGuestPending ? 'ゲストログイン中...' : 'ゲストログイン'}
          </button>
          {guestState && !guestState.ok && guestState.errorMessage && (
            <p className={styles.errorText} role="alert">
              {guestState.errorMessage}
            </p>
          )}
        </div>
        {displayedUserId && <p>ログインユーザー: {displayedUserId}</p>}
      </section>
    </div>
  );
}
