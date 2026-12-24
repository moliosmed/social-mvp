import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversation_id = body.conversation_id;
    
    if (!conversation_id) {
      return NextResponse.json({ error: 'conversation_id required' }, { status: 400 });
    }
    
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    // Delete messages first (foreign key constraint)
    await supabase.from('rafiq_messages').delete().eq('conversation_id', conversation_id);
    
    // Delete conversation
    const { error } = await supabase
      .from('rafiq_conversations')
      .delete()
      .eq('id', conversation_id);
    
    if (error) throw error;
    
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('DELETE_ERR:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
