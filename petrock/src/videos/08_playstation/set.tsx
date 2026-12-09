// Set for 08_playstation: eight custom 1991-1995 dioramas, one active per beat. The stage picks the environment;
// this file only maps it to a set component. Props carry the voice master.
import React from 'react';
import * as THREE from 'three';
import {shotAt} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {useMats, Ces, Throne, Board, Press, Lab, StudioSet, StoreSet, ChartSet, type Mats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'playstation/master.mp3',
  bed: null,
};

export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const shot = shotAt(f).name;
  return (
    <>
      {st.env === 'ces' && <Ces m={d} f={f} shot={shot} />}
      {st.env === 'throne' && <Throne m={d} f={f} shot={shot} />}
      {st.env === 'board' && <Board m={d} f={f} shot={shot} />}
      {st.env === 'press' && <Press m={d} f={f} shot={shot} />}
      {st.env === 'lab' && <Lab m={d} f={f} shot={shot} />}
      {st.env === 'studio' && <StudioSet m={d} f={f} shot={shot} />}
      {st.env === 'store' && <StoreSet m={d} f={f} shot={shot} />}
      {st.env === 'chart' && <ChartSet m={d} f={f} shot={shot} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
