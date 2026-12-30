'use client';

import Link from 'next/link';
import { useId, useState } from 'react';

import type { SignInResult } from '@/features/auth/api/authApi';
import { useSignupForm } from '@/features/auth/hooks/useSignupForm';
import styles from '@/features/auth/styles/AuthPage.module.scss';

export default function SignupRoutePage() {
  const [createdUserId, setCreatedUserId] = useState<string | null>(null);

  const form = useSignupForm({
    onSuccess: (result: SignInResult) => {
      if (result.userId) {
        setCreatedUserId(result.userId);
      }
    },
  });

  const displayedUserId = createdUserId ?? form.userId;
  const userId = useId();
  const emailId = useId();
  const passwordId = useId();

  return (
    <div className={styles.layout}>
      <section className={styles.formArea}>
        <h1 className={styles.formTitle}>新規登録</h1>
        <form onSubmit={form.handleSubmit}>
          <div className={styles.formItem}>
            <label htmlFor={userId}>ユーザー名</label>
            <input
              id={userId}
              type="text"
              name="username"
              autoComplete="username"
              value={form.username}
              onChange={(e) => form.setUsername(e.target.value)}
              disabled={form.submitting}
              required
              minLength={3}
              maxLength={20}
              pattern="^[a-zA-Z0-9_]+$"
            />
            <label htmlFor={emailId}>メールアドレス </label>
            <input
              id={emailId}
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => form.setEmail(e.target.value)}
              disabled={form.submitting}
              required
            />

            <label htmlFor={passwordId}>パスワード</label>
            <input
              id={passwordId}
              type="password"
              name="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(e) => form.setPassword(e.target.value)}
              disabled={form.submitting}
              required
              minLength={6}
            />

            {form.errorMessage && (
              <p className={styles.errorText} role="alert">
                <span>登録エラー</span>
                <br />
                {form.errorMessage}
              </p>
            )}

            <button
              className={styles.submitButton}
              type="submit"
              disabled={form.submitting}
            >
              {form.submitting ? '新規登録中...' : '新規登録'}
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
