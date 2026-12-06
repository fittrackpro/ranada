import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req) {
  try {
    const { device_id } = await req.json();
    if (!device_id) return NextResponse.json({ error: 'device_id required' }, { status: 400 });

    const { data: play, error } = await supabase
      .from('plays').select('*').eq('device_id', device_id).maybeSingle();

    if (error) throw error;
    if (!play) return NextResponse.json({ status: 'new' });

    if (play.dice_result && play.coupon_code) {
      const expired = new Date(play.coupon_expires_at) < new Date();
      return NextResponse.json({
        status: 'dice_rolled',
        diceResult: play.dice_result,
        couponCode: play.coupon_code,
        couponExpiresAt: play.coupon_expires_at,
        expired
      });
    }

    if (play.review_status === 'google_clicked') return NextResponse.json({ status: 'google_clicked' });
    if (play.review_status === 'copied') return NextResponse.json({ status: 'review_copied', review: play.review_text });

    return NextResponse.json({ status: 'review_generated', review: play.review_text });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}