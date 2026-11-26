'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import Auth from '@/components/Auth'
import Feed from '@/components/Feed'
import { getDictionary, localeOf } from '@/i18n'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const params = useParams<{ lang: string }>()
  const locale = localeOf(params?.lang)
  const t = getDictionary(locale)
  const supabase = createClient()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }
    checkUser()
  }, [])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center"><p className="text-xl">{t.home.loading}</p></div>
  }

  if (!user) return <Auth />
  return <Feed />
}
