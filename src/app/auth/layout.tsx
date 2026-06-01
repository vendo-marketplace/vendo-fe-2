'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import AuthLayout from '@/layouts/auth-layout';
import { AuthStepper } from '@/features/auth-page/auth-stepper';
import { GuestGuard } from '@/features/auth-page/guest-guard';

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isForgotPassword = pathname === '/auth/forgot-password';

  return (
    <GuestGuard>
      <div className={isForgotPassword ? 'min-h-screen bg-white' : 'grid min-h-screen bg-white lg:grid-cols-2'}>
        {!isForgotPassword && (
          <div className="hidden lg:block">
            <AuthStepper />
          </div>
        )}
        <AuthLayout>{children}</AuthLayout>
      </div>
    </GuestGuard>
  );
}