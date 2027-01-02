export type AuthErrorCode =
  | 'USERNAME_REQUIRED'
  | 'USERNAME_TAKEN'
  | 'USERNAME_INVALID'
  | 'INVALID_CREDENTIALS'
  | 'DEMO_CONFIG_MISSING'
  | 'VALIDATION_ERROR'
  | 'AUTH_ERROR';

export type AuthFormValues = {
  username?: string;
  email?: string;
};

export type AuthActionResult = {
  ok: boolean;
  userId: string | null;
  errorCode: AuthErrorCode | null;
  errorMessage: string | null;
  values?: AuthFormValues;
};

export type MappedAuthError = {
  code: AuthErrorCode;
  uiMessage: string;
};

export function mapAuthError(error: unknown): MappedAuthError {
  const rawMessage =
    typeof error === 'object' && error !== null && 'message' in error
      ? String((error as { message?: unknown }).message ?? '')
      : String(error ?? '');

  if (rawMessage.includes('USERNAME_REQUIRED')) {
    return {
      code: 'USERNAME_REQUIRED',
      uiMessage: 'ユーザー名を入力してください。',
    };
  }
  if (rawMessage.includes('USERNAME_TAKEN')) {
    return {
      code: 'USERNAME_TAKEN',
      uiMessage: 'そのユーザー名はすでに使われています。',
    };
  }
  if (rawMessage.includes('USERNAME_INVALID')) {
    return {
      code: 'USERNAME_INVALID',
      uiMessage:
        'ユーザー名は半角英小文字・数字・_ の3〜20文字で入力してください。',
    };
  }
  if (rawMessage.includes('DEMO_CONFIG_MISSING')) {
    return {
      code: 'DEMO_CONFIG_MISSING',
      uiMessage:
        'デモログインの設定が見つかりません。管理者にお問い合わせください。',
    };
  }
  const lower = rawMessage.toLowerCase();

  if (lower.includes('invalid login credentials')) {
    return {
      code: 'INVALID_CREDENTIALS',
      uiMessage: 'メールアドレスまたはパスワードが正しくありません。',
    };
  }

  return {
    code: 'AUTH_ERROR',
    uiMessage: '認証処理に失敗しました。入力内容をご確認ください。',
  };
}

export function createAuthSuccess(params: {
  userId: string | null;
}): AuthActionResult {
  return {
    ok: true,
    userId: params.userId,
    errorCode: null,
    errorMessage: null,
  };
}

export function createAuthFailure(
  error: unknown,
  values?: AuthFormValues,
): AuthActionResult {
  const mapped = mapAuthError(error);
  return {
    ok: false,
    userId: null,
    errorCode: mapped.code,
    errorMessage: mapped.uiMessage,
    values,
  };
}

export function createAuthValidationFailure(
  message: string,
  values?: AuthFormValues,
  errorCode: AuthErrorCode = 'VALIDATION_ERROR',
): AuthActionResult {
  return {
    ok: false,
    userId: null,
    errorCode,
    errorMessage: message,
    values,
  };
}
