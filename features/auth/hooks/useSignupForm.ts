'use client';

import { SubmitEvent, useState } from 'react';

import {
  type SignUpResult,
  signUpWithEmailPassword,
} from '@/features/auth/api/authApi';

type UseSignupFormOptions = {
  onSuccess?: (result: SignUpResult) => void;
};

export function useSignupForm({ onSuccess }: UseSignupFormOptions) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (submitting) return;
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const result = await signUpWithEmailPassword(email, password);
      if (!result.userId) {
        setErrorMessage('新規登録に失敗しました。');
        return;
      }

      setUserId(result.userId);
      onSuccess?.(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : '新規登録に失敗しました。';
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    submitting,
    errorMessage,
    userId,
    handleSubmit,
  };
}
