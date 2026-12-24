import { NextResponse, type NextRequest } from 'next/server'

const locales = ['ar', 'en', 'fr', 'es'] as const
type Locale = (typeof locales)[number]
const DEFAULT: Locale = 'ar'

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get('NEXT_LOCALE')?.value
  if (saved && (locales as readonly string[]).includes(saved)) return saved as Locale

  const accept = request.headers.get('accept-language') ?? ''
  // Only look at the first (highest quality) language to avoid odd matches.
  if (/^\s*fr\b/i.test(accept)) return 'fr'
  if (/^\s*en\b/i.test(accept)) return 'en'
  return DEFAULT
}

/** Next.js 16 file convention (formerly middleware.ts). */
export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase()
  if (host === 'app.moliosempire.com') {
    const target = new URL('https://expense-tracker-murex-beta-21.vercel.app')
    target.pathname = request.nextUrl.pathname
    target.search = request.nextUrl.search
    return NextResponse.redirect(target, 302)
  }

  const { pathname } = request.nextUrl
  if ((locales as readonly string[]).includes(pathname.split('/')[1])) {
    return NextResponse.next()
  }

  const locale = preferredLocale(request)
  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`

  const response = NextResponse.redirect(url)
  response.cookies.set('NEXT_LOCALE', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
  return response
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
