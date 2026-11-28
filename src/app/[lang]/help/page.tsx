import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.meta.helpTitle, t.help.description, '/help')
}

export default async function HelpPage({ params }: P) {
  const { lang } = await params
  const locale = hasLocale(lang) ? lang : 'ar'
  const t = getDictionary(locale)

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: locale,
            mainEntity: t.help.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />
      <header className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="inline-block bg-blue-600/20 text-blue-300 text-sm px-4 py-1.5 rounded-full mb-6">
          {t.help.heading}
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{t.help.subtitle}</h1>
        <p className="text-gray-300">{t.help.description}</p>
      </header>

      <section className="max-w-3xl mx-auto px-6 pb-16 space-y-4">
        {t.help.faq.map((f) => (
          <details key={f.q} className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700 group">
            <summary className="font-bold text-lg cursor-pointer list-none flex justify-between items-center">
              {f.q}
              <span className="text-blue-400 group-open:rotate-45 transition">+</span>
            </summary>
            <p className="text-gray-300 mt-3 leading-relaxed">{f.a}</p>
          </details>
        ))}

        <div className="text-center bg-blue-600/20 rounded-2xl p-10 border border-blue-500/30 mt-10">
          <h2 className="text-2xl font-bold mb-4">{t.help.stillQuestion}</h2>
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full transition">
            {t.auth.signUpFree}
          </Link>
        </div>
      </section>
    </div>
  )
}
