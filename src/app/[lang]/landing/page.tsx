import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.metaExtra.landingTitle, t.metaExtra.landingDescription, '/landing')
}

export default async function Landing({ params }: P) {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  const l = t.landing
  const plans = [l.plan1, l.plan2, l.plan3]

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="max-w-5xl mx-auto px-6 py-16 text-center">
        <div className="inline-block bg-blue-600/20 text-blue-300 text-sm px-4 py-1.5 rounded-full mb-6">{l.eyebrow}</div>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          {l.titleA}<br /><span className="text-blue-500">{l.titleB}</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">{l.subtitle}</p>
        <div className="flex flex-wrap justify-center gap-6 mb-14">
          <div><p className="text-3xl font-bold">+500</p><p className="text-sm text-gray-400">{l.stat1}</p></div>
          <div><p className="text-3xl font-bold">+50</p><p className="text-sm text-gray-400">{l.stat2}</p></div>
          <div><p className="text-3xl font-bold">24/7</p><p className="text-sm text-gray-400">{l.stat3}</p></div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="sr-only">{l.featuresTitle}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {l.features.map((f) => (
            <div key={f.t} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.t}</h3>
              <p className="text-sm text-gray-400">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-center mb-10">{l.plansTitle}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={p.name} className={`rounded-2xl p-6 border ${i === 1 ? 'bg-blue-600 border-blue-500 scale-105' : 'bg-gray-800 border-gray-700'}`}>
              {i === 1 && <div className="text-xs font-bold bg-yellow-400 text-gray-900 inline-block px-3 py-1 rounded-full mb-4">{l.recommended}</div>}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="text-4xl font-extrabold my-4">{i === 0 ? '$0' : i === 1 ? '$15' : '$30'}<span className="text-base font-normal opacity-70">{l.period}</span></p>
              <ul className="space-y-2 mb-6 text-sm">
                {p.features.map((f) => <li key={f} className="flex items-center gap-2"><span className="text-blue-400">✓</span>{f}</li>)}
              </ul>
              <Link href="/pricing" className={`block text-center py-2.5 rounded-lg font-semibold transition ${i === 1 ? 'bg-white text-blue-600 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center pb-20 px-6">
        <h2 className="text-3xl font-bold mb-4">{l.ctaTitle}</h2>
        <p className="text-gray-300 mb-8">{l.ctaText}</p>
        <Link href="/" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">{l.ctaButton}</Link>
        <p className="mt-10 text-sm text-gray-500">{l.footerNote}</p>
      </section>
    </div>
  )
}
