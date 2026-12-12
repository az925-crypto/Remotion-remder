// tools/check_keys.ts — every take's camera keys MUST be in ascending time order (see CATATAN-BIKIN-SHORT §7).
//   npx tsx --tsconfig src/videos/13_keripik/tsconfig.json tools/check_keys.ts
import {TAKES, KICKS, WHIPS, FLASHES} from '@story/takes';
import {SHOT_REAL as R, VOICE_END} from '@story/timeline';

let bad = 0;
for (const t of TAKES) {
  const at = t.keys.map((k) => k.at);
  const ok = at.every((v, i) => i === 0 || v > at[i - 1] + 0.02);
  const start = R[t.name];
  const first = at[0];
  const aligned = Math.abs(first - start) < 0.35;
  if (!ok || !aligned) bad++;
  console.log(`${ok && aligned ? 'ok  ' : 'BAD '} ${t.name.padEnd(9)} start=${start.toFixed(3)} keys=[${at.map((v) => v.toFixed(2)).join(', ')}]${aligned ? '' : '  <- first key not at the beat start'}`);
}
for (const [n, a] of [['KICKS', KICKS.map((k) => k.t)], ['WHIPS', WHIPS.map((w) => w.t)], ['FLASHES', FLASHES.map((f) => f.t)]] as [string, number[]][]) {
  const outside = a.filter((v) => v < 0 || v > VOICE_END);
  const sorted = a.every((v, i) => i === 0 || v >= a[i - 1]);
  console.log(`${outside.length === 0 && sorted ? 'ok  ' : 'BAD '} ${n} [${a.map((v) => v.toFixed(2)).join(', ')}]${outside.length ? ' outside the voice' : ''}${sorted ? '' : ' not sorted'}`);
}
process.exit(bad === 0 ? 0 : 1);
