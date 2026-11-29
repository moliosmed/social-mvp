import type { Metadata } from 'next'
import { pageMeta } from '@/i18n'
import ChallengeApp from '@/components/ChallengeApp'
import '@/components/challenge.css'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const meta = lang === 'en'
    ? { title: '90-Day Challenge: From Zero to Your First Job', description: 'A 90-day web development plan: 3 projects, 1 portfolio, 0 excuses. Track your daily progress in Arabic, English or French.' }
    : lang === 'fr'
      ? { title: 'Défi 90 jours : de zéro à votre premier emploi', description: 'Un programme de développement web sur 90 jours : 3 projets, 1 portfolio, 0 excuse. Suivez votre progression en arabe, anglais ou français.' }
      : { title: '90 Yawm Kamla + Maraji3 — Barnamaj Tahadi', description: 'Khatta 90 yawm, 3 machari3, 1 portfolio, 0 a3dar. Min sifr ila awal khadma — bila hanan, ghir khedma.' }
  return pageMeta(
    lang,
    meta.title,
    meta.description,
    '/challenge'
  )
}

export default async function ChallengePage({ params }: P) {
  const { lang } = await params
  return <ChallengeApp lang={lang} />
}
