'use client'

import { useParams } from 'next/navigation'
import { getDictionary, localeOf } from './index'

/** Translate a UI string written in the source (Arabic) locale. */
export function useT() {
  const params = useParams<{ lang: string }>()
  const dict = getDictionary(localeOf(params?.lang))
  const ui = dict.ui as Record<string, string>

  return (source: string): string => ui[source] ?? source
}
