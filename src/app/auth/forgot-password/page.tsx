'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ErrorMessage, Form, Formik } from 'formik';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { passwordApi } from '@/api/auth';
import sendCodeAnimation from '@/assets/animations/send-code.json';
import sendLetterAnimation from '@/assets/animations/send-letter.json';
import { Button, Input, Label, Logo, LottieAnimation, OtpInput, PasswordInput } from '@/shared/ui';
import { useResendCooldown } from '@/hooks/use-resend-cooldown';
import { paths } from '@/paths';
import { cn } from '@/utils';
import { SIGNUP_OTP_LENGTH } from '@/utils/constants';
import { handleApiError } from '@/utils/error-handler';
import {
  emailConfirmationValidationSchema,
  forgotPasswordValidationSchema,
  resetPasswordValidationSchema,
} from '@/utils/validation/auth-schema';

interface ForgotPasswordEmailValues {
  email: string;
}

interface ResetPasswordValues {
  password: string;
  confirmPassword: string;
}

type ForgotPasswordStep = 1 | 2 | 3 | 4;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<ForgotPasswordStep>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSuccessfullySubmitted, setIsSuccessfullySubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');

  const { resendCooldown, startCooldown } = useResendCooldown(60);
  const lottieRef = useRef<any>(null);

  const goToNextStep = (nextStep: ForgotPasswordStep) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentStep(nextStep);
      setIsSuccessfullySubmitted(false);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 150);
  };

  const forgotPasswordMutation = useMutation({
    mutationFn: (emailValue: string) => passwordApi.forgotPassword(emailValue),
    onSuccess: (_data, emailValue) => {
      setEmail(emailValue);
      startCooldown(60);
      goToNextStep(2);
    },
    onError: (error) => {
      handleApiError(error);
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: (values: ResetPasswordValues) =>
      passwordApi.resetPassword(otpCode, { password: values.password }),
    onSuccess: () => {
      toast.success('Пароль успішно змінено!');
      router.push(paths.auth.login);
    },
    onError: (error) => {
      handleApiError(error);
    },
  });

  const handleResendCode = async () => {
    if (resendCooldown > 0 || !email) return;

    try {
      await passwordApi.resendOtp(email);
      toast.success('Код надіслано повторно');
      startCooldown(60);

      if (lottieRef.current && currentStep === 3) {
        lottieRef.current.play();
      }
    } catch (error) {
      handleApiError(error);
    }
  };

  const handleAnimationComplete = () => {
    goToNextStep(4);
  };

  const renderStep1 = () => (
    <div className="flex flex-col">
      <h2 className="font-mazzard text-2xl font-bold sm:text-3xl">Забули свій пароль?</h2>
      <p className="font-mazzard mt-4 text-sm text-neutral-600 sm:text-lg">
        Введіть свою електронну пошту, і ми надішлемо вам посилання для скидання пароля.
      </p>

      <Formik
        initialValues={{ email: '' }}
        validationSchema={forgotPasswordValidationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            setEmail(values.email);
            await forgotPasswordMutation.mutateAsync(values.email);
          } catch (error) {
            handleApiError(error);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="mt-10">
            <Label htmlFor="email">
              Електронна пошта <span className="text-red-500">*</span>
            </Label>

            <Input
              name="email"
              type="email"
              placeholder="Введіть електронну пошту"
              icon="mail"
              iconPosition="start"
              className="mt-3"
            />

            <ErrorMessage
              name="email"
              component="p"
              className="mt-1 text-xs text-red-600"
            />

            <Button
              type="submit"
              variant="default"
              size="default"
              className="mt-15 w-full"
              disabled={isSubmitting || forgotPasswordMutation.isPending}
            >
              {isSubmitting || forgotPasswordMutation.isPending
                ? 'Надсилаємо...'
                : 'Надіслати посилання'}
            </Button>
          </Form>
        )}
      </Formik>

      <p className="font-mazzard mt-6 text-center text-sm text-neutral-600">
        Вже маєте акаунт?{' '}
        <Link
          href={paths.auth.login}
          className="text-brand-600 underline"
        >
          Увійти
        </Link>
      </p>
    </div>
  );

  const renderStep2 = () => (
    <div className="flex flex-col">
      <div className="mx-auto">
        <LottieAnimation
          animationData={sendLetterAnimation}
          height={328}
          width={328}
          loop={false}
          autoplay={true}
        />
      </div>

      <div>
        <h2 className="font-mazzard text-2xl font-bold sm:text-3xl">Перевірте свою пошту!</h2>
        <p className="font-mazzard mt-4 text-sm text-neutral-600 sm:text-lg">
          Ми надіслали <strong>{email}</strong> посилання для скидання пароля. Воно буде дійсне
          недовго, тож підтвердьте його якомога швидше.
        </p>

        <Button
          type="button"
          variant="default"
          size="default"
          className="mt-15 w-full"
          onClick={() => goToNextStep(3)}
        >
          Продовжити
        </Button>

        <p className="font-mazzard mt-6 text-center text-sm text-neutral-600">
          Не прийшов лист?{' '}
          <button
            type="button"
            onClick={handleResendCode}
            disabled={resendCooldown > 0}
            className={cn(
              'text-brand-600 cursor-pointer underline disabled:cursor-not-allowed disabled:text-neutral-400 disabled:no-underline',
            )}
          >
            {resendCooldown > 0 ? `Надіслати ще раз (${resendCooldown}с)` : 'Надіслати ще раз'}
          </button>
        </p>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="flex flex-col">
      <div className="mx-auto">
        <LottieAnimation
          lottieRef={lottieRef}
          animationData={sendCodeAnimation}
          height={328}
          width={328}
          loop={false}
          autoplay={false}
          onComplete={handleAnimationComplete}
        />
      </div>

      <h2 className="font-mazzard mt-4 text-center text-3xl font-bold text-neutral-900 sm:text-start">
        Введіть код
      </h2>

      <p className="font-mazzard mt-4 text-center text-lg text-neutral-600 sm:text-start">
        На електронну адресу <strong>{email}</strong> надіслано код-підтвердження. Будь ласка,
        введіть його.
      </p>

      <Formik
        initialValues={{ code: '' }}
        validationSchema={emailConfirmationValidationSchema}
        onSubmit={(values) => {
          setIsSuccessfullySubmitted(true);
          setOtpCode(values.code);

          if (lottieRef.current) {
            lottieRef.current.play();
          } else {
            goToNextStep(4);
          }
        }}
      >
        {({ values }) => (
          <Form>
            <OtpInput
              name="code"
              length={SIGNUP_OTP_LENGTH || 6}
              className="mt-10 gap-2 sm:gap-4"
              inputClassName="h-[60px] w-[48px] text-xl md:h-[76px] md:w-[98px] md:text-3xl"
            />

            <Button
              type="submit"
              variant="default"
              size="default"
              className="mt-15 w-full"
              disabled={isSuccessfullySubmitted || values.code.length !== (SIGNUP_OTP_LENGTH || 6)}
            >
              {isSuccessfullySubmitted ? 'Перевірка...' : 'Продовжити'}
            </Button>

            <p className="font-mazzard mt-5 text-center text-sm text-neutral-900">
              Я не отримав код. Будь ласка,{' '}
              <button
                type="button"
                onClick={handleResendCode}
                disabled={resendCooldown > 0}
                className={cn(
                  'text-brand-600 hover:text-brand-700 underline disabled:text-neutral-400 disabled:no-underline',
                  resendCooldown > 0 && 'cursor-not-allowed',
                )}
              >
                {resendCooldown > 0
                  ? `надішліть ще раз через ${resendCooldown}с`
                  : 'надішліть ще раз'}
              </button>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );

  const renderStep4 = () => (
    <div className="flex w-full flex-col">
      <h2 className="font-mazzard text-2xl font-bold text-neutral-900">Змініть свій пароль</h2>
      <p className="font-mazzard mt-2 text-lg text-neutral-600">
        Ласкаво просимо назад! Виберіть новий надійний пароль і збережіть його, щоб продовжити.
      </p>

      <Formik
        initialValues={{ password: '', confirmPassword: '' }}
        validationSchema={resetPasswordValidationSchema}
        onSubmit={async (values) => {
          try {
            await resetPasswordMutation.mutateAsync(values);
          } catch (error) {
            handleApiError(error);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="mt-8 flex flex-col gap-6">
            <PasswordInput
              name="password"
              label="Пароль"
              placeholder="Введіть новий пароль"
            />

            <PasswordInput
              name="confirmPassword"
              label="Підтвердження пароля"
              placeholder="Повторіть новий пароль"
            />

            <Button
              type="submit"
              variant="default"
              size="default"
              className="mt-4 w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Зберігаємо...' : 'Продовжити'}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );

  return (
    <div
      key={currentStep}
      className={cn(
        'to-brand-50 relative flex min-h-screen w-full justify-center bg-gradient-to-b from-white px-6 transition-opacity duration-300 ease-in-out',
        isTransitioning ? 'opacity-0' : 'opacity-100',
        !isTransitioning && currentStep !== 1 && 'page-fade-in',
        (currentStep === 1 || currentStep === 4) && 'items-center',
        (currentStep === 2 || currentStep === 3) && 'pt-10 sm:pt-20',
      )}
    >
      <Logo className="absolute top-6 left-6 h-16 w-16 md:h-20 md:w-20" />

      <div className="mx-auto w-full max-w-[646px]">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </div>
    </div>
  );
}