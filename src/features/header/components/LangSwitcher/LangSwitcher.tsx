"use client"

import { usePathname, useRouter } from "next/navigation"
import { locales, defaultLocale, type Locale } from "@/i18n/config"

const labels: Record<Locale, string> = {
  uk: "УКР",
  en: "ENG",
}

function getCurrentLocale(pathname: string): Locale {
  for (const locale of locales) {
    if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
      return locale
    }
  }
  return defaultLocale
}

function switchLocale(pathname: string, next: Locale): string {
  const current = getCurrentLocale(pathname)

  // Strip the current locale prefix if present
  const stripped =
    current !== defaultLocale ? pathname.replace(new RegExp(`^/${current}`), "") || "/" : pathname

  /// Add new locale prefix (default locale has no prefix)
  return next === defaultLocale ? stripped : `/${next}${stripped}`
}

export function LangSwitcher() {
  const pathname = usePathname()
  const router = useRouter()
  const current = getCurrentLocale(pathname)

  return (
    <div className="flex items-center gap-1">
      {locales.map((locale) => (
        <button
          key={locale}
          onClick={() => router.push(switchLocale(pathname, locale))}
          className={[
            "px-2 py-1 text-xs font-medium rounded-md transition-colors",
            locale === current
              ? "bg-brand-600 text-white"
              : "text-neutral-500 hover:text-foreground hover:bg-neutral-100",
          ].join(" ")}
        >
          {labels[locale]}
        </button>
      ))}
    </div>
  )
}
