import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { rollDiceWithCooldown, generateCoupon } from '@/lib/dice';

export async function POST(req) {
  try {
    const { device_id } = await req.json();
    if (!device_id) return NextResponse.json({ error: 'device_id required' }, { status: 400 });

    const { data: play, error: playErr } = await supabase
      .from('plays').select('*').eq('device_id', device_id).maybeSingle();

    if (playErr) throw playErr;
    if (!play) return NextResponse.json({ error: 'no_review' }, { status: 400 });

    if (play.dice_result && play.coupon_code) {
      return NextResponse.json({
        diceResult: play.dice_result,
        couponCode: play.coupon_code,
        couponExpiresAt: play.coupon_expires_at,
        expired: new Date(play.coupon_expires_at) < new Date()
      });
    }

    if (play.review_status !== 'google_clicked') {
      return NextResponse.json({ error: 'google_not_clicked' }, { status: 400 });
    }

    const result = await rollDiceWithCooldown();
    const code = generateCoupon(result);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    const { error: updErr } = await supabase
      .from('plays')
      .update({
        dice_result: result,
        coupon_code: code,
        coupon_expires_at: expiresAt,
        updated_at: new Date().toISOString()
      })
      .eq('device_id', device_id);

    if (updErr) throw updErr;

    return NextResponse.json({
      diceResult: result,
      couponCode: code,
      couponExpiresAt: expiresAt,
      expired: false
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}