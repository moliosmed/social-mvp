'use client'

import { useState, useRef, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { getDictionary, localeOf } from '@/i18n'

interface Option {
  id: string
  title: string
  pro: string
  con: string
  location?: { lat: number; lng: number }
  source?: string
}

interface MessageData {
  clarifying_question?: string
  options?: Option[]
  recommendation?: { option_id: string; reason: string }
  caution_note?: string
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'rafiq'
  data?: MessageData
}

const UI = {
  ar: {
    greeting: 'سلام! أنا رفيق، كيف يمكنني مساعدتك؟',
    placeholder: 'اكتب هنا...',
    send: 'إرسال',
    listen: 'استمع',
    listenQuestion: 'استمع للسؤال',
    listenOptions: 'استمع للخيارات',
    map: 'عرض على الخريطة',
    suggestions: 'هاك بعض الاقتراحات:',
    header: 'Rafiq | رفيق',
    history: 'سجل المحادثات',
  },
  en: {
    greeting: "Hi! I'm Rafiq. How can I help you?",
    placeholder: 'Type here...',
    send: 'Send',
    listen: 'Listen',
    listenQuestion: 'Listen to question',
    listenOptions: 'Listen to options',
    map: 'Show on map',
    suggestions: 'Here are some suggestions:',
    header: 'Rafiq',
    history: 'Conversation history',
  },
  fr: {
    greeting: "Salut ! Je suis Rafiq. Comment puis-je vous aider ?",
    placeholder: 'Écrivez ici...',
    send: 'Envoyer',
    listen: 'Écouter',
    listenQuestion: 'Écouter la question',
    listenOptions: 'Écouter les options',
    map: 'Voir sur la carte',
    suggestions: 'Voici quelques suggestions :',
    header: 'Rafiq',
    history: 'Historique des conversations',
  },
  es: {
    greeting: '¡Hola! Soy Rafiq. ¿Cómo puedo ayudarte?',
    placeholder: 'Escribe aquí...',
    send: 'Enviar',
    listen: 'Escuchar',
    listenQuestion: 'Escuchar la pregunta',
    listenOptions: 'Escuchar las opciones',
    map: 'Ver en el mapa',
    suggestions: 'Aquí tienes algunas sugerencias:',
    header: 'Rafiq',
    history: 'Historial de conversaciones',
  },
} as const

type UiLang = keyof typeof UI

const RTL_LANGS = ['ar', 'he', 'fa', 'ur', 'ps']

function normalizeLang(code?: string): UiLang {
  const base = (code || '').toLowerCase().split(/[-_]/)[0]
  if (base === 'ar' || base === 'en' || base === 'fr' || base === 'es') return base as UiLang
  return 'en'
}

function getOptionIcon(title: string): string {
  const t = title.toLowerCase()
  if (t.includes('قهوة') || t.includes('coffee') || t.includes('café') || t.includes('cafe') || t.includes('café') || t.includes('咖啡') || t.includes('кофе') || t.includes('コーヒー')) return '☕'
  if (t.includes('مطعم') || t.includes('restaurant') || t.includes('أكل') || t.includes('food') || t.includes('ماكلا') || t.includes('تعش') || t.includes('عشاء') || t.includes('餐厅') || t.includes('ресторан') || t.includes('レストラン')) return '🍽️'
  if (t.includes('طبيع') || t.includes('طبيعة') || t.includes('جبل') || t.includes('بحر') || t.includes('حديقة') || t.includes('park') || t.includes('nature')) return '🌲'
  return '📍'
}

export default function RafiqPage() {
  const params = useParams<{ lang: string }>()
  const locale = localeOf(params?.lang)
  
  // Detect the visitor's language: browser language wins if supported, otherwise URL locale
  const [uiLang, setUiLang] = useState<UiLang>(() => {
    // Priority: 1) URL locale (from route), 2) Browser language
    if (locale && normalizeLang(locale)) {
      return normalizeLang(locale)
    }
    if (typeof navigator !== 'undefined') {
      const browser = normalizeLang(navigator.language)
      if (browser) return browser
    }
    return 'en'
  })
  const t = UI[uiLang]
  const isRtl = RTL_LANGS.includes(uiLang)

  useEffect(() => {
    // Keep <html dir>/lang in sync with the detected language
    document.documentElement.lang = uiLang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [uiLang, isRtl])
  
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: t.greeting, sender: 'rafiq' }
  ])
  const [input, setInput] = useState('')
  const recognition = useRef<any>(null)
  const [isListening, setIsListening] = useState(false)

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = uiLang === 'ar' ? 'ar-SA' : uiLang === 'fr' ? 'fr-FR' : uiLang === 'es' ? 'es-ES' : 'en-US'
      u.rate = 0.9
      window.speechSynthesis.speak(u)
    }
  }

  const toggleListening = () => {
    if (!recognition.current) {
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (!SR) { alert('المتصفح لا يدعم هذه الخاصية'); return }
      recognition.current = new SR()
      recognition.current.continuous = false
      const langMap: Record<string, string> = { ar: 'ar-MA', en: 'en-US', fr: 'fr-FR', es: 'es-ES' }
      recognition.current.lang = langMap[uiLang] || 'en-US'
      recognition.current.onresult = (e: any) => setInput(e.results[0][0].transcript)
      recognition.current.onend = () => setIsListening(false)
    }
    if (isListening) { recognition.current.stop() }
    else { recognition.current.start(); setIsListening(true) }
  }

  const handleSend = async () => {
    if (!input.trim()) return
    const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user' }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, session_id: 'demo', user_id: 'demo', language: uiLang })
      })
      const data = await res.json()
      const rMsg: Message = {
        id: (Date.now()+1).toString(),
        text: data.clarifying_question || t.suggestions,
        sender: 'rafiq',
        data: data
      }
      setMessages(prev => [...prev, rMsg])
      if (data.clarifying_question) speak(data.clarifying_question)
    } catch (e) { console.error(e) }
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 p-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="bg-indigo-600 p-4 rounded-xl mb-4 text-white font-bold flex items-center gap-2">
        <span>R</span> {t.header}
        <a href={`/${uiLang}/rafiq/history`} className="ms-auto text-white hover:text-slate-200" title={t.history}>
          📜
        </a>
        <select
          value={uiLang}
          onChange={(e) => setUiLang(e.target.value as UiLang)}
          className="bg-white/20 text-white text-sm rounded-lg px-2 py-1 outline-none"
          aria-label="Language"
        >
          <option value="ar">العربية</option>
          <option value="en">English</option>
          <option value="fr">Français</option>
          <option value="es">Español</option>
        </select>
      </header>
      <div className="flex-1 overflow-y-auto space-y-4 pb-20">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${m.sender === 'user' ? 'bg-slate-200' : 'bg-indigo-100'}`}>
              {m.sender === 'user' ? 'U' : 'R'}
            </div>
            <div className="space-y-2 max-w-[80%]">
              <div className={`px-4 py-2 rounded-2xl ${m.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border rounded-tl-none'}`}>
                {m.text}
                <button onClick={() => speak(m.text)} className="text-xs text-indigo-600 mt-1 flex items-center gap-1" title={t.listen}>
                  <span>🔊</span> {t.listen}
                </button>
              </div>
              {m.data?.options?.map((opt) => (
                <div key={opt.id} className={`bg-white border rounded-xl p-3 shadow-sm text-sm mt-2 ${m.data?.recommendation?.option_id === opt.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200'}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-lg">{getOptionIcon(opt.title)}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold">{opt.title}{m.data?.recommendation?.option_id === opt.id ? ' ⭐' : ''}</h3>
                        {opt.source === 'ai' && <span className="text-xs bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">AI</span>}
                      </div>
                      <p className="text-slate-600 mt-1">✓ {opt.pro}</p>
                      <p className="text-slate-600">✗ {opt.con}</p>
                      {opt.location && (
                        <a href={`https://www.google.com/maps/dir/?api=1&destination=${opt.location.lat},${opt.location.lng}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 text-xs underline mt-2 block flex items-center gap-1">
                          <span>📍</span> {t.map}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => speak(m.data?.clarifying_question || t.suggestions)} className="text-xs text-indigo-600 flex items-center gap-1" title={t.listenQuestion}>
                  <span>🔊</span> {t.listenQuestion}
                </button>
                {m.data?.options && m.data.options.length > 0 && (
                  <button 
                    onClick={() => speak(m.data!.options!.map(o => `${o.title}: ${o.pro}، ${o.con}`).join(' . '))} 
                    className="text-xs text-indigo-600 flex items-center gap-1" 
                    title={t.listenOptions}
                  >
                    <span>🔊</span> {t.listenOptions}
                  </button>
                )}
              </div>
              {m.data?.recommendation && (
                <div className="bg-indigo-600 text-white p-3 rounded-xl text-sm mt-2">
                  <strong>💡</strong> {m.data.recommendation.reason}
                </div>
              )}
              {m.data?.caution_note && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800 mt-2">
                  <strong>⚠️</strong> {m.data.caution_note}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="fixed bottom-4 left-4 right-4 bg-white p-2 rounded-full shadow-lg flex items-center gap-2 border z-50">
        <input className="flex-1 px-4 py-2 bg-transparent outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} />
        <button onClick={toggleListening} className={`p-2 rounded-full ${isListening ? 'bg-red-500' : 'bg-slate-100'}`}>🎙️</button>
        <button onClick={handleSend} className="bg-indigo-600 text-white px-6 py-2 rounded-full">{t.send}</button>
      </div>
    </div>
  )
}
