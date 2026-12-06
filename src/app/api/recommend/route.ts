import { NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT = `أنت "رفيق"، مساعد ذكي مغربي. مهمتك:
1. افهم طلب المستخدم بالدارجة أو العربية بدقة. ركّز على الأكل/الشرب/القهوة/المطاعم/التنقل/الطبيعة/التسوق/الصحة/الدين/القانون/المال.
2. اطرح سؤال توضيحي واحد فقط إذا كان الطلب غامضاً.
3. قدم 3-4 خيارات (كل خيار: title, pro, con). الخيارات لازم تكون في نفس المجال ديال الطلب (مثلاً: مطاعم إذا طلب أكل، مقاهي إذا طلب قهوة).
4. أوصِ بخيار واحد مع السبب.
5. إذا كان الموضوع حساس (صحة/دين/قانون/فلوس) أضف caution_note.
6. أرجع النتيجة بصيغة JSON فقط بهذا الشكل:
{
  "clarifying_question": "...",
  "options": [
    { "id": "1", "title": "...", "pro": "...", "con": "...", "location": { "lat": 0, "lng": 0 }, "source": "ai" }
  ],
  "recommendation": { "option_id": "1", "reason": "..." },
  "caution_note": null
}
لا تكتب أي نص آخر خارج JSON.`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = (body.message || '').trim();

    // Fallback to Mock if no API key
    if (!GEMINI_API_KEY) {
      const lower = message.toLowerCase();
      if (lower.includes('قهوة') || lower.includes('coffee')) {
        return NextResponse.json({
          clarifying_question: "واش بغيتي مشروب قهوي ولا مشروب بارد؟",
          options: [
            { id: "coffee-cozy", title: "مقهى هادئ - وسط المدينة", pro: "هدوء ومجال للقراءة", con: "بعيد شوية", location: { lat: 33.58, lng: -7.60 }, source: "mock" },
            { id: "coffee-fast", title: "قهية سريعة - قربك", pro: "مباشرة", con: "مزدحمة", location: { lat: 33.59, lng: -7.61 }, source: "mock" }
          ],
          recommendation: { option_id: "coffee-cozy", reason: "هادئ ومناسب للقراءة" },
          caution_note: null
        });
      }
      return NextResponse.json({
        clarifying_question: "شو هو موضوع الاختيار؟",
        options: [],
        recommendation: null,
        caution_note: null
      });
    }

    // Call Gemini API
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${SYSTEM_PROMPT}\n\nالمستخدم: ${message}` }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
        })
      }
    );

    if (!geminiRes.ok) throw new Error('Gemini API error');

    const geminiData = await geminiRes.json();
    const text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '{}';

    // Parse JSON from text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : '{}';
    const parsed = JSON.parse(jsonStr);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('RECOMMEND_ERR:', error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: 'Failed to process request', detail: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
