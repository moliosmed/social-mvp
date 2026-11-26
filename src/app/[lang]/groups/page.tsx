import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

type P = { params: Promise<{ lang: string }> }

import GroupsClient from '@/components/GroupsClient'

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDictionary(hasLocale(lang) ? lang : 'ar')
  return pageMeta(lang, t.metaExtra.groupsTitle, t.metaExtra.groupsDescription, '/groups')
}

export default async function GroupsPage({ params }: P) {
  await params
  return <GroupsClient />
}
