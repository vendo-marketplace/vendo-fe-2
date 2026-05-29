'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import { paths } from '@/paths';
import { cn } from '@/utils';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';

import { Logo } from '@/shared/ui/logo';

interface Review {
  title: string;
  description: string;
  author: string;
  authorMeta: string;
}

interface AuthStepperProps {
  step?: 1 | 2 | 3;
}

// Reviews configuration - easy to extend in the future
const reviews: Review[] = [
  {
    title: 'Зручний і зрозумілий сервіс!',
    description:
      'Зручний і зрозумілий сервіс! Легко розмістити оголошення й швидко знайти потрібний товар. Спілкування з продавцями проходить без проблем — усе просто й ефективно.',
    author: 'Jese Leos',
    authorMeta: 'з Vendo 1 рік',
  },
  {
    title: 'Зручний і зрозумілий сервіс!',
    description:
      'Зручний і зрозумілий сервіс! Легко розмістити оголошення й швидко знайти потрібний товар. Спілкування з продавцями проходить без проблем — усе просто й ефективно.',
    author: 'Jese Leos',
    authorMeta: 'з Vendo 1 рік',
  },
  {
    title: 'Зручний і зрозумілий сервіс!',
    description:
      'Зручний і зрозумілий сервіс! Легко розмістити оголошення й швидко знайти потрібний товар. Спілкування з продавцями проходить без проблем — усе просто й ефективно.',
    author: 'Jese Leos',
    authorMeta: 'з Vendo 1 рік',
  },
];

// Content configuration based on pathname and step
const getContentConfig = (pathname: string, step?: 1 | 2 | 3) => {
  const isLogin = pathname.includes(paths.auth.login);
  const isSignup = pathname.includes(paths.auth.signup);

  if (isLogin) {
    return {
      heading: (
        <>
          Розпочни продавати із <span className="text-brand-50">Vendo</span>
        </>
      ),
      description: 'Тисячі товарів у різних категоріях. Знайди саме те, що шукаєш.',
    };
  }

  if (isSignup) {
    if (step === 1) {
      return {
        heading: (
          <>
            Зроби перший крок до власного бізнесу з <br />{' '}
            <span className="text-brand-50">Vendo</span>
          </>
        ),
        description: 'Тисячі товарів у різних категоріях. Знайди саме те, що шукаєш.',
      };
    }

    if (step === 3) {
      return {
        heading: (
          <>
            Ще трішки і Ви зможете використати <span className="text-brand-50">Vendo</span> на
            повну!
          </>
        ),
        description: 'Подай своє оголошення або знаходь найкращі пропозиції поруч із тобою!',
      };
    }

    // Default signup (step 2 or undefined)
    return {
      heading: (
        <>
          Розпочни продавати із <span className="text-brand-50">Vendo</span>
        </>
      ),
      description: 'Тисячі товарів у різних категоріях. Знайди саме те, що шукаєш.',
    };
  }

  // Fallback default
  return {
    heading: (
      <>
        Розпочни продавати із <span className="text-brand-50">Vendo</span>
      </>
    ),
    description: 'Тисячі товарів у різних категоріях. Знайди саме те, що шукаєш.',
  };
};

export function AuthStepper({ step }: AuthStepperProps) {
  const pathname = usePathname();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      dragFree: false,
      containScroll: 'trimSnaps',
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );

  const contentConfig = getContentConfig(pathname, step);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  return (
    <div className="relative flex h-screen w-full flex-col bg-[url('/auth-step/bg.svg')] bg-cover bg-center px-6 select-none">
      <div className="mx-auto flex w-full max-w-[600px] flex-1 flex-col">
        {/* Centered main content */}
        <div className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-start gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white">
              <Logo className="h-12 w-12" />
            </div>
            <div>
              <h1 className="font-mazzard text-brand-50 text-3xl font-bold xl:text-5xl">
                {contentConfig.heading}
              </h1>
              <p className="font-mazzard text-brand-50 mt-5 text-base xl:text-lg">
                {contentConfig.description}
              </p>
            </div>
          </div>
        </div>

        {/* Review carousel - sticky to bottom with 100px margin */}
        <div className="mb-[100px] flex flex-col gap-6">
          <div
            className="-mx-2 overflow-hidden"
            ref={emblaRef}
          >
            <div className="flex">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-[0_0_100%] px-2"
                >
                  <div className="border-border-base flex flex-col gap-5 rounded-lg border bg-white p-6">
                    <h3 className="font-mazzard text-xl font-bold text-neutral-900">
                      {review.title}
                    </h3>
                    <p className="text-text-body font-mazzard text-base leading-6">
                      {review.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <img
                        src="/auth-step/avatar.svg"
                        alt="user"
                        className="h-8 w-8 rounded-full"
                      />
                      <div className="flex flex-col">
                        <h5 className="font-mazzard text-[16px] font-medium">{review.author}</h5>
                        <p className="text-text-body font-mazzard text-base">
                          {review.authorMeta}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex w-full items-center justify-center gap-4 sm:gap-7">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollTo(idx)}
                className={cn(
                  'all-[unset] h-0.5 flex-1 cursor-pointer rounded-lg transition-colors',
                  selectedIndex === idx ? 'bg-brand-500' : 'bg-neutral-200',
                )}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
