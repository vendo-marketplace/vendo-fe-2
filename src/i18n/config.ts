export const locales = ["uk", "en"] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "uk"

// Locales that appear in the URL prefix (default locale has no prefix)
export const prefixedLocales = locales.filter((l) => l !== defaultLocale)
