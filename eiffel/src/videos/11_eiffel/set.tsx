// Set for 11_eiffel: picks the hand-built 1925 diorama for the current beat (st.loc) + voice master.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useEiffelMats, TamanEiffelSet, KafeParisSet, PercetakanSet, SuiteHotelSet, BawahMenaraSet, StasiunSet, PelabuhanSet, KantorPoissonSet, AirportTarmacSet, type EiffelMats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'eiffel/master.mp3', bed: null};
export const useSetData = () => useEiffelMats();

type P = {d: EiffelMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Env: React.FC<{d: EiffelMats; f: number; st: Stage; tod: Tod}> = ({d, f, st, tod}) => {
  switch (st.loc) {
    case 'kafe': return <KafeParisSet m={d} f={f} />;
    case 'percetakan': return <PercetakanSet m={d} f={f} />;
    case 'suite': return <SuiteHotelSet m={d} f={f} />;
    case 'bawah': return <BawahMenaraSet m={d} f={f} />;
    case 'stasiun': return <StasiunSet m={d} f={f} />;
    case 'pelabuhan': return <PelabuhanSet m={d} f={f} />;
    case 'kantor': return <KantorPoissonSet m={d} f={f} />;
    case 'airport': return <AirportTarmacSet m={d} f={f} />;
    case 'taman':
    default: return <TamanEiffelSet m={d} f={f} golden={!!st.extra.includes('golden') && tod === 'golden'} />;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => <Env d={d} f={f} st={st} tod={tod} />;
export const SetAfter: React.FC<P> = () => null;
