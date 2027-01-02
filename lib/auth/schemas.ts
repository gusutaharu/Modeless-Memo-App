import { z } from 'zod';

const RESERVED_USERNAMES = new Set([
  'admin',
  'administrator',
  'guest',
  'demo',
  'support',
  'root',
  'api',
]);

export const usernameSchema = z
  .string()
  .trim()
  .min(3, 'ユーザー名は3文字以上で入力してください。')
  .max(20, 'ユーザー名は20文字以内で入力してください。')
  .regex(
    /^[a-z0-9_]+$/,
    'ユーザー名は半角英小文字・数字・_ の3〜20文字で入力してください。',
  )
  .refine(
    (value) => !RESERVED_USERNAMES.has(value),
    'このユーザー名は使用できません。',
  );

export const emailSchema = z
  .email('メールアドレスの形式が正しくありません。')
  .trim()
  .min(1, 'メールアドレスを入力してください。')
  .max(254, '254文字以内で入力してください');

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'パスワードを入力してください。'),
});

export const signUpSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: z
    .string()
    .min(6, 'パスワードは6文字以上で入力してください。')
    .max(72, 'パスワードは72文字以内で入力してください。'),
});
