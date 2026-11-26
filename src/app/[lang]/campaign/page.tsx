import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.metaExtra.campaignTitle, t.metaExtra.campaignDescription, '/campaign')
}

export default async function CampaignPage({ params }: P) {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  const c = t.campaign

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="inline-block bg-green-600/20 text-green-300 text-sm px-4 py-1.5 rounded-full mb-6">{c.eyebrow}</div>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">{c.titleA}<span className="text-green-400"> {c.titleB}</span></h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">{c.subtitle}</p>
        <Link href="/" className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-10 py-4 rounded-full text-lg transition">{c.cta}</Link>
      </header>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">{c.stepsTitle}</h2>
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {c.steps.map((s) => (
            <div key={s.t} className="bg-gray-800/60 rounded-2xl p-8 border border-gray-700">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-3">{s.t}</h3>
              <p className="text-gray-300">{s.d}</p>
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold mb-8 text-center">{c.rewardsTitle}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {c.rewards.map((r) => (
            <div key={r.n} className="bg-green-600/10 rounded-2xl p-6 border border-green-500/30 text-center">
              <div className="text-3xl font-extrabold text-green-400 mb-1">{r.n}</div>
              <div className="text-sm text-gray-400 mb-2">{r.label}</div>
              <div className="text-sm font-bold">{r.reward}</div>
            </div>
          ))}
        </div>

        <div className="bg-gray-800/60 rounded-2xl p-8 border border-gray-700 mb-16">
          <h2 className="text-2xl font-bold mb-4">{c.rulesTitle}</h2>
          <ul className="space-y-3 text-gray-300">
            {c.rules.map((r) => <li key={r}>✅ {r}</li>)}
          </ul>
        </div>

        <div className="text-center bg-green-600/20 rounded-2xl p-10 border border-green-500/30">
          <h2 className="text-2xl font-bold mb-4">{c.readyTitle}</h2>
          <Link href="/" className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-full transition">{c.readyCta}</Link>
        </div>
      </section>
    </div>
  )
}
