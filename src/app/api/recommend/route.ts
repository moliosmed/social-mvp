// /c/Users/FTRTTSPWBF/social-mvp/src/app/api/recommend/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Call the real AI service
    const response = await fetch(process.env.AI_SERVICE_URL || 'http://localhost:8000/v1/recommend', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.AI_SERVICE_API_KEY}`
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) throw new Error('AI Service error');
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 400 });
  }
}
