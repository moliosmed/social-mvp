import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

import PricingClient from '@/components/PricingClient'

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.meta.pricingTitle, t.meta.description, '/pricing')
}

export default async function PricingPage({ params }: P) {
  await params
  return <PricingClient />
}
