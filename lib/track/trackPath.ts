import * as THREE from 'three';
import { WAYPOINTS } from '@/lib/constants';

let sharedCurve: THREE.CatmullRomCurve3 | null = null;

/** One track curve shared by the car, the camera and the key light. */
export function getTrackCurve(): THREE.CatmullRomCurve3 {
  if (!sharedCurve) {
    const points = WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    sharedCurve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
  }
  return sharedCurve;
}

/** Heading (rotation around Y) that points the car along the track at this tangent. */
export function getHeadingFromTangent(tangent: THREE.Vector3): number {
  // The McLaren model's nose points along +Z.
  return Math.atan2(tangent.x, tangent.z);
}

export function getPositionAtProgress(curve: THREE.CatmullRomCurve3, progress: number): THREE.Vector3 {
  return curve.getPointAt(clamp(progress, 0, 1));
}

export function getTangentAtProgress(curve: THREE.CatmullRomCurve3, progress: number): THREE.Vector3 {
  return curve.getTangentAt(clamp(progress, 0, 1)).normalize();
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
