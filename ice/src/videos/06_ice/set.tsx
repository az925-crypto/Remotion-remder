// Set for 06_ice: land / frozen lake / open sea / tropical island swap per beat + custom ice props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {
  useIceMats, Ground, FrozenLake, Waves, Ship, Island, IceBlock,
  Newspaper, SceneCard, Coins, ColdDrink, type IceMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'ice/master.mp3',
  bed: null,
};

export const useSetData = () => useIceMats();

type P = {d: IceMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st}) => (
  <>
    {!st.lake && !st.waves && !st.island && <Ground m={d} kind={st.ground} />}
    {st.lake && <FrozenLake m={d} f={f} />}
    {st.waves && <Waves m={d} f={f} />}
    {st.island && <Island m={d} f={f} />}
    {st.ships.map((s, i) => <Ship key={i} m={d} p={s.p} ry={s.ry} f={f} cargo={s.cargo} wrapped={s.wrapped} sc={s.sc} />)}
    {st.mill && <SceneCard m={d} kind="sawmill" p={st.mill} />}
    {st.prison && <SceneCard m={d} kind="prison" p={st.prison} />}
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
