import type { NextRequest } from 'next/server'
import { dictionaries, hasLocale } from './index'

export function requestLocale(req: NextRequest) {
  const saved = req.cookies.get('NEXT_LOCALE')?.value
  if (saved && hasLocale(saved)) return saved
  const accept = req.headers.get('accept-language') ?? ''
  if (/^\s*fr\b/i.test(accept)) return 'fr'
  if (/^\s*en\b/i.test(accept)) return 'en'
  return 'ar'
}

/** Translate a server-side UI message using the request locale. */
export function serverT(req: NextRequest, source: string): string {
  const ui = dictionaries[requestLocale(req)].ui as Record<string, string>
  return ui[source] ?? source
}
