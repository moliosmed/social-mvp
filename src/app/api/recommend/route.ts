import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT_TEMPLATE = `You are "Rafiq", a Super-Intelligent Multilingual Assistant. You understand and respond in ANY language the user writes in.

Previous conversation:
{conversationHistory}
User: {message}

STRICT RULES:
- DETECT the user's language automatically and respond in THE SAME LANGUAGE.
- If user says "coffee", "قهوة", "café", "咖啡", "кофе" → return coffee/café options ONLY.
- If user says "restaurant", "مطعم", "restaurant", "レストラン", "ресторан" → return restaurant options.
- If user says "nature", "طبيعة", "nature", "自然", "природа" → return nature/outdoor options.
- clarifying_question: ALWAYS null. NEVER ask questions.
- Return EXACTLY 3 options.
- Each option: title, pro, con, location (lat/lng for user's city/region if known, otherwise major city nearby).
- recommendation: option_id from options + reason in user's language.
- caution_note: null unless topic is sensitive (health/legal/religion/finance).

RETURN ONLY VALID JSON (application/json), NO extra text:
{"clarifying_question": null, "options": [{"id":"1","title":"...","pro":"...","con":"...","location":{"lat":0,"lng":0},"source":"ai"}], "recommendation": {"option_id":"1","reason":"..."}, "caution_note": null}`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = (body.message || '').trim();
    const session_id = body.session_id || 'demo';
    const user_id = body.user_id || 'demo';

    // Initialize Supabase client
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    let supabase = null;
    if (supabaseUrl && supabaseAnonKey) {
      supabase = createClient(supabaseUrl, supabaseAnonKey);
    }

    // Load recent conversation history from Supabase (memory)
    let conversationHistory = '';
    if (supabase) {
      try {
        const { data: conv } = await supabase.from('rafiq_conversations').select('id').eq('session_id', session_id).order('created_at', { ascending: false }).limit(1).single();
        if (conv) {
          const { data: hist } = await supabase.from('rafiq_messages').select('sender, text, created_at').eq('conversation_id', conv.id).order('created_at', { ascending: true }).limit(10);
          if (hist && hist.length > 0) {
            conversationHistory = hist.map(h => `${h.sender === 'user' ? 'المستخدم' : 'رفيق'}: ${h.text}`).join('\n');
          }
        }
      } catch (e) {
        console.error('History load error:', e);
      }
    }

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

    // Build context-aware prompt with conversation history
    const finalPrompt = SYSTEM_PROMPT_TEMPLATE
      .replace('{conversationHistory}', conversationHistory || 'No previous messages.')
      .replace('{message}', `${message}\n[User language code: ${body.language || 'auto'}]`);

    // Call Gemini API with a strict response schema (guarantees valid JSON)
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: finalPrompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json',
            responseSchema: {
              type: 'OBJECT',
              properties: {
                clarifying_question: { type: 'STRING', nullable: true },
                options: {
                  type: 'ARRAY',
                  items: {
                    type: 'OBJECT',
                    properties: {
                      id: { type: 'STRING' },
                      title: { type: 'STRING' },
                      pro: { type: 'STRING' },
                      con: { type: 'STRING' },
                      location: {
                        type: 'OBJECT',
                        properties: { lat: { type: 'NUMBER' }, lng: { type: 'NUMBER' } }
                      },
                      source: { type: 'STRING' }
                    },
                    required: ['id', 'title', 'pro', 'con']
                  }
                },
                recommendation: {
                  type: 'OBJECT',
                  properties: { option_id: { type: 'STRING' }, reason: { type: 'STRING' } },
                  required: ['option_id', 'reason']
                },
                caution_note: { type: 'STRING', nullable: true }
              },
              required: ['options']
            }
          }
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

    // Save to Supabase (best-effort)
    try {
      if (supabase) {
        await supabase.from('rafiq_conversations').upsert({
          session_id: session_id,
          user_id: user_id,
          title: message || 'محادثة'
        });
        const { data: conv } = await supabase.from('rafiq_conversations').select('id').eq('session_id', session_id).order('created_at', { ascending: false }).limit(1).single();
        if (conv) {
          await supabase.from('rafiq_messages').insert({
            conversation_id: conv.id,
            sender: 'user',
            text: message
          });
          await supabase.from('rafiq_messages').insert({
            conversation_id: conv.id,
            sender: 'rafiq',
            text: parsed.clarifying_question || 'هاك بعض الاقتراحات:',
            data: parsed
          });
        }
      }
    } catch (saveError) {
      console.error('SAVE_ERR:', saveError instanceof Error ? saveError.message : String(saveError));
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('RECOMMEND_ERR:', error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: 'Failed to process request', detail: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
