'use client';

import { forwardRef, type ComponentProps } from 'react';

import Lottie from 'lottie-react';

import { cn } from '@/utils';

type LottieProps = ComponentProps<typeof Lottie>;

interface LottieAnimationProps extends Omit<LottieProps, 'animationData'> {
  animationData: object;
  className?: string;
  height?: number | string;
  width?: number | string;
}

export const LottieAnimation = forwardRef<unknown, LottieAnimationProps>(
  (
    {
      animationData,
      className,
      height,
      width,
      loop = true,
      autoplay = true,
      onComplete,
      lottieRef,
      ...rest
    },
    ref
  ) => {
    const style = {
      height: height || '100%',
      width: width || '100%',
    };

    return (
      <div className={cn('flex items-center justify-center', className)} style={style}>
        <Lottie
          lottieRef={lottieRef ?? (ref as LottieProps['lottieRef'])}
          animationData={animationData}
          loop={loop}
          autoplay={autoplay}
          onComplete={onComplete}
          {...rest}
        />
      </div>
    );
  }
);

LottieAnimation.displayName = 'LottieAnimation';
