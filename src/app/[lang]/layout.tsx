import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { notFound } from 'next/navigation'
import Link from '@/components/LocaleLink'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import Pwa from '@/components/Pwa'
import { direction, getDictionary, hasLocale } from '@/i18n'
import '@/app/globals.css'

const BASE = 'https://www.moliosempire.com'
const LOCALES = ['ar', 'en', 'fr', 'es'] as const

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)
  const ogImage = lang === 'ar' ? `${BASE}/og-image.png` : `${BASE}/og-image-${lang}.png`

  return {
    metadataBase: new URL(BASE),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ar: `${BASE}/ar`,
        en: `${BASE}/en`,
        fr: `${BASE}/fr`,
        es: `${BASE}/es`,
        'x-default': `${BASE}/ar`,
      },
    },
    title: t.meta.homeTitle,
    description: t.meta.description,
    keywords: t.meta.keywords || [
      'social network', 'شبكة اجتماعية', 'réseau social', 
      'Molios Empire', 'Morocco', 'المغرب', 'Maroc',
      'E-commerce', 'تجارة إلكترونية', 'مغاربة العالم', 'Moroccan diaspora'
    ],
    authors: [{ name: 'Molios Empire' }],
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/apple-touch-icon.png',
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: `${BASE}/${lang}`,
      siteName: t.meta.siteName,
      images: [{ url: ogImage, width: 1200, height: 630, alt: t.meta.siteName }],
      locale: t.meta.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
    manifest: '/site.webmanifest',
    appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Molios Empire' },
    formatDetection: { telephone: false },
    verification: { google: 'q1F5eEvyq2I6IQhkUPdhDu6O8pfT5RPQcnv411WRIsE' },
  }
}
export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)

  return (
    <html lang={lang} dir={direction(lang)}>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Molios Empire',
              alternateName: 'موليوس إمباير',
              url: `${BASE}/${lang}`,
              inLanguage: ['ar', 'en', 'fr', 'es'],
              publisher: {
                '@type': 'Organization',
                name: 'Molios Empire',
                url: 'https://www.moliosempire.com',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.moliosempire.com/og-image.png',
                },
                sameAs: [
                  'https://www.instagram.com/moliosempire0/',
                  'https://www.facebook.com/MOLIOSEMPIRO',
                  'https://www.tiktok.com/@MOLIOSEMPIRE',
                ],
              },
            }),
          }}
        />
        {children}
        <Pwa />
        <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
          <div className="max-w-5xl mx-auto px-6 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <p className="text-white font-bold mb-3">🌍 Molios Empire</p>
              <p>{t.footer.tagline}</p>
              <div className="mt-4"><LanguageSwitcher current={lang} /></div>
            </div>
            <div>
              <p className="text-white font-bold mb-3">{t.nav.pages}</p>
              <ul className="space-y-2">
                <li><Link href="/landing" className="hover:text-white">{t.nav.homeB2B}</Link></li>
                <li><Link href="/pricing" className="hover:text-white">{t.nav.pricing}</Link></li>
                <li><Link href="/groups" className="hover:text-white">{t.nav.groups}</Link></li>
                <li><Link href="/about" className="hover:text-white">{t.nav.about}</Link></li>
                <li><Link href="/blog" className="hover:text-white">{t.nav.blog}</Link></li>
                <li><Link href="/newsletter" className="hover:text-white">{t.nav.newsletter}</Link></li>
                <li><Link href="/campaign" className="hover:text-white">{t.nav.freeCampaign}</Link></li>
                <li><Link href="/challenge" className="hover:text-white">90 Yawm Challenge</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-bold mb-3">{t.nav.helpSection}</p>
              <ul className="space-y-2">
                <li><Link href="/help" className="hover:text-white">{t.nav.helpCenter}</Link></li>
                <li><Link href="/privacy" className="hover:text-white">{t.nav.privacy}</Link></li>
                <li><Link href="/terms" className="hover:text-white">{t.nav.terms}</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-bold mb-3">{t.nav.contact}</p>
              <ul className="space-y-2">
                <li><a href="mailto:mohamedbennah1@gmail.com" className="hover:text-white">{t.nav.email}</a></li>
                <li><a href="https://www.instagram.com/moliosempire0/" className="hover:text-white">Instagram</a></li>
                <li><a href="https://www.facebook.com/MOLIOSEMPIRO" className="hover:text-white">Facebook</a></li>
                <li><a href="https://www.tiktok.com/@MOLIOSEMPIRE" className="hover:text-white">TikTok</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 py-4 text-center text-xs">{t.footer.rights}</div>
        </footer>
        <Analytics />
      </body>
    </html>
  )
}
