// Set for 13_airbnb: renders the user's GLB environment for the beat's loc (+ story hero props) and the voice master.
import React from 'react';
import {getInputProps} from 'remotion';
import {envCount} from './assets';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {
  useAbMats, EnvNode, Ground, CerealBox, Laptop, BigScreen, BillPile, DebtMeter, Papers, Eureka, Trolley, DesignScreen,
  Newspaper, Microphone, PressFlash, CashStack, LunasBill, Cheque, Coins, AirbnLogo, MapDots, DebugHUD, type AbMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'airbnb/master.mp3', bed: null};
export const useSetData = () => useAbMats();

type P = {d: AbMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

/** last rendered location (throttles the [env] CI log to one line per location change) */
let lastLoc = '';

const Env: React.FC<{d: AbMats; f: number; st: Stage}> = ({d, f, st}) => {
  const has = (k: string) => st.extra.includes(k);
  envCount.env++;
  if (envCount.firstLoc === '-') envCount.firstLoc = st.loc;
  if (envCount.env === 1 || lastLoc !== st.loc) { console.warn(`[env] Env f=${f.toFixed(0)} loc=${st.loc} extra=${st.extra.join(',')}`); lastLoc = st.loc; }
  switch (st.loc) {
    // ---------------------------------------------------------------- 01 apartemen (hook / start / flop / debt / cash)
    case 'apartment':
      return (<>
        <EnvNode loc="apartment" />
        {has('laptopChart') && <Laptop m={d} p={[1.05, 0.87, -2.5]} ry={0.22} sc={1.7} screen="chart" />}
        {has('heroBox') && <CerealBox m={d} p={[2.55, 1.42, -2.5]} ry={-0.35} sc={2.3} kind="obama" />}
        {has('laptopAirbed') && <Laptop m={d} p={[-1.35, 0.34, 0.35]} ry={0.0} sc={1.7} screen="airbed" />}
        {has('screen0') && <BigScreen m={d} p={[0.7, 0, -1.4]} ry={0.0} sc={1.25} />}
        {has('bills') && <BillPile m={d} p={[1.6, 0.87, -2.45]} sc={1.2} />}
        {has('meter') && <DebtMeter m={d} p={[2.5, 1.75, -4.2]} ry={0.0} sc={1.5} />}
        {has('cash') && <CashStack m={d} p={[1.7, 0.87, -2.5]} sc={1.35} />}
        {has('lunas') && <LunasBill m={d} p={[0.3, 1.7, -4.18]} ry={0.0} sc={1.6} />}
        {has('lunas') && <LunasBill m={d} p={[-0.6, 1.7, -4.18]} ry={0.0} sc={1.6} />}
      </>);

    // ---------------------------------------------------------------- 02 ruang rapat investor (reject)
    case 'boardroom':
      return (<>
        <EnvNode loc="boardroom" />
        {has('papers') && <Papers m={d} p={[0.1, 0.87, -0.35]} sc={1.3} />}
        {has('papers') && <Papers m={d} p={[-0.5, 0.87, -0.7]} sc={1.1} />}
        {/* foreground dressing on the near table so the boardroom frame is not a bare tabletop */}
        {has('papers') && <Laptop m={d} p={[-0.5, 0.87, -1.8]} ry={0.5} sc={1.5} screen="chart" />}
        {has('papers') && <Papers m={d} p={[0.9, 0.87, -1.9]} sc={1.4} />}
        {has('papers') && <Papers m={d} p={[-1.5, 0.87, -1.75]} sc={1.2} />}
      </>);

    // ---------------------------------------------------------------- 03 lorong supermarket (craft)
    case 'supermarket':
      return (<>
        <EnvNode loc="supermarket" />
        {has('trolley') && <Trolley m={d} p={[-3.0, 0, -3.6]} ry={0.35} sc={1.35} />}
        {has('design') && <DesignScreen m={d} p={[3.0, 1.35, -3.6]} ry={-0.42} sc={1.4} />}
      </>);

    // ---------------------------------------------------------------- 04 lantai kotak sereal (glue / price)
    case 'cerealfloor':
      return (<>
        <EnvNode loc="cerealfloor" />
        {has('glueBox') && <CerealBox m={d} p={[-0.9, 0.62, -0.2]} ry={0.5} sc={2.4} kind="mccain" />}
        {has('glueBox') && <CerealBox m={d} p={[1.5, 0.62, -1.4]} ry={-0.4} sc={2.4} kind="obama" />}
        {has('price') && <CerealBox m={d} p={[-0.5, 0.53, -0.5]} ry={0.15} sc={2.0} kind="obama" />}
        {has('price') && <CerealBox m={d} p={[0.5, 0.53, -0.5]} ry={-0.15} sc={2.0} kind="mccain" />}
      </>);

    // ---------------------------------------------------------------- 05 stand jualan pemilu (idea / doubt)
    case 'campaign':
      return (<>
        <EnvNode loc="campaign" />
        {has('eureka') && <Eureka m={d} p={[-1.2, 2.15, 0.3]} f={f} sc={1.5} />}
        {has('box') && <CerealBox m={d} p={[0, 1.41, -0.35]} ry={0.1} sc={2.2} kind="obama" />}
        {has('box') && <CerealBox m={d} p={[0.5, 1.36, -0.5]} ry={-0.2} sc={2.0} kind="mccain" />}
      </>);

    // ---------------------------------------------------------------- 06 studio berita / koran (boom)
    case 'newsroom':
      return (<>
        <EnvNode loc="newsroom" />
        {has('news') && <Newspaper m={d} p={[-1.25, 1.7, -0.7]} ry={0.35} sc={1.5} />}
        {has('news') && <Newspaper m={d} p={[1.25, 2.0, -0.9]} ry={-0.35} sc={1.4} />}
        {has('news') && <Microphone m={d} p={[0.35, 1.12, 0.15]} sc={1.1} />}
        {has('news') && <Microphone m={d} p={[-0.35, 1.12, 0.15]} sc={1.1} />}
        {has('flash') && <PressFlash m={d} p={[-1.7, 1.9, 1.5]} f={f} ph={0.0} />}
        {has('flash') && <PressFlash m={d} p={[1.8, 1.6, 1.3]} f={f} ph={0.7} />}
        {has('flash') && <PressFlash m={d} p={[-0.2, 2.1, 1.8]} f={f} ph={1.3} />}
      </>);

    // ---------------------------------------------------------------- 07 ruang wawancara YC + peta (pitch / turn / quote / end)
    case 'yc':
      return (<>
        <EnvNode loc="yc" />
        {has('cheque') && <Cheque m={d} p={[0.4, 1.15, 0.2]} ry={-0.3} sc={1.4} />}
        {has('coins') && <Coins m={d} p={[-0.2, 1.2, 0.1]} n={14} spread={[1.4, 0.9]} y={1.5} seed={4} />}
        {has('dots') && <MapDots m={d} p={[0.75, 2.55, -4.5]} n={30} seed={2} />}
      </>);

    default:
      return <EnvNode loc="yc" />;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  {tod === 'workshop' && <Ground m={d} />}
  <Env d={d} f={f} st={st} />
  {!!(getInputProps() as {debug?: boolean} | null)?.debug && <DebugHUD loc={st.loc} />}
</>);
export const SetAfter: React.FC<P> = () => null;
