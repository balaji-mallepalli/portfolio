'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getTrackCurve, getPositionAtProgress, getTangentAtProgress } from '@/lib/track/trackPath';

const UP = new THREE.Vector3(0, 1, 0);

// The car is drawn over /track-bg.jpg, which never moves, so the camera holds one shot for the
// whole page: it copies the photo's low, level eye line and the 3D horizon is moved onto the
// photo's horizon. Neither scrolling nor the mouse moves the camera.
/** Size of /public/track-bg.jpg in pixels. */
const PHOTO_W = 2000;
const PHOTO_H = 1120;
/** Where the photo's horizon sits, as a fraction of its height from the top. */
const HORIZON_FRAC = 0.44;
/** Camera eye height in metres (the car is about 1 m tall). */
const HERO_HEIGHT = 1.15;
/** Distance from camera to car. */
const HERO_DISTANCE = 9;
/** Angle of the camera away from the car's nose, in radians: the car comes out of the bend towards you. */
const HERO_YAW = -1.0;
const HERO_FOV = 36;
/** How far right of centre the car sits, as a fraction of the viewport width (clear of the headline). */
const HERO_SHIFT_X = 0.17;

export function CameraRig() {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const size = useThree((state) => state.size);

  const placedRef = useRef(false);

  const v = useMemo(() => {
    const curve = getTrackCurve();
    return {
      // The car is parked at the start of the track.
      carPos: getPositionAtProgress(curve, 0).clone(),
      carForward: getTangentAtProgress(curve, 0).clone(),
      dir: new THREE.Vector3(),
      pos: new THREE.Vector3(),
      look: new THREE.Vector3(),
    };
  }, []);

  useFrame(() => {
    v.dir.copy(v.carForward).applyAxisAngle(UP, HERO_YAW);

    // On squarer screens (towards 4:3) the photo's horizon lands behind the subtitle, so raise
    // the camera and step back a little: the car then sits lower and smaller, clear of the text.
    const { width: w, height: h } = size;
    const squareness = THREE.MathUtils.clamp((1.7 - w / h) / 0.37, 0, 1);
    v.pos
      .copy(v.carPos)
      .addScaledVector(v.dir, HERO_DISTANCE + 1.5 * squareness)
      .setY(HERO_HEIGHT + 0.9 * squareness);
    // Look at the car at eye height, so the camera stays level and the horizon is a flat line.
    v.look.set(v.carPos.x, v.pos.y, v.carPos.z);

    if (!placedRef.current) {
      placedRef.current = true;
      camera.fov = HERO_FOV;
    }
    camera.position.copy(v.pos);
    camera.lookAt(v.look);

    // Shift the frame so the level 3D horizon lands on the photo's horizon (the photo is drawn
    // with background-size: cover, centred), and put the car right of centre, clear of the headline.
    const coverScale = Math.max(w / PHOTO_W, h / PHOTO_H);
    const photoHorizonY = h / 2 + (HORIZON_FRAC - 0.5) * PHOTO_H * coverScale;
    camera.setViewOffset(w, h, -HERO_SHIFT_X * w, -(photoHorizonY - h / 2), w, h);
    camera.updateProjectionMatrix();
  });

  return null;
}
