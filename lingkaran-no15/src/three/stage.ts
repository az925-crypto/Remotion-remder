/**
 * Matematika panggung 3D + proyeksi ke layar.
 *
 * Kamera virtual di sini adalah SALINAN dari kamera yang dipakai di dalam
 * <ThreeCanvas>, sehingga label HTML bisa ditempel persis ke objek 3D.
 * Semua gerak dihitung dari frame (tidak ada state / CSS transition).
 */
import * as THREE from "three";
import {Easing, interpolate} from "remotion";

export const CANVAS_W = 1080;
export const CANVAS_H = 1920;

/** Kamera (identik dengan yang dipasang di Stage.tsx). */
export const CAMERA = {
  fov: 40,
  near: 0.1,
  far: 400,
  position: [0, 0, 56] as [number, number, number],
  target: [0, 0, 0] as [number, number, number],
};

/** Penempatan & kemiringan bidang koordinat. */
export const CONTENT = {
  offsetX: -1.5,
  offsetY: -2.0,
  tilt: -0.5,
  orbitAmplitude: 0.2,
  orbitPeriod: 420,
};

/** Luas bidang koordinat yang digambar (unit koordinat). */
export const PLANE = {
  minX: -6.5,
  maxX: 12.5,
  minY: -13,
  maxY: 6,
  axisXEnd: 11.5,
  axisYEnd: 5.5,
};

/** Sudut orbit (turntable) pada frame tertentu. */
export const getOrbit = (frame: number): number =>
  CONTENT.orbitAmplitude *
  Math.sin((frame / CONTENT.orbitPeriod) * Math.PI * 2);

/** Kamera cermin untuk proyeksi. */
const mirrorCamera = new THREE.PerspectiveCamera(
  CAMERA.fov,
  CANVAS_W / CANVAS_H,
  CAMERA.near,
  CAMERA.far,
);
mirrorCamera.position.set(...CAMERA.position);
mirrorCamera.lookAt(...CAMERA.target);
mirrorCamera.updateMatrixWorld();
mirrorCamera.updateProjectionMatrix();

const transformHelper = new THREE.Object3D();

/** Matriks yang sama persis dengan <group> di Stage.tsx. */
export const getWorldMatrix = (frame: number): THREE.Matrix4 => {
  transformHelper.position.set(CONTENT.offsetX, CONTENT.offsetY, 0);
  transformHelper.rotation.set(CONTENT.tilt, getOrbit(frame), 0);
  transformHelper.updateMatrixWorld();
  return transformHelper.matrixWorld;
};

/** Proyeksi titik dunia (unit koordinat) ke piksel layar 1080x1920. */
export const projectPoint = (
  frame: number,
  x: number,
  y: number,
  z = 0,
): {x: number; y: number} => {
  const v = new THREE.Vector3(x, y, z).applyMatrix4(getWorldMatrix(frame));
  v.project(mirrorCamera);
  return {
    x: (v.x * 0.5 + 0.5) * CANVAS_W,
    y: (-v.y * 0.5 + 0.5) * CANVAS_H,
  };
};

/** Naik-turun 0..1 dengan easing. */
const ramp = (
  frame: number,
  from: number,
  to: number,
  easing = Easing.out(Easing.cubic),
): number =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export type StageState = {
  /** Opasitas grid bidang koordinat. */
  grid: number;
  /** Opasitas sumbu X dan Y. */
  axes: number;
  /** Opasitas titik P. */
  point: number;
  /** Garis bantu P -> sumbu X. */
  helper: number;
  /** Jari-jari lingkaran semula (0..4). */
  r1: number;
  /** Opasitas lingkaran semula. */
  circle1: number;
  /** Garis radius lingkaran lama (P -> titik singgung). */
  radiusLine: number;
  /** Titik singgung (0,-3). */
  tangent: number;
  /** Jari-jari lingkaran baru (4..8). */
  r2: number;
  /** Opasitas lingkaran baru. */
  circle2: number;
  /** Garis radius lingkaran baru. */
  radiusLine2: number;
  /** Fase gelombang denyut (frame). */
  wave: number;
  /** Aktivitas gelombang (0..1). */
  waveActive: number;
  /** Penghalang overall 3D saat scene soal/jawaban. */
  dim: number;
};

/** Status panggung 3D untuk satu frame global. */
export const getStageState = (frame: number): StageState => {
  const grid = ramp(frame, 18, 110);
  const axes = ramp(frame, 26, 118);

  const point = ramp(frame, 168, 205);
  const helper = ramp(frame, 192, 228) * (1 - ramp(frame, 575, 606));

  const r1 = 4 * ramp(frame, 378, 500);
  const circle1 = ramp(frame, 372, 396) * (1 - 0.78 * ramp(frame, 598, 640));
  const radiusLine = ramp(frame, 468, 505) * (1 - ramp(frame, 596, 626));
  const tangent = ramp(frame, 478, 516) * (1 - 0.7 * ramp(frame, 640, 682));

  const r2 = 4 + 4 * ramp(frame, 600, 745);
  const circle2 = ramp(frame, 592, 618);
  const radiusLine2 = ramp(frame, 700, 736);

  const waveActive = ramp(frame, 596, 626) * (1 - ramp(frame, 762, 788));
  const wave = frame - 600;

  const dim = 1 - 0.6 * ramp(frame, 782, 842) - 0.1 * ramp(frame, 1020, 1064);

  return {
    grid,
    axes,
    point,
    helper,
    r1,
    circle1,
    radiusLine,
    tangent,
    r2,
    circle2,
    radiusLine2,
    wave,
    waveActive,
    dim,
  };
};
