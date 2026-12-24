import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversation_id = body.conversation_id;
    
    if (!conversation_id) {
      return NextResponse.json({ messages: [] });
    }
    
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ messages: [] });
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    const { data, error } = await supabase
      .from('rafiq_messages')
      .select('id, conversation_id, sender, text, data, created_at')
      .eq('conversation_id', conversation_id)
      .order('created_at', { ascending: true });
    
    if (error) throw error;
    
    return NextResponse.json({ messages: data || [] });
  } catch (error) {
    console.error('MESSAGES_ERR:', error);
    return NextResponse.json({ messages: [] });
  }
}
