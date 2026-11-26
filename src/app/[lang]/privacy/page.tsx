import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.metaExtra.privacyTitle, t.metaExtra.privacyDescription, '/privacy')
}

export default async function Page({ params }: P) {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  const sections = t.legal.privacy

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{t.legal.privacyTitle}</h1>
        <p className="text-gray-300">{t.legal.lastUpdated}</p>
      </header>
      <section className="max-w-3xl mx-auto px-6 pb-16 space-y-6">
        {sections.map((s) => (
          <div key={s.t} className="bg-gray-800/60 rounded-2xl p-8 border border-gray-700">
            <h2 className="text-xl font-bold mb-3">{s.t}</h2>
            <p className="text-gray-300 leading-relaxed">{s.d}</p>
          </div>
        ))}
        <div className="text-center pt-8">
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full transition">
            {t.auth.signUpFree}
          </Link>
        </div>
      </section>
    </div>
  )
}
