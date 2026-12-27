export type AppEnv = {
  supabaseUrl: string;
  supabasePublishableKey: string;
};

function parseHttpUrl(value: string, name: string): string {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${name} は有効な URL ではありません: ${value}`);
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(
      `${name} は http/https の URL である必要があります: ${value}`,
    );
  }

  return parsed.toString().replace(/\/$/, '');
}

export function getPublicEnv(): AppEnv {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
  const supabasePublishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';

  if (!supabaseUrl) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL が未設定です。');
  }
  if (!supabasePublishableKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY が未設定です。');
  }

  return {
    supabaseUrl: parseHttpUrl(supabaseUrl, 'NEXT_PUBLIC_SUPABASE_URL'),
    supabasePublishableKey,
  };
}
