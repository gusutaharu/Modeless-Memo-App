'use client';

import { type SubmitEvent, useState } from 'react';

import { type SignInResult, signInWithEmailPassword } from '../api/authApi';

type UseLoginFormOptions = {
  onSuccess?: (result: SignInResult) => void;
};

export function useLoginForm({ onSuccess }: UseLoginFormOptions = {}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage('メールアドレスとパスワードを入力してください。');
      return;
    }

    setSubmitting(true);
    try {
      const result = await signInWithEmailPassword(email, password);
      onSuccess?.(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'ログインに失敗しました。';
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  return {
    email,
    password,
    submitting,
    errorMessage,
    setEmail,
    setPassword,
    handleSubmit,
  };
}
