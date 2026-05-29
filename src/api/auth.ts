import { API, API_URL } from '@/common/constants/api';
import type { AuthResponse, GoogleAuthRequest } from '@/types';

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

  const data = (await res.json()) as TData;
  return { data };
}

export const authApi = {
  googleAuth: (body: GoogleAuthRequest) =>
    postJson<GoogleAuthRequest, AuthResponse>(API.auth.google, body),
};
