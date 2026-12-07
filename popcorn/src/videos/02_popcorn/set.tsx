// Set for 02_popcorn: 1930s downtown block (RIALTO cinema) + custom cinema/popcorn props + voice audio.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {usePopMats, RialtoDressing, PopcornCart, PopcornBag, StreetSign, CrashPaper, GoldCoins, type PopMats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'popcorn/master.mp3',
  bed: null,
};

export const useSetData = () => usePopMats();

type P = {d: PopMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    <RialtoDressing
      m={d}
      carpet={st.rialto.carpet}
      ropes={st.rialto.ropes}
      velvetChair={st.rialto.velvetChair}
      noPopcornSign={st.rialto.noPopcornSign}
      dimMarquee={st.rialto.dimMarquee}
    />
    {st.cars.map((c, i) => (
      <Car key={i} c={c} />
    ))}
    {st.popCarts.map((pc, i) => (
      <PopcornCart key={'pc' + i} m={d} p={pc.p} ry={pc.ry} sc={pc.sc} f={f} />
    ))}
    {st.bags.map((b, i) => (
      <PopcornBag key={'bg' + i} m={d} p={b.p} sc={b.sc} ry={b.ry} />
    ))}
    {st.signs.map((sg, i) => (
      <StreetSign key={'sg' + i} m={d} p={sg.p} l1={sg.l1} l2={sg.l2} bg={sg.bg} fg={sg.fg} bd={sg.bd} ry={sg.ry} sc={sg.sc} />
    ))}
  </>
);

export const SetAfter: React.FC<P> = ({d, f, st, cam}) => (
  <>
    <ThingsView t={st.things} f={f} cam={cam} />
    {st.crashPaper && <CrashPaper m={d} p={st.crashPaper.p} t={st.crashPaper.t} ry={st.crashPaper.ry} />}
    {st.goldCoins.map((gc, i) => (
      <GoldCoins key={'gc' + i} m={d} p={gc.p} n={gc.n} t={gc.t} cam={cam} />
    ))}
  </>
);
