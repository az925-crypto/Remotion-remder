// Set for 12_kfc: renders the user's GLB environment for the beat's loc (+ story hero props) + the voice master.
import React from 'react';
import {getInputProps} from 'remotion';
import {envCount} from './assets';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Car} from '../../engine/kits/downtown/street';
import {
  useKfcMats, EnvNode, DoorsSet, StageSet, GoldenBucket, RejectStamp, CountBoard, CabangBoard, KfcStorefront,
  Cheque2M, WhiteJacket, Coins, RainCurtain, MapRays, PressureCooker, ChickenPlate, Sparkles, OverpassCars, DebugHUD, type KfcMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kfc/master.mp3', bed: null};
export const useSetData = () => useKfcMats();

type P = {d: KfcMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

/** rejection counter value by beat time (count beat) */
const countTxt = (t: number) => (t < 1.6 ? '100x' : t < 3.6 ? '500x' : '1.009x');
const countCol = (t: number) => (t < 1.6 ? '#8fe8ff' : t < 3.6 ? '#f2b234' : '#ff4a3a');

const Env: React.FC<{d: KfcMats; f: number; st: Stage; tod: Tod}> = ({d, f, st, tod}) => {
  const t = f / 30;
  const has = (k: string) => st.extra.includes(k);
  const sp = st.shotT;   // seconds into the current beat
  envCount.env++;
  if (envCount.firstLoc === '-') envCount.firstLoc = st.loc;
  console.warn(`[env] Env f=${f.toFixed(0)} loc=${st.loc} extra=${st.extra.join(',')}`);
  const DBG = !!(getInputProps() as {debug?: boolean} | null)?.debug;
  switch (st.loc) {
    case 'home':
      return (<>
        <EnvNode loc="home" />
        {has('jacket') && <WhiteJacket m={d} p={[-2.55, 0.5, -1.25]} ry={0.5} />}
        {has('coins') && <Coins m={d} n={5} spread={[0.7, 0.5]} y={0.88} seed={5} />}
        {has('coins') && <mesh material={d.glowWarm} position={[1.5, 1.0, -0.6]} scale={0.5}><sphereGeometry args={[0.5, 14, 10]} /></mesh>}
      </>);
    case 'kitchen':
      return (<>
        <EnvNode loc="kitchen" />
        {has('cooker') && <PressureCooker m={d} p={[-0.55, 0.95, 0.35]} sc={1.15} />}
        {has('plate') && <ChickenPlate m={d} p={[0.35, 0.95, 0.8]} ry={-0.3} steam={sp} />}
      </>);
    case 'highway':
      return (<>
        <EnvNode loc="highway" />
        {has('cooker') && <PressureCooker m={d} p={[2.1, 0.02, 4.6]} sc={1.1} />}
        {has('store') && <KfcStorefront m={d} p={[-7.2, 0, -5.4]} ry={0.34} f={f} />}
      </>);
    case 'carnight':
      return (<>
        <EnvNode loc="carnight" />
        <RainCurtain m={d} f={f} />
        {/* practical: the dome light left on inside the old car */}
        <mesh material={d.glowWarm} position={[0.15, 1.5, 0.2]} scale={0.3}><sphereGeometry args={[0.5, 14, 10]} /></mesh>
        <mesh material={d.glowWarm} position={[0.15, 1.5, 0.2]} scale={0.85}><sphereGeometry args={[0.5, 14, 10]} /></mesh>
        {has('jacket') && <WhiteJacket m={d} p={[-0.38, 0.86, 0.22]} ry={1.5} />}
      </>);
    case 'resto1010':
      return (<>
        <EnvNode loc="resto1010" />
        {has('plate') && <ChickenPlate m={d} p={[0.2, 1.06, -0.2]} ry={0.2} steam={sp} sc={1.1} />}
        {has('stars') && <Sparkles m={d} p={[0.2, 1.75, -1.9]} f={f} n={7} r={0.72} sc={1} />}
      </>);
    case 'branch':
      return (<>
        <EnvNode loc="branch" clones={has('row') ? 4 : 0} cloneGap={9.2} />
        {has('rays') && <MapRays m={d} p={[5.40, 3.20, -4.18]} f={f} targets={[[-1.9, 1.0], [-1.1, -1.15], [0.3, -1.3], [1.5, 0.7], [2.0, -0.3], [-0.4, 1.25], [0.9, 1.35]]} sc={1} />}
        {has('cabang') && <CabangBoard m={d} p={[-1.6, 5.6, -3.4]} s={[5.4, 2.7]} />}
      </>);
    case 'doors':
      return (<>
        <DoorsSet m={d} f={f} />
        {has('counter') && <CountBoard m={d} p={[0, 5.25, -0.30]} s={[2.6, 1.3]} txt={countTxt(sp)} col={countCol(sp)} />}
      </>);
    case 'stage':
      return (<>
        <StageSet m={d} f={f} />
        {has('cheque') && <Cheque2M m={d} p={[0, 1.78, 3.46]} s={[2.6, 1.3]} tilt={-0.35} />}
      </>);
    case 'resto':
    default:
      return (<>
        <EnvNode loc="resto" />
        {has('car') && <Car c={{p: [-3.6, 0, 3.9], ry: 0.22, col: '#6a5a48'}} />}
        {has('overpass') && <OverpassCars f={f} />}
        {has('stamp') && <RejectStamp m={d} p={[-2.15, 2.35, 3.35]} s={[1.9, 0.95]} ry={-0.34} />}
        {has('bucket') && <GoldenBucket m={d} p={[3.5, 0, 1.9]} sc={1.15} f={f} />}
      </>);
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Env d={d} f={f} st={st} tod={tod} />
  {!!(getInputProps() as {debug?: boolean} | null)?.debug && <DebugHUD loc={st.loc} />}
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);
export const SetAfter: React.FC<P> = () => null;
