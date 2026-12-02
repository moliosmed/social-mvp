// /c/Users/FTRTTSPWBF/social-mvp/src/app/api/recommend/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // استجابة وهمية (Mock) حسب العقد
    const mockResponse = {
      clarifying_question: "واش باغي تمشي بوحدك ولا مع صحابك؟",
      options: [
        {
          id: "1",
          title: "مقهى 'المنارة' - وسط المدينة",
          pro: "هدوء ممتاز ومناسب للقراءة",
          con: "بعيد شوية على بلاصتك الحالية",
          location: { lat: 33.58, lng: -7.60 },
          source: "google_places"
        },
        {
          id: "2",
          title: "كافيتيريا 'البحر' - الكورنيش",
          pro: "إطلالة رائعة على البحر",
          con: "مزدحمة شوية في هاد الوقت",
          location: { lat: 33.59, lng: -7.62 },
          source: "local_tips"
        }
      ],
      recommendation: {
        option_id: "1",
        reason: "بما أنك قلتي بغيتي مكان هادئ، مقهى المنارة هو أحسن اختيار."
      },
      caution_note: null
    };

    return NextResponse.json(mockResponse);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 400 });
  }
}
