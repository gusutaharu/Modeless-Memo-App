'use client';

import { useId, useState } from 'react';

import { useLoginForm } from '@/features/auth/hooks/useLoginForm';
import styles from '@/features/auth/styles/AuthPage.module.scss';

export default function LoginRoutePage() {
  const [lastUserId, setLastUserId] = useState<string | null>(null);
  const form = useLoginForm({
    onSuccess: ({ userId }) => setLastUserId(userId),
  });
  const emailId = useId();
  const passwordId = useId();

  return (
    <div className={styles.layout}>
      <section className={styles.formArea}>
        <h1 className={styles.formTitle}>ログイン</h1>
        <form onSubmit={form.handleSubmit}>
          <div className={styles.formItem}>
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
            />
            {form.errorMessage && (
              <p className={styles.errorText} role="alert">
                <span>ログインエラー</span>
                <br />
                {form.errorMessage}
              </p>
            )}

            <button
              className={styles.loginButton}
              type="submit"
              disabled={form.submitting}
            >
              {form.submitting ? 'ログイン中...' : 'ログイン'}
            </button>
          </div>
        </form>
        <div className={styles.signupGuide}>
          <span>アカウントをお持ちでない方はこちら</span>
          <button className={styles.signupButton}>新規登録へ進む</button>
        </div>
        <div className={styles.gestGuide}>
          <span>
            ゲストログインでは登録不要で
            <br />
            サービスをお試しいただけます
          </span>
          <button className={styles.gestButton}>ゲストログイン</button>
        </div>
        {lastUserId && <p>ログインユーザー: {lastUserId}</p>}
      </section>
    </div>
  );
}
