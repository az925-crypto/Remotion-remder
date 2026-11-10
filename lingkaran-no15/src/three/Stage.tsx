/**
 * Panggung 3D: bidang koordinat miring, sumbu, titik P, dan lingkaran
 * sensor yang tumbuh. Semua ukuran/animasi berasal dari frame global.
 */
import React, {useLayoutEffect, useMemo} from "react";
import {useCurrentFrame} from "remotion";
import {useThree} from "@react-three/fiber";
import * as THREE from "three";
import {C, MATH} from "../theme";
import {
  CAMERA,
  CANVAS_H,
  CANVAS_W,
  CONTENT,
  PLANE,
  getOrbit,
  getStageState,
} from "./stage";

/** Menyamakan kamera R3F dengan kamera cermin di stage.ts. */
const CameraSync: React.FC = () => {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = CAMERA.fov;
    cam.aspect = CANVAS_W / CANVAS_H;
    cam.near = CAMERA.near;
    cam.far = CAMERA.far;
    cam.position.set(...CAMERA.position);
    cam.lookAt(...CAMERA.target);
    cam.updateProjectionMatrix();
  }, [camera]);
  return null;
};

/** Grid bidang koordinat (garis tipis 1 unit + garis utama 5 unit). */
const Grid: React.FC<{opacity: number}> = ({opacity}) => {
  const {minor, major} = useMemo(() => {
    const minorPos: number[] = [];
    const majorPos: number[] = [];
    for (let x = Math.ceil(PLANE.minX); x <= PLANE.maxX; x++) {
      const target = x % 5 === 0 ? majorPos : minorPos;
      target.push(x, PLANE.minY, 0, x, PLANE.maxY, 0);
    }
    for (let y = Math.ceil(PLANE.minY); y <= PLANE.maxY; y++) {
      const target = y % 5 === 0 ? majorPos : minorPos;
      target.push(PLANE.minX, y, 0, PLANE.maxX, y, 0);
    }
    const build = (arr: number[]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
      return g;
    };
    return {minor: build(minorPos), major: build(majorPos)};
  }, []);

  return (
    <group>
      <lineSegments geometry={minor}>
        <lineBasicMaterial color={C.grid} transparent opacity={opacity * 0.85} />
      </lineSegments>
      <lineSegments geometry={major}>
        <lineBasicMaterial color={C.gridMajor} transparent opacity={opacity} />
      </lineSegments>
    </group>
  );
};

/** Sumbu X dan Y + ujung panah. */
const Axes: React.FC<{opacity: number}> = ({opacity}) => {
  const lenX = PLANE.axisXEnd - PLANE.minX;
  const lenY = PLANE.axisYEnd - PLANE.minY;
  // Sumbu diangkat sedikit di atas bidang agar tidak z-fighting dengan grid.
  const z = 0.08;
  return (
    <group>
      <mesh position={[PLANE.minX + lenX / 2, 0, z]}>
        <boxGeometry args={[lenX, 0.1, 0.1]} />
        <meshBasicMaterial color={C.blue} transparent opacity={opacity} />
      </mesh>
      <mesh position={[PLANE.axisXEnd + 0.45, 0, z]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.34, 0.9, 24]} />
        <meshBasicMaterial color={C.blue} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, PLANE.minY + lenY / 2, z]}>
        <boxGeometry args={[0.1, lenY, 0.1]} />
        <meshBasicMaterial color={C.teal} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, PLANE.axisYEnd + 0.45, z]}>
        <coneGeometry args={[0.34, 0.9, 24]} />
        <meshBasicMaterial color={C.teal} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, 0, z]}>
        <sphereGeometry args={[0.17, 20, 20]} />
        <meshBasicMaterial color={C.ink} transparent opacity={opacity} />
      </mesh>
    </group>
  );
};

/** Garis bantu: P(4,-3) ke sumbu X. */
const HelperLine: React.FC<{opacity: number}> = ({opacity}) => (
  <mesh position={[MATH.center.x, MATH.center.y / 2, 0.07]}>
    <boxGeometry args={[0.11, Math.abs(MATH.center.y), 0.09]} />
    <meshBasicMaterial color={C.amber} transparent opacity={opacity * 0.95} />
  </mesh>
);

