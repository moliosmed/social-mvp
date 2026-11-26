import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.meta.blogTitle, t.meta.description, '/blog')
}

export default async function BlogPage({ params }: P) {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  const posts = t.blogPosts as Record<string, { title: string; excerpt: string; category: string; read: string; date: string }>

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="inline-block bg-blue-600/20 text-blue-300 text-sm px-4 py-1.5 rounded-full mb-6">{t.blog.heading}</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{t.blog.title}</h1>
        <p className="text-gray-300">{t.blog.description}</p>
      </header>

      <section className="max-w-3xl mx-auto px-6 pb-16 space-y-6">
        {Object.entries(posts).map(([slug, p]) => (
          <Link key={slug} href={`/blog/${slug}`} className="block bg-gray-800/60 rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition">
            <div className="flex items-center gap-3 mb-3 text-xs">
              <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full">{p.category}</span>
              <span className="text-gray-500">{p.date}</span>
              <span className="text-gray-500">· {p.read}</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">{p.title}</h2>
            <p className="text-gray-300">{p.excerpt}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
