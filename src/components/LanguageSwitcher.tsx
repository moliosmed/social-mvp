'use client'

import { usePathname, useRouter } from 'next/navigation'
import { locales, localeLabels, type Locale } from '@/i18n'

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname() || '/'
  const router = useRouter()

  const change = (next: Locale) => {
    const rest = pathname.replace(/^\/(ar|en|fr)(?=\/|$)/, '') || '/'
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`
    router.push(next === 'ar' && rest === '/' ? '/ar' : `/${next}${rest}`)
    router.refresh()
  }

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Language / اللغة / Langue">
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => change(locale)}
          aria-pressed={locale === current}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
            locale === current
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
          }`}
        >
          {localeLabels(locale)}
        </button>
      ))}
    </div>
  )
}
