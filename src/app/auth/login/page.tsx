import Link from 'next/link';
import { Suspense } from 'react';

import { GoogleAuthButton } from '@/features/auth-page/google-auth-button';
import { paths } from '@/paths';

export default function LoginPage() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Вхід</h1>
        <p className="text-muted-fg mt-2 text-sm">
          Увійдіть у свій акаунт Vendo або{' '}
          <Link href={paths.auth.signup} className="text-brand-600 hover:underline">
            зареєструйтесь
          </Link>
        </p>
      </div>
      <Suspense fallback={null}>
        <GoogleAuthButton />
      </Suspense>
      <p className="text-muted-fg text-xs">
        Форми email/пароль можна додати з вашої папки page-auth — базова інтеграція готова.
      </p>
    </div>
  );
}
