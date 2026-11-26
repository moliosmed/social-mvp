import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.meta.aboutTitle, t.meta.description, '/about')
}

export default async function AboutPage({ params }: P) {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="inline-block bg-blue-600/20 text-blue-300 text-sm px-4 py-1.5 rounded-full mb-6">
          {t.about.storyEyebrow}
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          {t.about.storyTitle}
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">{t.about.storyBody}</p>
      </header>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-800/60 rounded-2xl p-8 border border-gray-700">
            <h2 className="text-2xl font-bold mb-3">{t.about.missionEyebrow}</h2>
            <p className="text-gray-300 leading-relaxed">{t.about.missionBody}</p>
          </div>
          <div className="bg-gray-800/60 rounded-2xl p-8 border border-gray-700">
            <h2 className="text-2xl font-bold mb-3">{t.about.visionEyebrow}</h2>
            <p className="text-gray-300 leading-relaxed">{t.about.visionBody}</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-8 text-center">{t.about.valuesEyebrow}</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {t.about.values.map((v) => (
            <div key={v.title} className="bg-gray-800/40 rounded-2xl p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-3">{v.icon}</div>
              <h3 className="font-bold mb-2">{v.title}</h3>
              <p className="text-sm text-gray-400">{v.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center bg-blue-600/20 rounded-2xl p-10 border border-blue-500/30">
          <h2 className="text-2xl font-bold mb-4">{t.auth.joinToday}</h2>
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full transition">
            {t.auth.signUpFree}
          </Link>
        </div>
      </section>
    </div>
  )
}
