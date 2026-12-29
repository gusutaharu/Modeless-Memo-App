'use client';

import { useState } from 'react';

import { signInAsDemo, type SignInResult } from '@/features/auth/api/authApi';

type UseDemoLoginOptions = {
  onSuccess?: (result: SignInResult) => void;
};

export function useDemoLogin(options?: UseDemoLoginOptions) {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  async function handleDemoLogin() {
    if (submitting) return;

    setErrorMessage(null);
    setSubmitting(true);

    try {
      const result = await signInAsDemo();
      if (!result.userId) {
        setErrorMessage('デモログインに失敗しました。');
        return;
      }

      setUserId(result.userId);
      options?.onSuccess?.(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'ゲストログインに失敗しました。';
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  return {
    submitting,
    errorMessage,
    userId,
    handleDemoLogin,
  };
}
