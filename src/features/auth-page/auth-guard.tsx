'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { paths } from '@/paths';
import { isAuthenticated } from '@/utils/auth-helpers';

interface AuthGuardProps {
  children: React.ReactNode;
}

export const AuthGuard = ({ children }: AuthGuardProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const isAuth = isAuthenticated();

  useEffect(() => {
    if (!isAuth) {
      const returnUrl = encodeURIComponent(pathname);
      router.replace(`${paths.auth.login}?returnUrl=${returnUrl}`);
    }
  }, [isAuth, pathname, router]);

  if (!isAuth) return null;

  return <>{children}</>;
};
