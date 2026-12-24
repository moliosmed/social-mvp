'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { getDictionary, localeOf } from '@/i18n'

export default function InfluencersPage() {
  const [influencers, setInfluencers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const params = useParams<{ lang: string }>()
  const locale = localeOf(params?.lang)
  const t = getDictionary(locale)
  const supabase = createClient()

  useEffect(() => {
    const fetchInfluencers = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, username, influencer_niche')
        .eq('is_influencer', true)
      
      if (data) setInfluencers(data)
      setLoading(false)
    }
    fetchInfluencers()
  }, [])

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">مؤثرو Molios Empire</h1>
      
      {loading ? (
        <p>جاري تحميل المؤثرين...</p>
      ) : influencers.length === 0 ? (
        <p>لا يوجد مؤثرون مسجلون حالياً.</p>
      ) : (
        <div className="grid gap-4">
          {influencers.map((inf) => (
            <div key={inf.id} className="p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="font-bold text-lg">{inf.username}</h2>
              <p className="text-sm text-gray-600 mb-3">التخصص: {inf.influencer_niche}</p>
              <a 
                href={`https://wa.me/?text=مرحبا، بغيت نتواصل معك بخصوص إعلان على Molios Empire`} 
                target="_blank"
                className="inline-block bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
              >
                تواصل واتساب 💬
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