/** Garis radius mendatar (P ke titik singgung / ke tepi lingkaran baru). */
const RadiusLine: React.FC<{
  fromX: number;
  toX: number;
  y: number;
  opacity: number;
  color: string;
}> = ({fromX, toX, y, opacity, color}) => (
  <group position={[0, 0, 0.08]}>
    <mesh position={[(fromX + toX) / 2, y, 0]}>
      <boxGeometry args={[Math.abs(toX - fromX), 0.12, 0.09]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
    <mesh position={[toX, y, 0]}>
      <boxGeometry args={[0.1, 0.55, 0.09]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  </group>
);

/** Cincin (sensor) + cakram isian tipis. */
const Circle: React.FC<{
  radius: number;
  opacity: number;
  color: string;
  discOpacity?: number;
}> = ({radius, opacity, color, discOpacity = 0}) => {
  const r = Math.max(radius, 0.0001);
  return (
    <group position={[0, 0, 0.26]}>
      <mesh scale={r}>
        <torusGeometry args={[1, 0.021, 10, 180]} />
        <meshStandardMaterial
          color={color}
          roughness={0.32}
          metalness={0.08}
          transparent
          opacity={opacity}
        />
      </mesh>
      {discOpacity > 0 ? (
        <mesh scale={r} position={[0, 0, -0.02]}>
          <circleGeometry args={[1, 128]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={opacity * discOpacity}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ) : null}
    </group>
  );
};

/** Gelombang denyut pada lingkaran baru. */
const PulseRings: React.FC<{
  radius: number;
  wave: number;
  active: number;
  color: string;
}> = ({radius, wave, active, color}) => (
  <group position={[0, 0, 0.26]}>
    {[0, 1, 2].map((i) => {
      const phase = (((wave / 46 + i / 3) % 1) + 1) % 1;
      const r = Math.max(radius + phase * 2.8, 0.0001);
      return (
        <mesh key={i} scale={r}>
          <torusGeometry args={[1, 0.012, 8, 140]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={(1 - phase) * 0.5 * active}
            depthWrite={false}
          />
        </mesh>
      );
    })}
  </group>
);

/** Penanda titik (P / titik singgung). */
const PointMarker: React.FC<{
  x: number;
  y: number;
  color: string;
  opacity: number;
  scale?: number;
  halo?: boolean;
}> = ({x, y, color, opacity, scale = 1, halo = false}) => (
  <group position={[x, y, 0.3]} scale={scale}>
    {halo ? (
      <mesh position={[0, 0, -0.14]}>
        <torusGeometry args={[0.62, 0.07, 8, 48]} />
        <meshBasicMaterial color={color} transparent opacity={opacity * 0.55} />
      </mesh>
    ) : null}
    <mesh position={[0, 0, -0.1]}>
      <sphereGeometry args={[0.42, 24, 24]} />
      <meshBasicMaterial color={C.white} transparent opacity={opacity} />
    </mesh>
    <mesh position={[0, 0, 0.06]}>
      <sphereGeometry args={[0.3, 24, 24]} />
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.05}
        transparent
        opacity={opacity}
      />
    </mesh>
  </group>
);

/** Seluruh isi panggung. */
export const Stage: React.FC = () => {
  const frame = useCurrentFrame();
  const s = getStageState(frame);
  const orbit = getOrbit(frame);
  const pulse = 1 + 0.14 * Math.sin(frame * 0.16) * s.tangent;

  return (
    <>
      <CameraSync />
      <ambientLight intensity={1.05} />
      <directionalLight position={[6, 12, 16]} intensity={0.75} />
      <group
        position={[CONTENT.offsetX, CONTENT.offsetY, 0]}
        rotation={[CONTENT.tilt, orbit, 0]}
      >
        <Grid opacity={s.grid * s.dim} />
        <Axes opacity={s.axes * s.dim} />
        <HelperLine opacity={s.helper * s.dim} />

        <Circle
          radius={s.r1}
          opacity={s.circle1 * s.dim}
          color={C.blue}
          discOpacity={0.16}
        />
        <RadiusLine
          fromX={MATH.center.x}
          toX={MATH.tangent.x}
          y={MATH.center.y}
          opacity={s.radiusLine * s.dim}
          color={C.amber}
        />
        <PointMarker
          x={MATH.tangent.x}
          y={MATH.tangent.y}
          color={C.amber}
          opacity={s.tangent * s.dim}
          scale={pulse}
          halo
        />

        <Circle
          radius={s.r2}
          opacity={s.circle2 * s.dim}
          color={C.violet}
          discOpacity={0.12}
        />
        <PulseRings
          radius={s.r2}
          wave={s.wave}
          active={s.waveActive * s.dim}
          color={C.violet}
        />
        <RadiusLine
          fromX={MATH.center.x}
          toX={MATH.center.x - s.r2}
          y={MATH.center.y}
          opacity={s.radiusLine2 * s.dim}
          color={C.violet}
        />

        <PointMarker
          x={MATH.center.x}
          y={MATH.center.y}
          color={C.blue}
          opacity={s.point * s.dim}
        />
      </group>
    </>
  );
};
