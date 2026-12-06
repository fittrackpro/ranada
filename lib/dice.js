import { supabase } from './supabase';

const WEIGHTS = [
  { value: 1, weight: 40 },
  { value: 2, weight: 30 },
  { value: 3, weight: 15 },
  { value: 4, weight: 10 },
  { value: 5, weight: 5 }
];

function weightedRoll() {
  const rand = Math.random() * 100;
  let acc = 0;
  for (const { value, weight } of WEIGHTS) {
    acc += weight;
    if (rand < acc) return value;
  }
  return 1;
}

function cooldownRoll() {
  return Math.random() < 0.7 ? 1 : 2;
}

export async function rollDiceWithCooldown() {
  const now = new Date();
  const { data: state, error } = await supabase
    .from('cooldown_state')
    .select('cooldown_until')
    .eq('id', 1)
    .single();

  if (error) throw error;

  const cooldownActive =
    state?.cooldown_until && new Date(state.cooldown_until) > now;

  let result;
  if (cooldownActive) {
    result = cooldownRoll();
  } else {
    result = weightedRoll();
    if (result >= 3) {
      const until = new Date(now.getTime() + 60 * 60 * 1000);
      await supabase
        .from('cooldown_state')
        .update({
          cooldown_until: until.toISOString(),
          last_high_roll_at: now.toISOString()
        })
        .eq('id', 1);
    }
  }

  return result;
}

export function generateCoupon(discount) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `RST-${discount}OFF-${s}`;
}