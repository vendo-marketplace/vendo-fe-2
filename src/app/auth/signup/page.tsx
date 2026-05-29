import Link from 'next/link';
import { Suspense } from 'react';

import { GoogleAuthButton } from '@/features/auth-page/google-auth-button';
import { paths } from '@/paths';

export default function SignupPage() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Реєстрація</h1>
        <p className="text-muted-fg mt-2 text-sm">
          Вже маєте акаунт?{' '}
          <Link href={paths.auth.login} className="text-brand-600 hover:underline">
            Увійти
          </Link>
        </p>
      </div>
      <Suspense fallback={null}>
        <GoogleAuthButton />
      </Suspense>
    </div>
  );
}
