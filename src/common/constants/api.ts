export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? ''

export const API = {
  auth: {
    signUp:    '/auth/sign-up',
    signIn:    '/auth/sign-in',
    refresh:   '/auth/refresh',
    google:    '/auth/google',
    complete:  '/auth/complete',
  },
  password: {
    forgot:    '/password/forgot',
    reset:     '/password/reset',
    resendOtp: '/password/resend-otp',
  },
  verification: {
    sendOtp:   '/verification/send-otp',
    validate:  '/verification/validate',
    resendOtp: '/verification/resend-otp',
  },
} as const
