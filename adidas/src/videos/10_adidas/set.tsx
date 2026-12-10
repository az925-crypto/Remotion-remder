// Set for 10_adidas — picks the 3D diorama for the current beat (st.loc) and renders the shared props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {useAdiMats, WorkshopSet, StadiumDaySet, OfficeSet, RiverValleySet, DivideSet, StadiumNightSet, CemeterySet, ModernCitySet, AerialCitySet, DowntownDressing, Shoe, Grave, Medal, Contract, MoneyCase, type AdiMats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'adidas/master.mp3', bed: null};
export const useSetData = () => useAdiMats();

type P = {d: AdiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Env: React.FC<{d: AdiMats; st: Stage; tod: Tod}> = ({d, st, tod}) => {
  switch (st.loc) {
    case 'aerial': return <AerialCitySet m={d} />;
    case 'workshop': return <WorkshopSet m={d} />;
    case 'stadiumDay': return <StadiumDaySet m={d} />;
    case 'office': return <OfficeSet m={d} />;
    case 'river': return <RiverValleySet m={d} golden={st.extra.includes('golden')} />;
    case 'factories': return <RiverValleySet m={d} golden={st.extra.includes('golden')} bridge={false} />;
    case 'divide': return <DivideSet m={d} />;
    case 'stadiumNight': return <StadiumNightSet m={d} />;
    case 'cemetery': return <CemeterySet m={d} />;
    case 'modern': return <ModernCitySet m={d} />;
    case 'downtown':
    default: return <><Town tod={tod} /><StreetClock hours={st.clock} /><DowntownDressing m={d} /></>;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Env d={d} st={st} tod={tod} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {st.shoes.map((s, i) => <Shoe key={'sh' + i} m={d} p={s.p} ry={s.ry} sc={s.sc} brand={s.brand} t={s.t ?? f / 30} />)}
    {st.graves.map((g, i) => <Grave key={'gv' + i} m={d} p={g.p} who={g.who} year={g.year} ry={g.ry} sc={g.sc} />)}
    {st.contract && <Contract m={d} p={st.contract.p} tear={st.contract.tear} />}
    {st.loc === 'stadiumNight' && <><MoneyCase m={d} p={[-2.0, 0, 6.15]} ry={0.3} brand="adidas" /><MoneyCase m={d} p={[2.0, 0, 6.15]} ry={-0.3} brand="puma" /></>}
  </>
);

export const SetAfter: React.FC<P> = ({d, st}) => (
  <>
    {st.medal && <Medal m={d} p={st.medal.p} k={st.medal.k} />}
  </>
);