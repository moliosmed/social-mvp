import { NextResponse } from 'next/server';

const RESPONSES: Record<string, any> = {
  coffee: {
    clarifying_question: "واش بغيتي مشروب قهوي ولا مشروب بارد؟",
    options: [
      { id: "coffee-cozy", title: "مقهى هادئ - وسط المدينة", pro: "هدوء ومجال للقراءة", con: "بعيد شوية عن وسط الشارع", location: { lat: 33.58, lng: -7.60 }, source: "local_tips" },
      { id: "coffee-fast", title: "قهية سريعة - قربك", pro: "مباشرة وسريعة", con: "مزدحمة شوية", location: { lat: 33.59, lng: -7.61 }, source: "local_tips" }
    ],
    recommendation: { option_id: "coffee-cozy", reason: "إذا بغيتي هادئ وقراءة، المقهى الهدوء هو الأفضل." },
    caution_note: null
  },
  food: {
    clarifying_question: "واش بغيتي تجربة جديدة ولا معروفة؟",
    options: [
      { id: "food-new", title: "مطعم جديد - بيتاً للمستقبل", pro: "تجربة جديدة", con: "ما كتشوفش رأي الناس", location: { lat: 33.60, lng: -7.62 }, source: "local_tips" },
      { id: "food-known", title: "مطعم معروف - عند الأهل", pro: "تجربة موثوقة", con: "مغلق شوية في الليل", location: { lat: 33.61, lng: -7.61 }, source: "local_tips" }
    ],
    recommendation: { option_id: "food-known", reason: "إذا كنت محب المغرب، المطعم المعروف أحسن اختيار." },
    caution_note: null
  },
  nature: {
    clarifying_question: "واش بغيتي المشي ولا التنزه؟",
    options: [
      { id: "nature-walk", title: "مسار طبيعي - للنشاط الهوائي", pro: "مناسب للإجازات", con: "يحتاج مشي", location: { lat: 33.62, lng: -7.63 }, source: "local_tips" },
      { id: "nature-view", title: "مشهد مفتوح - للفكرة", pro: "سكينة", con: "مكلف شوية", location: { lat: 33.63, lng: -7.64 }, source: "local_tips" }
    ],
    recommendation: { option_id: "nature-walk", reason: "إذا بغيتي عطلة، المشي في الطبيعة صح." },
    caution_note: null
  }
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = (body.message || '').toLowerCase();
    let data;
    if (message.includes('قهوة') || message.includes('coffee') || message.includes('qahwa') || message.includes('قهى') || message.includes('قهي')) {
      data = RESPONSES.coffee;
    } else if (message.includes('مطعم') || message.includes('food') || message.includes('eat')) {
      data = RESPONSES.food;
    } else if (message.includes('طبيعة') || message.includes('nature') || message.includes('walk')) {
      data = RESPONSES.nature;
    } else {
      data = { clarifying_question: "شو هو موضوع الاختيار؟", options: [], recommendation: null, caution_note: null };
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 400 });
  }
}
