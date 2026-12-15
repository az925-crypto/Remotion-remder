// Camera TAKES for 14_hedy — one continuous take per beat, keys strictly ordered in time.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  splitLeft: [[-1.6, 1.0, 0.5], [1.2, 1.4, 1.0]],
  splitRight: [[1.6, 1.4, 0.2], [1.4, 1.4, 1.0]],
  poster: [[0, 1.6, -1.6], [2.0, 2.5, 0.2]],
  blueprint: [[-0.15, 1.0, -0.35], [1.4, 0.5, 1.0]],
  torpedo: [[1.2, 0.45, 0.8], [4.5, 1.2, 2.2]],
  torpedoHit: [[1.6, 0.65, -0.2], [5.5, 1.5, 1.6]],
  freqBoard: [[0.35, 2.05, 0.65], [2.5, 1.5, 0.2]],
  patentStamp: [[0, 0.96, -0.15], [1.0, 0.3, 0.7]],
  archiveClock: [[0.2, 1.45, -0.85], [2.2, 1.4, 0.5]],
  modernPhone: [[0, 2.55, -1.6], [3.6, 3.4, 1.2]],
  goldFrame: [[0, 1.55, -1.1], [1.8, 2.2, 0.6]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'dramatic split: general pushing patent toward camera on left, Hedy + glowing Wi-Fi/Bluetooth on right.',
    keys: [
      K(R.hook, ['cop', 'youngwoman'], 'WS', 0, 8, 50),
      K(T('hook', 'cantik'), 'cop', 'MS', -8, 4, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
      K(T('hook', 'Wi-Fi'), ['youngwoman', 'prop:splitRight'], 'MS', 6, 4, 44, {move: 'whip', lead: 0.15, dur: 0.45, push: 1.05}),
    ] },

  { name: 'star', why: 'establishing Hollywood red carpet with crane-down, then arc to Hedy in front of giant poster.',
    keys: [
      K(R.star, 'prop:poster', 'WS', 0, 14, 50),
      K(T('star', 'Lamarr'), 'youngwoman', 'MS', -12, 4, 44, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.06}),
      K(T('star', 'Hollywood.'), 'youngwoman', 'MCU', 6, 3, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04}),
    ] },

  { name: 'night', why: 'establishing dark study, then dolly in to Hedy beside blueprint desk.',
    keys: [
      K(R.night, ['youngwoman', 'prop:blueprint'], 'WS', 12, 10, 48),
      K(T('night', 'Hedy'), ['youngwoman', 'prop:blueprint'], 'MS', -10, 6, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
      K(T('night', 'teknik.'), 'youngwoman', 'MCU', 10, 5, 42, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.05}),
    ] },

  { name: 'war', why: 'high wide ocean view of sub firing torpedo, deflected by red enemy jamming beam.',
    keys: [
      K(R.war, 'prop:torpedo', 'WS', -10, 14, 46),
      K(T('war', 'torpedo'), 'prop:torpedo', 'MS', 8, 10, 40, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.06}),
    ] },

  { name: 'idea', why: 'back at desk: Hedy thinking, then push in on eureka bulb.',
    keys: [
      K(R.idea, ['youngwoman', 'prop:blueprint'], 'MS', -8, 6, 44),
      K(T('idea', 'cara'), 'youngwoman', 'MS', 8, 4, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    ] },

  { name: 'team', why: 'establishing classic music room with grand piano, then two-shot of George and Hedy.',
    keys: [
      K(R.team, ['goldman', 'youngwoman'], 'WS', -10, 12, 50),
      K(T('team', 'George'), ['goldman', 'youngwoman'], 'MS', 10, 4, 44, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
    ] },

  { name: 'hop', why: 'tight animated focus on 88 FREKUENSI hopping visualizer board.',
    keys: [
      K(R.hop, 'prop:freqBoard', 'MS', -8, 6, 46),
      K(T('hop', 'delapan'), 'prop:freqBoard', 'MCU', 8, 2, 42, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.08}),
    ] },

  { name: 'jam', why: 'ocean counter-attack: hopping cyan signal dodges red jammer and torpedo strikes target.',
    keys: [
      K(R.jam, 'prop:torpedoHit', 'WS', -12, 15, 50),
      K(T('jam', 'berpindah'), 'prop:torpedoHit', 'MS', 12, 10, 44, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.08}),
    ] },

  { name: 'patent', why: 'tight on desk as red PATEN 1942 stamp lands, then pull to proud Hedy & George.',
    keys: [
      K(R.patent, 'prop:patentStamp', 'MCU', 0, 14, 42),
      K(T('patent', 'bangga'), ['youngwoman', 'goldman'], 'MS', 0, 5, 46, {move: 'pullpush', lead: 0.2, dur: 0.8}),
    ] },

  { name: 'reject', why: 'cold US Navy command room establishing shot, then dolly onto three smirking generals.',
    keys: [
      K(R.reject, ['banker', 'cop', 'preacher'], 'WS', 0, 12, 50),
      K(T('reject', 'menolaknya'), ['banker', 'cop', 'preacher'], 'MS', -8, 4, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
    ] },

  { name: 'mock', why: 'MCU general smirking & pointing to door, then whip-pan to Hedy at war-bond podium.',
    keys: [
      K(R.mock, 'cop', 'MCU', 8, 3, 40),
      K(T('mock', 'ejek'), 'youngwoman', 'MS', -8, 6, 44, {move: 'whip', lead: 0.15, dur: 0.45, push: 1.05}),
    ] },

  { name: 'wait', why: 'dark dusty military archive establishing shot, then dolly in to spinning clock.',
    keys: [
      K(R.wait, 'prop:archiveClock', 'WS', 10, 10, 50),
      K(T('wait', 'puluhan'), 'prop:archiveClock', 'MCU', -6, 4, 42, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.08}),
    ] },

  { name: 'boom', why: 'bright modern lab establishing shot, then push to amazed scientists over open patent.',
    keys: [
      K(R.boom, ['teacher', 'magee'], 'WS', 0, 12, 50),
      K(T('boom', 'kembali'), ['teacher', 'magee'], 'MS', -10, 5, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
    ] },

  { name: 'tech', why: 'modern city plaza with giant smartphone, low-angle hero shot of WI-FI / BLUETOOTH / GPS.',
    keys: [
      K(R.tech, 'prop:modernPhone', 'WS', -12, 8, 52),
      K(T('tech', 'Wi-Fi'), 'prop:modernPhone', 'MS', 10, -1, 46, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.06}),
    ] },

  { name: 'honor', why: 'golden Hall of Fame stage establishing shot, then arc around Hedy and golden portrait.',
    keys: [
      K(R.honor, 'youngwoman', 'MS', -10, 6, 46),
      K(T('honor', 'legendaris.'), 'youngwoman', 'MS', 10, 4, 44, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.05}),
    ] },

  { name: 'end', why: 'iconic duality: start tight on Hedy, slow pull-back revealing Hollywood camera & modern Wi-Fi.',
    keys: [
      K(R.end, 'youngwoman', 'MCU', 0, 4, 42),
      K(T('end', 'otak'), ['youngwoman', 'prop:splitLeft', 'prop:splitRight'], 'FS', 0, 6, 48, {move: 'dolly', lead: 0.2, dur: 1.6}),
    ] },
];

export const KICKS: Kick[] = [
  {t: T('hook', 'Wi-Fi'), a: 0.16, z: 0.12},
  {t: T('jam', 'piano.'), a: 0.22, z: 0.16},
  {t: T('patent', 'paten'), a: 0.20, z: 0.14},
  {t: T('reject', 'mentah-mentah.'), a: 0.18, z: 0.12},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
