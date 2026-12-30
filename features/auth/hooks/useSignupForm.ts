'use client';

import { SubmitEvent, useState } from 'react';

import {
  type SignUpResult,
  signUpWithEmailPassword,
} from '@/features/auth/api/authApi';

type UseSignupFormOptions = {
  onSuccess?: (result: SignUpResult) => void;
};

function mapSignUpErrorMessage(rawMessage: string): string {
  if (rawMessage.includes('USERNAME_TAKEN')) {
    return 'そのユーザーネームはすでに使われています。';
  }
  if (rawMessage.includes('USERNAME_REQUIRED')) {
    return 'ユーザーネームを入力してください。';
  }
  return rawMessage || '新規登録に失敗しました。';
}

export function useSignupForm(options?: UseSignupFormOptions) {
  const [username, setUsername] = useState('');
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
      const result = await signUpWithEmailPassword({
        email,
        password,
        username,
      });
      setUserId(result.userId);
      options?.onSuccess?.(result);
    } catch (err) {
      const message =
        err instanceof Error
          ? mapSignUpErrorMessage(err.message)
          : '新規登録に失敗しました。';
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  return {
    username,
    setUsername,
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
