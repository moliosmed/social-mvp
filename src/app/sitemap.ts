import type { MetadataRoute } from 'next'

const BASE = 'https://www.moliosempire.com'
const locales = ['ar', 'en', 'fr', 'es'] as const
const routes = [
  '', '/landing', '/pricing', '/about', '/help', '/privacy', '/terms',
  '/newsletter', '/blog', '/campaign', '/challenge', '/rafiq',
]
const posts = [
  'whatsapp-business-ma', 'instagram-reels-ma', 'email-marketing-ma',
  'google-my-business-ma', 'freelance-morocco', 'morocco-social-media',
  'online-money-ma', 'ecommerce-payments', 'ecommerce-morocco',
  'social-media-tips', 'moliosempire-features', 'dropshipping-guide',
  'content-marketing', 'grow-store', 'product-selection',
  'personal-brand', 'social-income',
  'arabic-social-network-diaspora', 'social-network-moroccan-entrepreneurs',
  'personal-brand-moroccan-creator-abroad', 'arabic-community-building-global-brands',
  'arabic-first-community-platform', 'marketing-to-moroccan-diaspora', 'localization-checklist-darija',
  '90-day-web-dev-challenge', 'developer-portfolio-that-gets-hired', 'learn-to-code-in-arabic',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...routes, ...posts.map((slug) => `/blog/${slug}`)]

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path === '' ? 'daily' : path.startsWith('/blog/') ? 'monthly' : 'weekly',
      priority: path === '' ? 1 : path.startsWith('/blog/') ? 0.6 : 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE}/${l}${path}`])),
      },
    }))
  )
}
