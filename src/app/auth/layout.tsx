import AuthLayout from '@/layouts/auth-layout';
import { AuthStepper } from '@/features/auth-page/auth-stepper';
import { GuestGuard } from '@/features/auth-page/guest-guard';
import type { ReactNode } from 'react';

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  return (
    <GuestGuard>
      <div className="grid min-h-screen bg-white lg:grid-cols-2">
        <div className="hidden lg:block">
          <AuthStepper />
        </div>
        <AuthLayout>{children}</AuthLayout>
      </div>
    </GuestGuard>
  );
}
