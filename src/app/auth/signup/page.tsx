'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Form, Formik } from 'formik';

import { authApi } from '@/api/auth';
import { GoogleAuthButton } from '@/features/auth-page/google-auth-button';
import { paths } from '@/paths';
import { Button, Checkbox, Input, Label, PasswordInput, Tabs } from '@/shared/ui';
import { handleApiError } from '@/utils/error-handler';
import toast from 'react-hot-toast';

interface SignupFormValues {
  email: string;
  password: string;
  agreeToTerms: boolean;
}

export default function SignupPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(paths.auth.signup);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    router.push(value);
  };

  return (
    <div className="flex w-full max-w-[534px] flex-col p-6">
      <div>
        <h1 className="font-mazzard text-2xl font-bold text-text-heading">
          Реєстрація нового користувача
        </h1>
        <p className="font-mazzard mt-2 text-lg text-neutral-600">Хутчіш доєднуйся!</p>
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

      <Formik<SignupFormValues>
        initialValues={{
          email: '',
          password: '',
          agreeToTerms: false,
        }}
        onSubmit={async (values) => {
          try {
            await authApi.signUp({
              email: values.email,
              password: values.password,
            });

            toast.success('Реєстрація успішна!');
            router.push(paths.auth.login);
          } catch (error) {
            handleApiError(error);
          }
        }}
      >
        {({ isSubmitting, values, setFieldValue }) => (
          <Form className="flex flex-col">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">
                Електронна пошта <span className="text-red-500">*</span>
              </Label>
              <Input
                name="email"
                type="email"
                placeholder="Введіть свою електронну пошту"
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

            <Button
              type="submit"
              className="mt-10 w-full"
              disabled={isSubmitting || !values.agreeToTerms}
            >
              Продовжити
            </Button>

            <div className="mt-5 flex items-start justify-center gap-2 select-none">
              <div className="mt-0.5">
                <Checkbox
                  name="agreeToTerms"
                  id="agreeToTerms"
                  checked={values.agreeToTerms}
                  required
                  onChange={(event) => setFieldValue('agreeToTerms', event.target.checked)}
                />
              </div>

              <label
                htmlFor="agreeToTerms"
                className="font-mazzard cursor-pointer text-sm text-neutral-600"
              >
                Продовжуючи, ви підтверджуєте, що погоджуєтеся на обробку{' '}
                <span className="underline">персональних даних</span>
              </label>
            </div>
          </Form>
        )}
      </Formik>

      <div className="mt-10">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200" />
          </div>
          <div className="relative flex justify-center">
            <span className="font-mazzard bg-white px-4 text-sm text-neutral-600">або</span>
          </div>
        </div>

        <GoogleAuthButton className="mt-6 w-full" />
      </div>
    </div>
  );
}
