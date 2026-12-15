// Set for 14_hedy: renders the user's GLB environment for the beat's loc (+ story hero props) and audio.
import React from 'react';
import {getInputProps} from 'remotion';
import * as THREE from 'three';
import {envCount} from './assets';
import type {Tod} from '../../engine/look/look';
import {
  useHedyMats, EnvNode, Ground, WifiIcon, BluetoothIcon, GpsIcon, FilmCamera, Searchlights, PressFlash,
  FilmPoster, BlueprintDesk, Eureka, Torpedo, RedJamBeam, HopSignal, ExplosionBurst, PianoRoll, FreqHopBoard,
  PatentStamp, PatentFolder, WarBondStage, ArchiveClock, LabMonitors, SignalWaves, GoldFramePortrait, DebugHUD,
  type HedyMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'hedy/voice.wav', bed: null};
export const useSetData = () => useHedyMats();

type P = {d: HedyMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

let lastLoc = '';

const Env: React.FC<{d: HedyMats; f: number; st: Stage}> = ({d, f, st}) => {
  const has = (k: string) => st.extra.includes(k);
  envCount.env++;
  if (envCount.firstLoc === '-') envCount.firstLoc = st.loc;
  if (envCount.env === 1 || lastLoc !== st.loc) {
    console.warn(`[env] Env f=${f.toFixed(0)} loc=${st.loc} extra=${st.extra.join(',')}`);
    lastLoc = st.loc;
  }

  const p = Math.min(1, Math.max(0, st.shotT / 4.5));

  switch (st.loc) {
    case 'hollywood':
      return (<>
        <EnvNode loc="hollywood" />
        {has('splitHook') && (<>
          <FilmCamera m={d} p={[-2.1, 0, 0.8]} ry={0.45} sc={1.1} />
          <PatentFolder m={d} p={[-0.95, 0.92, 0.5]} ry={0.2} sc={1.15} />
          <WifiIcon m={d} p={[1.65, 2.0, -0.2]} sc={1.15} />
          <BluetoothIcon m={d} p={[2.45, 1.55, 0.1]} sc={1.1} />
        </>)}
        {has('redCarpet') && (<>
          <Searchlights m={d} f={f} p={[0, 0, -2.5]} />
          <FilmPoster m={d} p={[0, 1.5, -1.6]} sc={1.1} />
          <PressFlash m={d} p={[-1.9, 1.6, 0.6]} f={f} ph={0.2} />
          <PressFlash m={d} p={[1.9, 1.5, 0.8]} f={f} ph={1.1} />
          <PressFlash m={d} p={[0.3, 1.8, 0.4]} f={f} ph={2.0} />
        </>)}
        {has('warBond') && (<>
          <WarBondStage m={d} p={[1.5, 0, 0.5]} sc={1.05} />
        </>)}
        {has('hallOfFame') && (<>
          <Searchlights m={d} f={f} p={[0, 0, -2.5]} />
          <GoldFramePortrait m={d} p={[0, 1.35, -1.1]} sc={1.15} />
        </>)}
      </>);

    case 'workshop':
      return (<>
        <EnvNode loc="workshop" />
        {has('nightStudy') && <BlueprintDesk m={d} p={[-0.15, 0.94, -0.35]} />}
        {has('eureka') && <Eureka m={d} p={[-1.25, 2.35, -0.35]} f={f} sc={1.05} />}
        {has('modernLab') && (<>
          <LabMonitors m={d} p={[-0.15, 0.95, -0.55]} />
          <PatentFolder m={d} p={[-0.15, 0.96, -0.15]} sc={1.2} />
        </>)}
      </>);

    case 'ocean':
      return (<>
        <EnvNode loc="ocean" />
        {has('torpedoMiss') && (<>
          <Torpedo m={d} p={[-1.4 + p * 5.2, 0.35, 0.4 + Math.max(0, p - 0.45) * 3.8]} ry={p > 0.45 ? -0.55 : 0} sc={1.15} />
          <RedJamBeam m={d} p={[1.8, 0.65, -0.3]} ry={0.75} len={3.8} />
        </>)}
        {has('torpedoHit') && (<>
          <Torpedo m={d} p={[-1.5 + p * 6.4, 0.45, 0.2 - p * 0.9]} ry={0.14} sc={1.15} />
          <RedJamBeam m={d} p={[1.2, 0.5, 1.4]} ry={0.2} len={3.5} />
          <HopSignal m={d} f={f} p={[1.4, 0.4, -0.2]} />
          {p > 0.72 && <ExplosionBurst m={d} p={[4.9, 0.85, -0.7]} sc={1.25} />}
        </>)}
      </>);

    case 'piano':
      return (<>
        <EnvNode loc="piano" />
        {has('pianoRoll') && <PianoRoll m={d} p={[1.95, 1.28, 0.55]} sc={0.95} />}
        {has('freqBoard') && <FreqHopBoard m={d} p={[0.35, 2.05, 0.65]} f={f} sc={1.15} />}
      </>);

    case 'navy':
      return (<>
        <EnvNode loc="navy" />
        {has('patentStamp') && <PatentStamp m={d} p={[0, 0.95, -0.15]} slam={st.shotT > 1.8} sc={1.25} />}
        {has('patentFolder') && <PatentFolder m={d} p={[0, 0.95, -0.15]} sc={1.2} />}
      </>);

    case 'archive':
      return (<>
        <EnvNode loc="archive" />
        <PatentFolder m={d} p={[-0.52, 1.12, -0.85]} sc={1.15} />
        <ArchiveClock m={d} p={[0.85, 1.85, -0.85]} f={f} sc={1.15} />
      </>);

    case 'city':
      return (<>
        <EnvNode loc="city" />
        {has('techIcons') && (<>
          <SignalWaves m={d} p={[0, 0.15, -2.0]} f={f} />
          <WifiIcon m={d} p={[-1.85, 2.75, -1.2]} sc={1.3} />
          <BluetoothIcon m={d} p={[1.85, 2.75, -1.2]} sc={1.25} />
          <GpsIcon m={d} p={[0, 3.85, -1.2]} sc={1.3} />
        </>)}
        {has('duality') && (<>
          <FilmCamera m={d} p={[-1.75, 0, 1.0]} ry={0.35} sc={1.1} />
          <WifiIcon m={d} p={[1.65, 1.9, 0.9]} sc={1.2} />
          <BluetoothIcon m={d} p={[2.35, 1.25, 1.0]} sc={1.05} />
        </>)}
      </>);

    default:
      return <EnvNode loc="hollywood" />;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  {tod === 'workshop' && <Ground m={d} />}
  <Env d={d} f={f} st={st} />
  {!!(getInputProps() as {debug?: boolean} | null)?.debug && <DebugHUD loc={st.loc} />}
</>);
export const SetAfter: React.FC<P> = () => null;
