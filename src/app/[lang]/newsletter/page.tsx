import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

import NewsletterForm from '@/components/NewsletterForm'

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.metaExtra.newsletterTitle, t.metaExtra.newsletterDescription, '/newsletter')
}

export default async function NewsletterPage({ params }: P) {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  const n = t.newsletter

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <section className="max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
        <span className="inline-block bg-blue-600/20 text-blue-300 px-4 py-1.5 rounded-full text-sm mb-6">{n.eyebrow}</span>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
          {n.titleA}<br /><span className="text-blue-400">{n.titleB}</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">{n.subtitle}</p>

        <NewsletterForm />

        <div className="grid sm:grid-cols-2 gap-4 mt-16 text-right">
          {n.what.map((w) => (
            <div key={w.title} className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
              <p className="text-2xl mb-2">{w.icon}</p>
              <h2 className="font-bold mb-1">{w.title}</h2>
              <p className="text-sm text-gray-400">{w.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-gray-500 text-sm">
          {n.question}{' '}
          <Link href="/help" className="text-blue-400 hover:text-blue-300">{t.nav.helpCenter}</Link>
        </p>
      </section>
    </div>
  )
}
