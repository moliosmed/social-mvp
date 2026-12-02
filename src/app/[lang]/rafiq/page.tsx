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

  // Text-to-Speech function
  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale === 'ar' ? 'ar-SA' : 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Initialize speech recognition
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
      }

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
              {locale === 'ar' ? 'متصل' : 'Online'}
            </p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-t-2xl rounded-bl-2xl px-4 py-3 shadow-md' : 'space-y-4'}`}>
              {msg.sender === 'user' ? (
                <p className="text-sm leading-relaxed">{msg.text}</p>
              ) : (
                <div className="bg-white border border-slate-200 rounded-t-2xl rounded-br-2xl px-4 py-3 shadow-sm">
                  <p className="text-sm leading-relaxed text-slate-700">{msg.text}</p>
                </div>
                
                {msg.data?.options && (
                  <div className="grid grid-cols-1 gap-3 mt-3">
                    {msg.data.options.map((opt) => (
                      <div key={opt.id} className={`bg-white border-2 rounded-2xl p-4 shadow-sm transition-all hover:shadow-md ${msg.data?.recommendation?.option_id === opt.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100'}`}>
                        {msg.data?.recommendation?.option_id === opt.id && (
                          <span className="bg-indigo-600 text-white text-[10px] px-2.5 py-0.5 rounded-full uppercase font-bold mb-3 inline-flex items-center gap-1">
                            {locale === 'ar' ? 'اقتراح رفيق' : 'Recommendation'}
                          </span>
                        }
                        <h3 className="font-bold text-lg mb-2 text-slate-800">{opt.title}</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <span className="text-green-600 font-bold">✓</span>
                            <p className="text-slate-600"><strong className="text-indigo-600">{locale === 'ar' ? 'الإيجابيات:' : 'Pros:'}</strong> {opt.pro}</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-red-500 font-bold">✗</span>
                            <p className="text-slate-600"><strong className="text-indigo-600">{locale === 'ar' ? 'السلبيات:' : 'Cons:'}</strong> {opt.con}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                )}

                {msg.data?.recommendation && (
                  <div className="bg-indigo-600 text-white p-4 rounded-2xl text-sm shadow-xl">
                    <p className="flex items-center gap-2">
                      <strong>💡</strong> <span className="font-medium">{locale === 'ar' ? 'علاش اختاريت هاد الاختيار:' : 'Why this choice:'}</span> {msg.data.recommendation.reason}
                    </div>
                  </div>
                )}

                {msg.data?.caution_note && (
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-3 text-sm text-amber-800 shadow-sm flex items-start gap-3">
                    <span className="text-xl">⚠️</span>
                    <p className="font-medium leading-relaxed">{msg.data.caution_note}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200 pb-8">
        <div className="flex gap-2 items-center bg-slate-100 rounded-2xl px-4 py-2 border focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all shadow-sm">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={locale === 'ar' ? 'اسأل رفيق...' : 'Ask Rafiq...'}
            className="flex-1 bg-transparent border-none focus:outline-none text-sm py-1 text-slate-800 placeholder-slate-400 font-medium"
          /> 
          <button 
            onClick={toggleListening}
            className={`p-1.5 rounded-full transition-all duration-300 ${isListening ? 'bg-red-500 text-white animate-pulse shadow-red-500/50 shadow-lg' : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-200'}`}
            aria-label={locale === 'ar' ? 'تشغيل الميكروفون' : 'Enable microphone'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className={`p-1.5 rounded-2xl transition-all duration-300 ${input.trim() ? 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 hover:shadow-xl transform hover:scale-105' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}