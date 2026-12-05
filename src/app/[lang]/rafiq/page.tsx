'use client'

import { useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import { getDictionary, localeOf } from '@/i18n'

interface Option {
  id: string
  title: string
  pro: string
  con: string
  location?: { lat: number; lng: number }
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'rafiq'
  data?: {
    clarifying_question?: string
    options?: Option[]
    recommendation?: { option_id: string; reason: string }
    caution_note?: string
  }
}

export default function RafiqPage() {
  const params = useParams<{ lang: string }>()
  const locale = localeOf(params?.lang)
  
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "سلام! أنا رفيق، كيف يمكنني مساعدتك؟", sender: 'rafiq' }
  ])
  const [input, setInput] = useState('')
  const recognition = useRef<any>(null)
  const [isListening, setIsListening] = useState(false)

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = locale === 'ar' ? 'ar-SA' : 'en-US'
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
      recognition.current.lang = locale === 'ar' ? 'ar-MA' : 'en-US'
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
        body: JSON.stringify({ message: input, session_id: 'demo', user_id: 'demo', language: locale === 'ar' ? 'ar-MA' : locale })
      })
      const data = await res.json()
      const rMsg: Message = {
        id: (Date.now()+1).toString(),
        text: data.clarifying_question || 'هاك بعض الاقتراحات:',
        sender: 'rafiq',
        data: data
      }
      setMessages(prev => [...prev, rMsg])
      if (data.clarifying_question) speak(data.clarifying_question)
    } catch (e) { console.error(e) }
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 p-4" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <header className="bg-indigo-600 p-4 rounded-xl mb-4 text-white font-bold flex items-center gap-2">
        <span>R</span> Rafiq | رفيق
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
              </div>
              {m.data?.options?.map((opt) => (
                <div key={opt.id} className={`bg-white border rounded-xl p-3 shadow-sm text-sm mt-2 ${m.data?.recommendation?.option_id === opt.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200'}`}>
                  <h3 className="font-bold">{opt.title}{m.data?.recommendation?.option_id === opt.id ? ' ⭐' : ''}</h3>
                  <p className="text-slate-600">✓ {opt.pro}</p>
                  <p className="text-slate-600">✗ {opt.con}</p>
                  {opt.location && (
                    <a href={`https://www.google.com/maps/dir/?api=1&destination=${opt.location.lat},${opt.location.lng}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 text-xs underline mt-2 block">
                      📍 عرض على الخريطة
                    </a>
                  )}
                </div>
              ))}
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
        <input className="flex-1 px-4 py-2 bg-transparent outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="اكتب هنا..." />
        <button onClick={toggleListening} className={`p-2 rounded-full ${isListening ? 'bg-red-500' : 'bg-slate-100'}`}>🎙️</button>
        <button onClick={handleSend} className="bg-indigo-600 text-white px-6 py-2 rounded-full">إرسال</button>
      </div>
    </div>
  )
}
