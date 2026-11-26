'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps, ReactNode } from 'react'
import { hasLocale, localizedPath, type Locale } from '@/i18n'

type Props = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string
  children: ReactNode
}

/** next/link that keeps the current locale prefix on every internal link. */
export default function LocaleLink({ href, children, ...props }: Props) {
  const pathname = usePathname() || '/'
  const segment = pathname.split('/')[1]
  const locale: Locale = hasLocale(segment) ? segment : 'ar'

  return (
    <Link href={localizedPath(locale, href)} {...props}>
      {children}
    </Link>
  )
}
