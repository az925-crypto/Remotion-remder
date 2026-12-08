// Set for 06_ice: full 3D worlds per beat (Boston Town / Frozen Lake / Open Sea / Sawmill Yard / Tropical Island).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {
  useIceMats, FrozenLake, Waves, Ship, Island, IceBlock,
  Newspaper, Prison, SawmillYard, Coins, ColdDrink, type IceMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'ice/master.mp3',
  bed: null,
};

export const useSetData = () => useIceMats();

type P = {d: IceMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    {st.env === 'town' && (
      <>
        <Town tod={tod} />
        <StreetClock hours={st.clock} />
        {st.cars.map((c, i) => <Car key={i} c={c} />)}
      </>
    )}
    {st.env === 'lake' && <FrozenLake m={d} f={f} tod={tod} />}
    {st.env === 'sea' && <Waves m={d} f={f} tod={tod} />}
    {st.env === 'sawmill' && <SawmillYard m={d} f={f} />}
    {st.env === 'island' && <Island m={d} f={f} showTable={st.drinks.length > 0} />}
    {st.ships.map((s, i) => <Ship key={i} m={d} p={s.p} ry={s.ry} f={f} cargo={s.cargo} wrapped={s.wrapped} sc={s.sc} />)}
    {st.prison && <Prison m={d} p={st.prison} />}
    {st.news && <Newspaper m={d} p={st.news.p} ry={st.news.ry} sc={st.news.sc} />}
  </>
);

export const SetAfter: React.FC<P> = ({d, f, st, cam}) => (
  <>
    {st.ices.map((q, i) => <IceBlock key={i} m={d} p={q.p} sc={q.sc} ry={q.ry} cover={q.cover} melt={q.melt} f={f} />)}
    {st.drinks.map((p, i) => <ColdDrink key={i} m={d} p={p} f={f} />)}
    {st.coins.map((c, i) => <Coins key={i} m={d} p={c.p} n={c.n} f={f} cam={cam} />)}
  </>
);
