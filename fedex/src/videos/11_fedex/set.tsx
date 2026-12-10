// Set for 11_fedex — picks the 3D diorama for the current beat (st.loc) and renders the shared scene props.
import React from 'react';
import * as THREE from 'three';
import {shotAt} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {useFedexMats, HookSet, OfficeSet, AirfieldSet, InvoiceSet, BankSet, BoardroomSet, VegasSet, CasinoSet, CasinoExitSet, RunwayMorningSet, CargoHubSet, WorldMapSet, RunwaySunsetSet, type FedexMats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'fedex/master.mp3', bed: null};
export const useSetData = () => useFedexMats();

type P = {d: FedexMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Env: React.FC<{d: FedexMats; f: number; st: Stage; tod: Tod; shot: string}> = ({d, f, st, tod, shot}) => {
  switch (st.loc) {
    case 'hook': return <HookSet m={d} f={f} tod={tod} />;
    case 'office': return <OfficeSet m={d} f={f} shot={shot} />;
    case 'airfield': return <AirfieldSet m={d} f={f} tod={tod} />;
    case 'invoice': return <InvoiceSet m={d} f={f} />;
    case 'bank': return <BankSet m={d} f={f} />;
    case 'boardroom': return <BoardroomSet m={d} f={f} shot={shot} />;
    case 'vegas': return <VegasSet m={d} f={f} tod={tod} />;
    case 'casino': return <CasinoSet m={d} f={f} shot={shot} />;
    case 'casinoExit': return <CasinoExitSet m={d} f={f} />;
    case 'runwayMorning': return <RunwayMorningSet m={d} f={f} tod={tod} />;
    case 'cargoHub': return <CargoHubSet m={d} f={f} tod={tod} />;
    case 'worldMap': return <WorldMapSet m={d} f={f} />;
    case 'runwaySunset': return <RunwaySunsetSet m={d} f={f} tod={tod} />;
    default: return <OfficeSet m={d} f={f} shot={shot} />;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => <Env d={d} f={f} st={st} tod={tod} shot={shotAt(f).name} />;
export const SetAfter: React.FC<P> = () => null;
