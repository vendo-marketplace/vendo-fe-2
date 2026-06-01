import { API, API_URL } from '@/common/constants/api';
import type { AuthRequest, AuthResponse, GoogleAuthRequest } from '@/types';

type ApiResponse<T> = { data: T };

async function postJson<TBody, TData>(path: string, body: TBody): Promise<ApiResponse<TData>> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const payload = await res.json().catch(() => ({}));
    throw { response: { data: payload } };
  }

  const rawBody = (await res.text()).trim();
  const data = (rawBody ? JSON.parse(rawBody) : undefined) as TData;
  return { data };
}


export const authApi = {
  signIn: (body: AuthRequest) => postJson<AuthRequest, AuthResponse>(API.auth.signIn, body),

  signUp: (body: AuthRequest) => postJson<AuthRequest, void>(API.auth.signUp, body),

  googleAuth: (body: GoogleAuthRequest) =>
    postJson<GoogleAuthRequest, AuthResponse>(API.auth.google, body),
};

export const passwordApi = {
  forgotPassword: async (email: string) => {
    const url = new URL(`${API_URL}${API.password.forgot}`);
    url.searchParams.set('email', email);

    const res = await fetch(url.toString(), {
      method: 'POST',
    });

    if (!res.ok) {
      const payload = await res.json().catch(() => ({}));
      throw { response: { data: payload } };
    }

    return { data: undefined };
  },

  resendOtp: async (email: string) => {
    const url = new URL(`${API_URL}${API.password.resendOtp}`);
    url.searchParams.set('email', email);

    const res = await fetch(url.toString(), {
      method: 'PUT',
    });

    if (!res.ok) {
      const payload = await res.json().catch(() => ({}));
      throw { response: { data: payload } };
    }

    return { data: undefined };
  },

  resetPassword: async (otp: string, body: { password: string }) => {
    const url = new URL(`${API_URL}${API.password.reset}`);
    url.searchParams.set('otp', otp);

    const res = await fetch(url.toString(), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const payload = await res.json().catch(() => ({}));
      throw { response: { data: payload } };
    }

    return { data: undefined };
  },
};