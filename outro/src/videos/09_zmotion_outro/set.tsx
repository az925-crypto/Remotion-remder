// Set for 09_zmotion_outro: Zmotion 3D toon creator studio + standalone jingle/SFX master.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, ZmotionStudio, type Mats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'outro/master.mp3',
  bed: null,
};

export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f}) => <ZmotionStudio m={d} f={f} />;
export const SetAfter: React.FC<P> = () => null;
