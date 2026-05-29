'use client';

import { Button } from '@/shared/ui';
import { GoogleIcon } from '@/shared/ui/icons';
import { useGoogleOAuth } from '@/hooks/use-google-oauth';

interface GoogleAuthButtonProps {
  variant?: 'default' | 'secondary';
  className?: string;
  disabled?: boolean;
}

export function GoogleAuthButton({
  variant = 'secondary',
  className,
  disabled,
}: GoogleAuthButtonProps) {
  const { initiateGoogleLogin, isPending } = useGoogleOAuth();

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      onClick={initiateGoogleLogin}
      disabled={disabled || isPending}
    >
      <GoogleIcon className="mr-2 h-5 w-5" />
      {isPending ? 'Вхід...' : 'Увійти через Google'}
    </Button>
  );
}
