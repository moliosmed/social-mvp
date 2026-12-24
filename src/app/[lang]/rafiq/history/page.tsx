'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { getDictionary, localeOf } from '@/i18n'

interface Conversation {
  id: string
  session_id: string
  user_id: string
  title: string
  created_at: string
  updated_at: string
}

interface Message {
  id: number
  conversation_id: string
  sender: 'user' | 'rafiq'
  text: string
  data: any
  created_at: string
}

// Localized UI strings (same languages as the Rafiq chat page)
const UI = {
  ar: { title: 'سجل المحادثات', loading: 'جاري التحميل...', empty: 'ما كاين حتى محادثة. ابدأ محادثة جديدة مع رفيق!', del: 'حذف', confirm: 'تأكيد الحذف؟', close: 'إغلاق', you: 'أنت', rafiq: 'رفيق', dateLocale: 'ar-MA' },
  en: { title: 'Conversation History', loading: 'Loading...', empty: 'No conversations yet. Start a new chat with Rafiq!', del: 'Delete', confirm: 'Confirm deletion?', close: 'Close', you: 'You', rafiq: 'Rafiq', dateLocale: 'en-US' },
  fr: { title: 'Historique des conversations', loading: 'Chargement...', empty: 'Aucune conversation. Commencez une nouvelle discussion avec Rafiq !', del: 'Supprimer', confirm: 'Confirmer la suppression ?', close: 'Fermer', you: 'Vous', rafiq: 'Rafiq', dateLocale: 'fr-FR' },
  es: { title: 'Historial de conversaciones', loading: 'Cargando...', empty: 'Sin conversaciones aún. ¡Inicia una nueva conversación con Rafiq!', del: 'Eliminar', confirm: '¿Confirmar eliminación?', close: 'Cerrar', you: 'Tú', rafiq: 'Rafiq', dateLocale: 'es-ES' },
} as const

type UiLang = keyof typeof UI
const RTL_LANGS = ['ar', 'he', 'fa', 'ur', 'ps']

function normalizeLang(code?: string): UiLang {
  const base = (code || '').toLowerCase().split(/[-_]/)[0]
  if (base === 'ar' || base === 'en' || base === 'fr' || base === 'es') return base as UiLang
  return 'en'
}

export default function HistoryPage() {
  const params = useParams<{ lang: string }>()
  const locale = localeOf(params?.lang)

  const [uiLang, setUiLang] = useState<UiLang>(() => {
    if (locale && normalizeLang(locale)) return normalizeLang(locale)
    if (typeof navigator !== 'undefined') return normalizeLang(navigator.language)
    return 'en'
  })
  const t = UI[uiLang]
  const isRtl = RTL_LANGS.includes(uiLang)

  useEffect(() => {
    document.documentElement.lang = uiLang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [uiLang, isRtl])

  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [showModal, setShowModal] = useState(false)

  const fetchConversations = async () => {
    try {
      const res = await fetch('/api/rafiq/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: 'demo' })
      })
      const data = await res.json()
      if (data.conversations) setConversations(data.conversations)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  const fetchMessages = async (convId: string) => {
    try {
      const res = await fetch('/api/rafiq/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation_id: convId })
      })
      const data = await res.json()
      if (data.messages) setMessages(data.messages)
    } catch (e) { console.error(e) }
  }

  const handleOpen = (conv: Conversation) => {
    setSelectedConv(conv)
    fetchMessages(conv.id)
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm(t.confirm)) return
    try {
      await fetch('/api/rafiq/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation_id: id })
      })
      fetchConversations()
    } catch (e) { console.error(e) }
  }

  useEffect(() => { fetchConversations() }, [])

  return (
    <div className="flex flex-col h-screen bg-slate-50 p-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="bg-indigo-600 p-4 rounded-xl mb-4 text-white font-bold flex items-center gap-2">
        <span>📜</span> {t.title}
        <a href={`/${uiLang}/rafiq`} className="ms-auto bg-white/20 text-white text-sm rounded-lg px-3 py-1 hover:bg-white/30">
          {t.rafiq}
        </a>
      </header>
      
      {loading ? (
        <div className="flex-1 flex items-center justify-center">{t.loading}</div>
      ) : conversations.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-500">
          {t.empty}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-3">
          {conversations.map((c) => (
            <div key={c.id} className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer" 
                 onClick={() => handleOpen(c)} onContextMenu={(e) => { e.preventDefault(); handleDelete(c.id) }}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-indigo-700 truncate">{c.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {new Date(c.updated_at).toLocaleString(t.dateLocale)}
                  </p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(c.id) }} 
                        className="text-red-500 hover:text-red-700 p-2" title={t.del}>
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && selectedConv && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="bg-indigo-600 p-4 rounded-t-2xl text-white flex items-center justify-between">
              <h2 className="font-bold">{selectedConv.title}</h2>
              <button onClick={() => setShowModal(false)} className="text-white hover:text-slate-200">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[60vh]">
              {messages.map((m) => (
                <div key={m.id} className={`flex gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${m.sender === 'user' ? 'bg-slate-200' : 'bg-indigo-100'}`}>
                    {m.sender === 'user' ? t.you : t.rafiq}
                  </div>
                  <div className={`px-4 py-2 rounded-2xl ${m.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border rounded-tl-none'} max-w-[80%]`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl hover:bg-slate-200">{t.close}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
