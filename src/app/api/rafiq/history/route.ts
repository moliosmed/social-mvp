import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user_id = body.user_id || 'demo';
    
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ conversations: [] });
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    const { data, error } = await supabase
      .from('rafiq_conversations')
      .select('id, session_id, user_id, title, created_at, updated_at')
      .eq('user_id', user_id)
      .order('updated_at', { ascending: false })
      .limit(50);
    
    if (error) throw error;
    
    return NextResponse.json({ conversations: data || [] });
  } catch (error) {
    console.error('HISTORY_ERR:', error);
    return NextResponse.json({ conversations: [] });
  }
}
