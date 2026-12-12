// Set for 13_keripik: renders the beat's GLB environment (7 user packs) or its procedural set,
// wrapped in a closed room Shell (so the light-blue canvas never shows), + the story hero props.
import React from 'react';
import * as THREE from 'three';
import {getInputProps} from 'remotion';
import type {Tod} from '../../engine/look/look';
import {
  EnvNode, useKerMats, Shell, MejaTamuSet, PintuSet, CelahSet, DoorJamb,
  ThickPotatoPlate, ChipsBowl, ChefKnife, ThinSlices, PanFx, WhitePlateFork, KrekBurst, HappyStars,
  AngerBurst, ChipMountain, RaysGold, MenuCard, Steam, DebugHUD, type KerMats,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'keripik/master.mp3', bed: null};
export const useSetData = () => useKerMats();

type P = {d: KerMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// prop anchors consistent with PROPS in takes.ts
const MEJA_PLATE = [0.05, 0.8, 0.5] as const;    // meja-tamu table, in front of the snob
const MEJA_BOWL = [0.6, 0.8, 0.5] as const;
const MAIN_PLATE = [0.0, 0.85, 0.55] as const;   // GLB2 main dining table
const BOARD_PLATE = [0.0, 1.06, 0.12] as const;  // GLB4 board (hook)
const BOARD_BOWL = [0.95, 1.06, 0.0] as const;
const PAN = [-0.2, 1.0, 0.0] as const;           // GLB5 pan centre
const WHITE_PLATE = [0.9, 1.0, 0.3] as const;

const Scene: React.FC<P> = ({d, f, st}) => {
  const has = (k: string) => st.extra.includes(k);
  switch (st.loc) {
    case 'hook':
      return (<>
        <Shell m={d} />
        <EnvNode loc="board" />
        <ChefKnife m={d} p={[-0.05, 1.06, -0.05]} ry={0.4} />
        <ThickPotatoPlate m={d} p={[BOARD_PLATE[0], BOARD_PLATE[1], BOARD_PLATE[2]]} ry={-0.2} />
        <ChipsBowl m={d} p={[BOARD_BOWL[0], BOARD_BOWL[1], BOARD_BOWL[2]]} f={f} sc={0.8} />
      </>);
    case 'place':
      return <EnvNode loc="lake" />;
    case 'order':
      return (<>
        <Shell m={d} />
        <EnvNode loc="dining" />
        <ThickPotatoPlate m={d} p={[MAIN_PLATE[0], MAIN_PLATE[1], MAIN_PLATE[2]]} />
        {has('menu') && <MenuCard m={d} p={[0.42, 1.26, -0.15]} ry={0.3} tilt={-0.12} />}
      </>);
    case 'thick':
      return (<>
        <Shell m={d} />
        <MejaTamuSet m={d} f={f} />
        <ThickPotatoPlate m={d} p={[MEJA_PLATE[0], MEJA_PLATE[1], MEJA_PLATE[2]]} ry={-0.2} />
      </>);
    case 'return':
      return (<>
        <Shell m={d} />
        <PintuSet m={d} f={f} open={0.22} />
        <ThickPotatoPlate m={d} p={[-0.15, 0.96, 0.7]} ry={-0.4} />
      </>);
    case 'second':
      return (<>
        <Shell m={d} />
        <EnvNode loc="kitchen" />
        {has('knife') && <ChefKnife m={d} p={[-0.1, 1.0, -0.4]} ry={0.2} cut={(f / 30 * 2) % 1} />}
        {has('slices') && <ThinSlices m={d} p={[0.1, 1.0, -0.5]} n={5} />}
        <Steam m={d} p={[-2.5, 1.1, -1.6]} f={f} n={2} />
        <Steam m={d} p={[-3.5, 1.05, -2.6]} f={f} n={2} />
      </>);
    case 'reject':
      return (<>
        <Shell m={d} />
        <PintuSet m={d} f={f} open={0.55} />
        <ThickPotatoPlate m={d} p={[0.35, 0.96, 0.7]} ry={-0.5} />
      </>);
    case 'mad':
      return (<>
        <Shell m={d} />
        <EnvNode loc="kitchen" />
        <ChefKnife m={d} p={[-0.15, 1.0, -0.35]} ry={0.3} />
        {has('anger') && <AngerBurst m={d} p={[0, 1.34, 0.58]} sc={1.5} />}
      </>);
    case 'slice':
      return (<>
        <Shell m={d} />
        <EnvNode loc="board" />
        <ChefKnife m={d} p={[-0.02, 1.07, 0.05]} ry={0} cut={(f / 30 * 3) % 1} />
        <ThinSlices m={d} p={[0.22, 1.06, 0.05]} n={6} />
      </>);
    case 'fry':
      return (<>
        <Shell m={d} />
        <EnvNode loc="pan" />
        {has('panfx') && <PanFx m={d} p={[PAN[0], PAN[1], PAN[2]]} f={f} salt={has('salt') ? 1 : 0} r={0.95} />}
      </>);
    case 'dare':
      return (<>
        <Shell m={d} />
        <EnvNode loc="pan" />
        <DoorJamb m={d} p={[-2.15, 0, 0.45]} ry={0.35} />
        <WhitePlateFork m={d} p={[WHITE_PLATE[0], WHITE_PLATE[1], WHITE_PLATE[2]]} f={f} />
      </>);
    case 'crunch':
      return (<>
        <Shell m={d} />
        <MejaTamuSet m={d} f={f} />
        <ChipsBowl m={d} p={[MEJA_BOWL[0], MEJA_BOWL[1], MEJA_BOWL[2]]} f={f} sc={0.6} />
        {has('krek') && <KrekBurst m={d} p={[0.05, 1.42, -0.55]} sc={1.25} />}
      </>);
    case 'shock':
      return (<>
        <Shell m={d} />
        <CelahSet m={d} f={f} />
        {has('stars') && <HappyStars m={d} p={[0.55, 1.35, 0.3]} f={f} r={0.72} />}
      </>);
    case 'hit':
      return (<>
        <Shell m={d} />
        <EnvNode loc="dining" />
        <ChipsBowl m={d} p={[-3.1, 0.9, -2.3]} f={f} sc={0.5} />
        <ChipsBowl m={d} p={[3.1, 0.9, -2.3]} f={f} sc={0.5} />
        <ChipsBowl m={d} p={[MAIN_PLATE[0], MAIN_PLATE[1], MAIN_PLATE[2]]} f={f} sc={0.8} />
      </>);
    case 'boom':
      return (<>
        <Shell m={d} wall={d.wallCool} />
        <EnvNode loc="market" clones={1} cloneGap={-16} cloneDir="z" />
      </>);
    case 'end':
      return (<>
        <Shell m={d} />
        <EnvNode loc="stage" />
        {has('rays') && <RaysGold m={d} p={[1.2, 2.0, -1.2]} f={f} n={11} />}
        {has('mountain') && <ChipMountain m={d} p={[0.95, 0, 0.3]} f={f} n={120} />}
      </>);
    default:
      return (<><Shell m={d} /><EnvNode loc="board" /></>);
  }
};

export const SetBefore: React.FC<P> = ({d, f, st, cam}) => (<>
  <Scene d={d} f={f} st={st} cam={cam} vel={[]} tod={'day'} />
  {!!(getInputProps() as {debug?: boolean} | null)?.debug && <DebugHUD loc={st.loc} />}
</>);

export const SetAfter: React.FC<P> = () => null;
