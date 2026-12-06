import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { buildReview } from '@/lib/review-generator';

export async function POST(req) {
  try {
    const body = await req.json();
    const { device_id, overall, food, staff, clean, ambience } = body;
    if (!device_id || !overall || !food || !staff || !clean || !ambience) {
      return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
    }

    const { data: existing } = await supabase
      .from('plays').select('review_text').eq('device_id', device_id).maybeSingle();

    if (existing) return NextResponse.json({ review: existing.review_text });

    let review = null;
    for (let i = 0; i < 20; i++) {
      const candidate = buildReview({ overall, food, staff, clean, ambience });
      const { data: dup } = await supabase
        .from('plays').select('id').eq('review_text', candidate).maybeSingle();
      if (!dup) { review = candidate; break; }
    }
    if (!review) review = buildReview({ overall, food, staff, clean, ambience });

    const { error: insertErr } = await supabase.from('plays').insert({
      device_id,
      overall_rating: overall,
      food_rating: food,
      staff_rating: staff,
      cleanliness_rating: clean,
      ambience_rating: ambience,
      review_text: review,
      review_status: 'generated'
    });

    if (insertErr) throw insertErr;
    return NextResponse.json({ review });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}