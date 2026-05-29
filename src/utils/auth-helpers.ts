import Cookies from 'js-cookie';

const ACCESS_TOKEN_KEY = 'accessToken';

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') {
    return Boolean(Cookies.get(ACCESS_TOKEN_KEY));
  }
  return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY) || Cookies.get(ACCESS_TOKEN_KEY));
}

export function setAuthTokens(accessToken: string, refreshToken: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem('refreshToken', refreshToken);
  Cookies.set(ACCESS_TOKEN_KEY, accessToken, { sameSite: 'lax' });
}

export function clearAuthTokens(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem('refreshToken');
  Cookies.remove(ACCESS_TOKEN_KEY);
}
