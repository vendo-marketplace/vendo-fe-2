import logoImage from '@/assets/images/logo.svg';

import { cn } from '@/utils';

interface LogoProps {
  className?: string;
}

const logoSrc =
  typeof logoImage === 'string' ? logoImage : logoImage.src;

export const Logo = ({ className }: LogoProps) => {
  return (
    <img
      src={logoSrc}
      alt="Vendo Logo"
      className={cn('inline-block select-none', className)}
    />
  );
};
