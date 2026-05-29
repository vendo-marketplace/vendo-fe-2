import toast from 'react-hot-toast';

import type { ApiError } from '@/types';

export function handleApiError(error: unknown): void {
  const err = error as { response?: { data?: ApiError }; message?: string };
  const message =
    err.response?.data?.message ??
    err.message ??
    'Сталася помилка. Спробуйте ще раз.';

  toast.error(message);
}
