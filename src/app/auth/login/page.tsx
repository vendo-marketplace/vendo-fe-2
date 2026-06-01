'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Form, Formik } from 'formik';

import { authApi } from '@/api/auth';
import { GoogleAuthButton } from '@/features/auth-page/google-auth-button';
import { paths } from '@/paths';
import { Button, Input, Label, PasswordInput, Tabs } from '@/shared/ui';
import { setAuthTokens } from '@/utils/auth-helpers';
import { handleApiError } from '@/utils/error-handler';
import toast from 'react-hot-toast';
import Link from "next/link"

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(paths.auth.login);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    router.push(value);
  };

  return (
    <div className="flex w-full max-w-[534px] flex-col p-6">
      <div>
        <h1 className="font-mazzard text-2xl font-bold text-text-heading">Вхід в акаунт</h1>
        <p className="font-mazzard mt-2 text-lg text-neutral-600">Ласкаво просимо назад!</p>
      </div>

      <Tabs
        tabs={[
          { value: paths.auth.login, label: 'Увійти' },
          { value: paths.auth.signup, label: 'Зареєструватися' },
        ]}
        value={activeTab}
        onChange={handleTabChange}
        ariaLabel="Authentication tabs"
        className="mt-6"
      />

      <Formik<LoginFormValues>
        initialValues={{
          email: '',
          password: '',
        }}
        onSubmit={async (values) => {
          try {
            const response = await authApi.signIn(values);
            setAuthTokens(response.data['access-token'], response.data['refresh-token']);
            toast.success('Вхід успішний!');
            router.replace(paths.dashboard);
          } catch (error) {
            handleApiError(error);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">
                Електронна пошта <span className="text-red-500">*</span>
              </Label>
              <Input
                name="email"
                type="email"
                placeholder="Введіть електронну пошту"
                icon="mail"
                required
              />
            </div>

            <PasswordInput
              name="password"
              label="Пароль"
              placeholder="Введіть пароль"
              className="mt-5"
            />

            <Link
              href={paths.auth.forgotPassword}
              className="font-mazzard mt-3 text-sm font-medium text-brand-600"
            >
              Забули пароль?
            </Link>


            <Button
              type="submit"
              className="mt-10 w-full"
              disabled={isSubmitting}
            >
              Продовжити
            </Button>
          </Form>
        )}
      </Formik>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200" />
          </div>
          <div className="relative flex justify-center">
            <span className="font-mazzard bg-white px-4 text-sm text-neutral-600">або</span>
          </div>
        </div>

        <GoogleAuthButton className="mt-6 w-full" />

        <p className="font-mazzard mt-4 text-xs text-neutral-600">
          Форми email/пароль можна додати пізніше — зараз тут уже є базова структура сторінки.
        </p>
      </div>
    </div>
  );
}
