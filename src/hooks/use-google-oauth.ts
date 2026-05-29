'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { authApi } from '@/api/auth';
import { paths } from '@/paths';
import { setAuthTokens } from '@/utils/auth-helpers';
import { handleApiError } from '@/utils/error-handler';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useGoogleOAuth() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const googleAuthMutation = useMutation({
    mutationFn: (idToken: string) => authApi.googleAuth({ idToken }),
    onSuccess: (response) => {
      setAuthTokens(response.data['access-token'], response.data['refresh-token']);

      toast.success('Вхід успішний!');
      const returnUrl = searchParams.get('returnUrl') || paths.dashboard;
      router.replace(returnUrl);
    },
    onError: (error: unknown) => {
      const err = error as { response?: { data?: { message?: string } } };
      const errorMessage = err.response?.data?.message?.toLowerCase() || '';
      if (errorMessage.includes('unactive') || errorMessage.includes('inactive')) {
        toast.error('Ваш акаунт неактивний. Завершіть реєстрацію.', {
          duration: 4000,
        });

        router.replace(`${paths.auth.signup}?continueRegistration=1&step=2`);
        return;
      }

      handleApiError(error);
    },
  });

  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (!hash) return;

    const params = new URLSearchParams(hash);
    const idToken = params.get('id_token');
    const state = params.get('state');
    const error = params.get('error');
    const errorDescription = params.get('error_description');

    if (error) {
      toast.error(`Помилка входу через Google: ${errorDescription || error}`);
      window.history.replaceState(null, '', window.location.pathname);
      return;
    }

    if (idToken && state) {
      const savedState = sessionStorage.getItem('google_oauth_state');

      if (savedState && state !== savedState) {
        toast.error('Помилка безпеки. Спробуйте ще раз.');
        window.history.replaceState(null, '', window.location.pathname);
        sessionStorage.removeItem('google_oauth_state');
        sessionStorage.removeItem('google_oauth_redirect');
        sessionStorage.removeItem('google_oauth_nonce');
        return;
      }

      window.history.replaceState(null, '', window.location.pathname);
      sessionStorage.removeItem('google_oauth_state');
      sessionStorage.removeItem('google_oauth_redirect');
      sessionStorage.removeItem('google_oauth_nonce');

      googleAuthMutation.mutate(idToken);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initiateGoogleLogin = () => {
    const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!googleClientId) {
      console.error('Google Client ID not configured (NEXT_PUBLIC_GOOGLE_CLIENT_ID)');
      return;
    }

    const state =
      Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('google_oauth_state', state);
    sessionStorage.setItem('google_oauth_redirect', pathname);

    const redirectUri = window.location.origin + pathname;
    const scope = 'openid email profile';
    const responseType = 'id_token';
    const nonce =
      Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('google_oauth_nonce', nonce);

    const params = new URLSearchParams({
      client_id: googleClientId,
      redirect_uri: redirectUri,
      response_type: responseType,
      scope: scope,
      state: state,
      nonce: nonce,
    });

    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;

    window.location.href = googleAuthUrl;
  };

  return {
    initiateGoogleLogin,
    isPending: googleAuthMutation.isPending,
  };
}
