// Set for 11_fedex — picks the living 3D environment for the current beat (st.loc + shot) and renders it.
import React from 'react';
import * as THREE from 'three';
import {shotAt} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {useFedexMats, AirportSet, OfficeSet, BankSet, VegasSet, CasinoSet, MeetingSet, HQSet, type FedexMats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'fedex/master.mp3', bed: null};
export const useSetData = () => useFedexMats();

type P = {d: FedexMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Env: React.FC<{d: FedexMats; f: number; st: Stage; tod: Tod; shot: string}> = ({d, f, st, shot}) => {
  if (shot === 'hook') return <><AirportSet m={d} f={f} mode="night" /><CasinoSet m={d} f={f} shot="hook" /></>;
  switch (st.loc) {
    case 'airport':
      if (shot === 'fleet') return <AirportSet m={d} f={f} mode="morning" />;
      if (shot === 'monday') return <AirportSet m={d} f={f} mode="sunrise" />;
      return <AirportSet m={d} f={f} mode="golden" />;                       // end
    case 'office': return <OfficeSet m={d} f={f} shot={shot} />;
    case 'bank': return <BankSet m={d} f={f} />;
    case 'vegas': return <VegasSet m={d} f={f} people={st.people} />;
    case 'casino': return <CasinoSet m={d} f={f} shot={shot} people={st.people} />;
    case 'meeting': return <MeetingSet m={d} f={f} shot={shot} />;
    case 'hq': return <HQSet m={d} f={f} mode={shot === 'boom' ? 'boom' : 'empire'} />;
    default: return <OfficeSet m={d} f={f} shot={shot} />;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => <Env d={d} f={f} st={st} tod={tod} shot={shotAt(f).name} />;
export const SetAfter: React.FC<P> = () => null;
