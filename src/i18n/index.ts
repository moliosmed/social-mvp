import type { Metadata } from 'next'
import ar from './dictionaries/ar.json'
import en from './dictionaries/en.json'
import fr from './dictionaries/fr.json'
import es from './dictionaries/es.json'

export const locales = ['ar', 'en', 'fr', 'es'] as const
export type Locale = (typeof locales)[number]

export const dictionaries = { ar, en, fr, es }
export type Dictionary = typeof ar

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function localeOf(value?: string): Locale {
  return value && hasLocale(value) ? value : 'ar'
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] as Dictionary
}

export function direction(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr'
}

export function localeLabels(locale: Locale): string {
  return locale === 'ar' ? 'العربية' : locale === 'en' ? 'English' : locale === 'fr' ? 'Français' : 'Español'
}

export function localizedPath(locale: Locale, path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path
  if (path === '/' || path === '') return `/${locale}`
  if (path === `/${locale}` || path.startsWith(`/${locale}/`)) return path
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`
}

const SITE = 'https://www.moliosempire.com'

/** Locale-aware page metadata with canonical + hreflang alternates. */
export function pageMeta(lang: string, title: string, description: string, path: string, image?: string): Metadata {
  const locale: Locale = hasLocale(lang) ? lang : 'ar'
  const languages: Record<string, string> = {
    ar: `${SITE}/ar${path}`,
    en: `${SITE}/en${path}`,
    fr: `${SITE}/fr${path}`,
    es: `${SITE}/es${path}`,
    'x-default': `${SITE}/ar${path}`,
  }
  return {
    title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      title,
      description,
      url: `${SITE}/${locale}${path}`,
      siteName: 'Molios Empire',
      locale: dictionaries[locale].meta.locale,
      type: 'website',
      ...(image ? { images: [{ url: `${SITE}${image}`, width: 1200, height: 630, alt: title }] } : {}),
    },
  }
}
