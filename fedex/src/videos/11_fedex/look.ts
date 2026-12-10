// Light & mood story for 11_fedex: night runways + neon Las Vegas, daylight 1973 offices,
// a golden Monday-morning takeoff, and a golden-hour finale.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.monday, 'golden'],
  [R.invest, 'day'],
  [R.end, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 5.0] as [number, number],
  pool: [0, 0, 5.0] as [number, number, number],
  lamp: [0, 3.0, 4.0] as [number, number, number],
  lampPt: [0, 2.8, 4.2] as [number, number, number],
  cool: [0, 2.4, 7.0] as [number, number, number],
  warm: [0, 3.0, 4.4] as [number, number, number],
};

/** per-scene exposure multiplier on the global light rig (cinematic: night scenes a touch darker, golden act brighter) */
export const EV = (f: number) => {
  const t = f / 30;
  if (t < R.fleet) return 0.85;        // hook (night runway) + dream
  if (t < R.vegas) return 0.9;         // offices / airfield / bank / boardroom
  if (t < R.monday) return 0.82;       // vegas + casino (night)
  if (t < R.invest) return 0.98;       // golden monday takeoff
  return 0.9;
};

/** per-scene fog override {near, far} (linear; keeps the engine ink pass compatible) — gives the wide outdoor /
 *  night scenes a deeper haze falloff. Returns null to use the engine's time-of-day fog. */
export const FOG = (f: number): {near: number; far: number} | null => {
  const t = f / 30;
  if (t < R.fleet) return {near: 10, far: 90};          // hook: dark runway
  if (t >= R.vegas - 0.5 && t < R.monday) return {near: 6, far: 78};   // vegas + casino night
  if (t >= R.monday - 0.5) return {near: 22, far: 165}; // airfield dawn + finale
  return null;
};

/** 0 = day, 0.85 = dark night runway, 0.72 = neon Las Vegas / casino night, 0.4 = cold panic gloom.
 *  Continuous everywhere (no jumps mid-shot). */
export const MOOD = (f: number) => {
  const t = f / 30;
  const cl = (x: number) => Math.min(1, Math.max(0, x));
  const nightHook = 0.72 * (1 - cl((t - (R.dream - 0.6)) / 1.0));                    // hook night fades to day at dream
  const cold = 0.4 * cl((t - (R.panic - 0.3)) / 0.6) * (1 - cl((t - (R.vegas - 0.6)) / 1.4));  // cold gloom during the panic
  const nightVegas = 0.72 * cl((t - (R.vegas - 0.6)) / 0.6) * (1 - cl((t - (R.monday - 0.6)) / 1.2));  // neon night in Vegas/casino
  return Math.max(nightHook, cold, nightVegas);
};
