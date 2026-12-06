import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req) {
  try {
    const { device_id, status } = await req.json();
    if (!device_id || !['copied', 'google_clicked'].includes(status)) {
      return NextResponse.json({ error: 'invalid' }, { status: 400 });
    }

    const { error } = await supabase
      .from('plays')
      .update({ review_status: status, updated_at: new Date().toISOString() })
      .eq('device_id', device_id);

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}