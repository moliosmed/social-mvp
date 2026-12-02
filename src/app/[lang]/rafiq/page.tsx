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

interface RecommendationResponse {
  clarifying_question?: string
  options?: Option[]
  recommendation?: {
    option_id: string
    reason: string
  }
  caution_note?: string
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'rafiq'
  data?: RecommendationResponse
}

export default function RafiqPage() {
  const params = useParams<{ lang: string }>()
  const locale = localeOf(params?.lang)
  const t = getDictionary(locale)
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: "سلام! أنا رفيق، مساعدك الشخصي. فاش نقدر نعاونك اليوم؟",
      sender: 'rafiq'
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const recognition = useRef<any>(null)

  // وظيفة النطق الصوتي (Text-to-Speech)
  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale === 'ar' ? 'ar-SA' : 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // إعداد ميكروفون الاستماع
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognition.current = new SpeechRecognition()
        recognition.current.continuous = false
        recognition.current.lang = locale === 'ar' ? 'ar-MA' : 'en-US'
        recognition.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setInput(transcript)
          setIsListening(false)
        }
        recognition.current.onend = () => setIsListening(false)
      }
    }
  }, [locale])

  const toggleListening = () => {
    if (!recognition.current) {
      alert("المتصفح ديالك ما كيدعمش هاد الخاصية.")
      return
    }
    if (isListening) {
      recognition.current.stop()
    } else {
      recognition.current.start()
      setIsListening(true)
    }
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user'
    }

    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setIsTyping(true)

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentInput,
          session_id: "demo-session",
          user_id: "demo-user",
          language: locale === 'ar' ? 'ar-MA' : locale
        })
      })

      const data: RecommendationResponse = await response.json()

      const rafiqMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.clarifying_question || "هاك بعض الاقتراحات اللي لقيت ليك:",
        sender: 'rafiq',
        data: data
      }

      setMessages(prev => [...prev, rafiqMessage])
      
      if (data.clarifying_question) {
        speak(data.clarifying_question);
      }
    } catch (error) {
      console.error("Error fetching recommendation:", error)
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-indigo-600 border-b border-indigo-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 font-bold text-xl shadow-lg border-2 border-indigo-200">
            R
          </div>
          <div>
            <h1 className="font-bold text-lg text-white">Rafiq | رفيق</h1>
            <p className="text-[10px] text-indigo-100 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              {locale === 'ar' ? 'مستعد للمساعدة' : 'Ready to help'}
            </p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-8 pb-32"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold shadow-sm ${msg.sender === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-indigo-100 text-indigo-600'}`}>
              {msg.sender === 'user' ? 'U' : 'R'}
            </div>

            <div className={`max-w-[80%] space-y-4`}>
              <div className={`relative px-4 py-3 shadow-md ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-2xl rounded-tr-none' : 'bg-white border border-slate-200 rounded-2xl rounded-tl-none'}`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                
                {msg.sender === 'rafiq' && (
                  <button 
                    onClick={() => speak(msg.text)}
                    className="absolute -bottom-8 left-0 text-slate-400 hover:text-indigo-600 transition-colors p-1 flex items-center gap-1 text-[10px] font-bold"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M12 9v6m0 0l-3-3m3 3l3-3" />
                    </svg>
                    {locale === 'ar' ? 'اسمع' : 'Listen'}
                  </button>
                )}
              </div>
              
              {msg.data?.options && (
                <div className="grid grid-cols-1 gap-4 mt-6">
                  {msg.data.options.map((opt) => (
                    <div key={opt.id} className={`bg-white border-2 rounded-2xl p-5 shadow-sm transition-all hover:shadow-lg ${msg.data?.recommendation?.option_id === opt.id ? 'border-indigo-500 bg-indigo-50/30' : 'border-slate-100'}`}>
                      {msg.data?.recommendation?.option_id === opt.id && (
                        <div className="bg-indigo-600 text-white text-[10px] px-3 py-1 rounded-full uppercase font-black mb-3 inline-flex items-center gap-1">
                          <span>★</span> {locale === 'ar' ? 'اقتراح رفيق' : 'Recommendation'}
                        </div>
                      )}
                      <h3 className="font-black text-lg mb-3 text-slate-800">{opt.title}</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-start gap-3 bg-green-50/50 p-2 rounded-lg">
                          <span className="text-green-600 font-bold text-lg leading-none">✓</span>
                          <p className="text-slate-600"><strong className="text-slate-800">{locale === 'ar' ? 'الإيجابيات:' : 'Pros:'}</strong> {opt.pro}</p>
                        </div>
                        <div className="flex items-start gap-3 bg-red-50/50 p-2 rounded-lg">
                          <span className="text-red-500 font-bold text-lg leading-none">✗</span>
                          <p className="text-slate-600"><strong className="text-slate-800">{locale === 'ar' ? 'السلبيات:' : 'Cons:'}</strong> {opt.con}</p>
                        </div>
                      </div>
                      {opt.location && (
                        <a 
                          href={`https://www.google.com/maps/dir/?api=1&destination=${opt.location.lat},${opt.location.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 w-full bg-slate-900 text-white py-3 rounded-xl text-sm font-black hover:bg-indigo-600 transition-all block text-center shadow-lg hover:translate-y-[-2px]"
                        >
                          📍 {locale === 'ar' ? 'عرض على الخريطة' : 'View on Map'}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {msg.data?.recommendation && (
                <div className="bg-indigo-600 text-white p-4 rounded-2xl text-sm shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 scale-150 text-4xl">💡</div>
                  <p className="relative z-10 leading-relaxed italic border-l-2 border-white/30 pl-3">
                    <strong>{locale === 'ar' ? 'علاش اختاريت هاد الاختيار:' : 'Why this choice:'}</strong> {msg.data.recommendation.reason}
                  </p>
                </div>
              )}

              {msg.data?.caution_note && (
                <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-sm text-amber-900 shadow-sm flex items-start gap-3">
                  <span className="text-xl">⚠️</span>
                  <p className="font-medium leading-relaxed">{msg.data.caution_note}</p>
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start gap-3">
             <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 font-bold">R</div>
            <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce"></span>
                <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.15s]"></span>
                <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.3s]"></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Input Area */}
      <div className="fixed bottom-6 left-4 right-4 max-w-2xl mx-auto z-20">
        <div className="bg-white/95 backdrop-blur-xl border border-slate-200 rounded-[2rem] p-2 shadow-2xl flex items-center gap-2 transition-all focus-within:ring-4 focus-within:ring-indigo-500/10">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={locale === 'ar' ? 'اسأل رفيق عن قرارك القادم...' : 'Ask Rafiq about your next decision...'}
            className="flex-1 bg-transparent border-none focus:outline-none text-sm px-4 py-3 text-slate-800 placeholder-slate-400 font-medium"
          />
          
          <button 
            onClick={toggleListening}
            className={`p-3 rounded-full transition-all duration-300 ${isListening ? 'bg-red-500 text-white animate-pulse shadow-red-500/50 shadow-lg' : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-100'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>
          
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className={`p-3 rounded-2xl transition-all duration-300 ${input.trim() ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/40 hover:scale-105 active:scale-95' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
