// Set for 13_keripik: renders the beat's GLB environment (7 user packs) or its procedural set,
// plus the story hero props + the voice master. GLB are read from the composition-level cache.
import React from 'react';
import * as THREE from 'three';
import {getInputProps} from 'remotion';
import type {Tod} from '../../engine/look/look';
import {
  EnvNode, useKerMats, MejaTamuSet, PintuSet, CelahSet, DoorJamb,
  ThickPotatoPlate, ChipsBowl, ChefKnife, ThinSlices, PanFx, WhitePlateFork, KrekBurst, HappyStars,
  AngerLines, AngerBurst, ChipMountain, RaysGold, MenuCard, Chair, Steam, DebugHUD, type KerMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'keripik/master.mp3', bed: null};
export const useSetData = () => useKerMats();

type P = {d: KerMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// prop anchors consistent with PROPS in takes.ts
const PLATE_THICK = [0.05, 0.8, 1.15] as const;   // on the meja-tamu table, in front of the snob
const BOWL_TABLE = [0.55, 0.8, 1.15] as const;
const MAIN_PLATE = [0.0, 0.85, 0.2] as const;    // GLB2 main table
const SIDE_L = [-3.1, 0.85, -2.3] as const;
const SIDE_R = [3.1, 0.85, -2.3] as const;
const PAN = [-0.2, 1.0, 0.0] as const;           // GLB5 pan centre
const WHITE_PLATE = [0.9, 1.0, 0.3] as const;
const BOARD = [0.0, 1.05, 0.05] as const;        // GLB4 board

const Scene: React.FC<P> = ({d, f, st}) => {
  const has = (k: string) => st.extra.includes(k);
  switch (st.loc) {
    case 'hook':
      return (<>
        <EnvNode loc="board" />
        <ChefKnife m={d} p={[-0.12, 1.06, -0.05]} ry={0.5} />
        <ThickPotatoPlate m={d} p={[0.5, 1.05, 0.12]} ry={-0.3} />
        <ChipsBowl m={d} p={[1.02, 1.05, 0.05]} f={f} sc={0.95} />
      </>);
    case 'place':
      return <EnvNode loc="lake" />;
    case 'order':
      return (<>
        <EnvNode loc="dining" />
        <Chair m={d} p={[0.15, 0, 1.55]} ry={0} />
        <Chair m={d} p={[-3.1, 0, -0.7]} ry={0} />
        {has('plate') && <ThickPotatoPlate m={d} p={[MAIN_PLATE[0], MAIN_PLATE[1], MAIN_PLATE[2]]} />}
        {has('menu') && <MenuCard m={d} p={[0.66, 1.18, 1.2]} ry={0.3} tilt={-0.15} />}
      </>);
    case 'thick':
      return (<>
        <MejaTamuSet m={d} f={f} />
        <Chair m={d} p={[0, 0, 0.95]} ry={0} />
        <ThickPotatoPlate m={d} p={[PLATE_THICK[0], PLATE_THICK[1], PLATE_THICK[2]]} ry={-0.2} />
        {has('steam') && <Steam m={d} p={[PLATE_THICK[0], PLATE_THICK[1] + 0.22, PLATE_THICK[2]]} f={f} />}
      </>);
    case 'return':
      return (<>
        <PintuSet m={d} f={f} open={0.22} />
        <ThickPotatoPlate m={d} p={[0.2, 0.86, 0.9]} ry={-0.4} />
      </>);
    case 'second':
      return (<>
        <EnvNode loc="kitchen" />
        {has('knife') && <ChefKnife m={d} p={[-0.1, 1.0, -0.4]} ry={0.2} cut={(f / 30 * 2) % 1} />}
        {has('slices') && <ThinSlices m={d} p={[0.1, 1.0, -0.5]} n={5} />}
        {has('steam') && <><Steam m={d} p={[-2.5, 1.1, -1.6]} f={f} n={2} /><Steam m={d} p={[-3.5, 1.05, -2.6]} f={f} n={2} /></>}
      </>);
    case 'reject':
      return (<>
        <PintuSet m={d} f={f} open={0.55} />
        <ThickPotatoPlate m={d} p={[0.45, 0.9, 0.85]} ry={-0.5} />
      </>);
    case 'mad':
      return (<>
        <EnvNode loc="kitchen" />
        <ChefKnife m={d} p={[-0.15, 1.0, -0.35]} ry={0.3} />
        {has('anger') && <AngerBurst m={d} p={[0, 1.34, 0.58]} sc={1.6} />}
      </>);
    case 'slice':
      return (<>
        <EnvNode loc="board" />
        <ChefKnife m={d} p={[-0.02, 1.07, 0.05]} ry={0} cut={(f / 30 * 3) % 1} />
        <ThinSlices m={d} p={[0.22, 1.06, 0.05]} n={6} />
      </>);
    case 'fry':
      return (<>
        <EnvNode loc="pan" />
        {has('panfx') && <PanFx m={d} p={[PAN[0], PAN[1], PAN[2]]} f={f} salt={has('salt') ? 1 : 0} r={0.95} />}
      </>);
    case 'dare':
      return (<>
        <EnvNode loc="pan" />
        <DoorJamb m={d} p={[-2.15, 0, 0.45]} ry={0.35} />
        <WhitePlateFork m={d} p={[WHITE_PLATE[0], WHITE_PLATE[1], WHITE_PLATE[2]]} f={f} />
      </>);
    case 'crunch':
      return (<>
        <MejaTamuSet m={d} f={f} />
        <Chair m={d} p={[0, 0, 0.95]} ry={0} />
        <ChipsBowl m={d} p={[BOWL_TABLE[0], BOWL_TABLE[1], BOWL_TABLE[2]]} f={f} sc={0.9} />
        {has('krek') && <KrekBurst m={d} p={[0.3, 1.2, 1.0]} sc={1} />}
      </>);
    case 'shock':
      return (<>
        <CelahSet m={d} f={f} />
        {has('stars') && <HappyStars m={d} p={[0.55, 1.35, 0.3]} f={f} r={0.72} sc={1.1} />}
      </>);
    case 'hit':
      return (<>
        <EnvNode loc="dining" />
        <ChipsBowl m={d} p={[SIDE_L[0], SIDE_L[1], SIDE_L[2]]} f={f} sc={0.7} />
        <ChipsBowl m={d} p={[SIDE_R[0], SIDE_R[1], SIDE_R[2]]} f={f} sc={0.7} />
        <ChipsBowl m={d} p={[MAIN_PLATE[0], MAIN_PLATE[1], MAIN_PLATE[2]]} f={f} sc={0.9} />
        <Chair m={d} p={[-3.1, 0, -0.7]} ry={0} />
        <Chair m={d} p={[3.1, 0, -0.7]} ry={0} />
        <Chair m={d} p={[1.7, 0, -3.2]} ry={0} />
      </>);
    case 'boom':
      return (<>
        <EnvNode loc="market" clones={1} cloneGap={-16} cloneDir="z" />
      </>);
    case 'end':
      return (<>
        <EnvNode loc="stage" />
        {has('rays') && <RaysGold m={d} p={[1.4, 1.7, -1.2]} f={f} n={11} />}
        {has('mountain') && <ChipMountain m={d} p={[1.35, 0, 0.45]} f={f} n={80} />}
      </>);
    default:
      return <EnvNode loc="board" />;
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, cam}) => (<>
  <Scene d={d} f={f} st={st} cam={cam} vel={[]} tod={'day'} />
  {!!(getInputProps() as {debug?: boolean} | null)?.debug && <DebugHUD loc={st.loc} />}
</>);

export const SetAfter: React.FC<P> = () => null;
