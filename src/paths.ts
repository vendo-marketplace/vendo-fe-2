export const DEFAULT_CATALOG_CATEGORY = "electronics"

export const paths = {
  home: "/catalog",
  dashboard: "/dashboard",
  catalog: {
    root: "/catalog",
    category: (id: string) => (id === DEFAULT_CATALOG_CATEGORY ? "/catalog" : `/catalog/${id}`),
  },
  auth: {
    login: "/auth/login",
    signup: "/auth/signup",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
  },
} as const
