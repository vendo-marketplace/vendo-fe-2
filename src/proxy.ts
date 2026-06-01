import type { NextRequest } from "next/server"
// eslint-disable-next-line no-duplicate-imports
import { NextResponse } from "next/server"
import { defaultLocale, prefixedLocales } from "@/i18n/config"

const localeFreePrefixes = ["/auth", "/auth-forgot-password", "/catalog", "/dashboard", "/api"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname === "/" ||
    localeFreePrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    )
  ) {
    return NextResponse.next()
  }

  // Check if the path already has a locale prefix (/en)
  const hasLocalePrefix = prefixedLocales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  )

  // If locale prefix found — pass through (Next.js matches the [lang] segment)
  if (hasLocalePrefix) return NextResponse.next()

  // Default locale (uk) — rewrite internally, browser URL stays unchanged
  // / → /uk, /products → /uk/products
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.rewrite(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip static files, api routes, _next internals
    "/((?!_next/static|_next/image|api|favicon.ico|.*\\..*).+|$)",
  ],
}
