import type { Metadata } from 'next'

// Localized SEO metadata for the Rafiq pages (ar/en/fr/es).
// Lives in a Server Component layout because the pages themselves are Client Components.
const META: Record<string, { title: string; description: string; locale: string }> = {
  ar: { title: 'رفيق | مساعدك الذكي بالدارجة', description: 'رفيق: مساعد شخصي ذكي بالدارجة والعربية. اسأله عن مطعم، مقهى، عطلة أو أي قرار يومي — يعطيك 3-4 خيارات مع إيجابيات وسلبيات وتوصية.', locale: 'ar_MA' },
  en: { title: 'Rafiq | Your Smart Assistant in Darija', description: 'Rafiq: your personal AI companion in Darija, Arabic, English, French and Spanish. Ask about restaurants, cafés, holidays or any daily decision — get 3-4 options with pros, cons and a recommendation.', locale: 'en_US' },
  fr: { title: 'Rafiq | Votre assistant intelligent en darija', description: 'Rafiq : votre compagnon IA personnel en darija, arabe, anglais, français et espagnol. Restaurants, cafés, vacances ou toute décision du quotidien — 3 à 4 options avec avantages, inconvénients et recommandation.', locale: 'fr_MA' },
  es: { title: 'Rafiq | Tu asistente inteligente en dariya', description: 'Rafiq: tu compañero personal de IA en dariya, árabe, inglés, francés y español. Pregunta por restaurantes, cafés, vacaciones o cualquier decisión diaria — 3-4 opciones con pros, contras y una recomendación.', locale: 'es_ES' },
}

const LANGS = ['ar', 'en', 'fr', 'es'] as const

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const code = (LANGS as readonly string[]).includes(lang) ? lang : 'ar'
  const meta = META[code]
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${code}/rafiq`,
      languages: {
        ar: 'https://www.moliosempire.com/ar/rafiq',
        en: 'https://www.moliosempire.com/en/rafiq',
        fr: 'https://www.moliosempire.com/fr/rafiq',
        es: 'https://www.moliosempire.com/es/rafiq',
        'x-default': 'https://www.moliosempire.com/ar/rafiq',
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: meta.locale,
    },
  }
}

export default function RafiqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
