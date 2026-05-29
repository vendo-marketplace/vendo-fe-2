'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { paths } from '@/paths';
import { isAuthenticated } from '@/utils/auth-helpers';

interface GuestGuardProps {
  children: React.ReactNode;
}

export const GuestGuard = ({ children }: GuestGuardProps) => {
  const router = useRouter();
  const isAuth = isAuthenticated();

  useEffect(() => {
    if (isAuth) {
      router.replace(paths.dashboard);
    }
  }, [isAuth, router]);

  if (isAuth) return null;

  return <>{children}</>;
};
