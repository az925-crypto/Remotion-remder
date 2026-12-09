// Set for 10_adidas: 1930s downtown block (Town) + the Dassler factory, the canal, brand boards,
// hero sneakers, Olympic medal and the two graves.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {useAdiMats, Factory, River, Shoe, BrandBoard, Medal, Grave, StreetSign, BoardLow, Coins, Tree, type AdiMats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'adidas/master.mp3',
  bed: null,
};

export const useSetData = () => useAdiMats();

type P = {d: AdiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.river && <River m={d} p={[0, 0, 7.4]} w={1.7} bridge />}
    <Factory m={d} p={[0, 0, 2.1]} w={8.2} h={5.4} d={4} sign={st.factorySign} sub={st.factorySub} smoke={st.smoke} split={st.split} />
    <Tree m={d} p={[-7.4, 0, 5.4]} sc={1.0} />
    <Tree m={d} p={[7.4, 0, 5.4]} sc={1.15} />
    {st.boards.map((b, i) => (
      <BrandBoard key={'bd' + i} m={d} p={b.p} ry={b.ry} sc={b.sc} brand={b.brand} />
    ))}
    {st.shoes.map((s, i) => (
      <Shoe key={'sh' + i} m={d} p={s.p} ry={s.ry} sc={s.sc} brand={s.brand} t={s.t ?? f / 30} />
    ))}
    {st.graves.map((g, i) => (
      <Grave key={'gv' + i} m={d} p={g.p} who={g.who} year={g.year} ry={g.ry} sc={g.sc} />
    ))}
    {st.signs.map((s, i) => (
      <StreetSign key={'sg' + i} m={d} p={s.p} l1={s.l1} l2={s.l2} bg={s.bg} fg={s.fg} bd={s.bd} ry={s.ry} sc={s.sc} />
    ))}
    {st.checkSign && <BoardLow m={d} p={st.checkSign.p} kind="check" />}
    {st.moneySign && <BoardLow m={d} p={st.moneySign.p} kind="money" />}
    {st.cars.map((c, i) => (
      <Car key={i} c={c} />
    ))}
  </>
);

export const SetAfter: React.FC<P> = ({d, f, st, cam}) => (
  <>
    <ThingsView t={st.things} f={f} cam={cam} />
    {st.medal && <Medal m={d} p={st.medal.p} k={st.medal.k} />}
    {st.coins.map((c, i) => (
      <Coins key={'co' + i} m={d} p={c.p} n={c.n} t={c.t} cam={cam} />
    ))}
  </>
);
