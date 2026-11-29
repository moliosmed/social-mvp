import type { Metadata } from 'next'
import { pageMeta } from '@/i18n'
import ChallengeApp from '@/components/ChallengeApp'
import '@/components/challenge.css'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  return pageMeta(
    lang,
    '90 Yawm Kamla + Maraji3 — Barnamaj Tahadi',
    'Khatta 90 yawm, 3 machari3, 1 portfolio, 0 a3dar. Min sifr ila awal khadma — bila hanan, ghir khedma.',
    '/challenge'
  )
}

export default function ChallengePage() {
  return <ChallengeApp />
}
