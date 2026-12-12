'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { getTrackCurve, getPositionAtProgress, getTangentAtProgress } from '@/lib/track/trackPath';

// Key light position relative to the parked car: behind it as the camera sees it, like the bright
// sky at the far end of the track in the hero photo, so the shadow falls towards the viewer.
const KEY_FORWARD = -9;
const KEY_SIDE = 10;
const KEY_UP = 12;

/** Key light aimed at the parked car. Its shadow box is kept small so the shadow under the car stays crisp. */
function KeyLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null);

  useEffect(() => {
    const light = lightRef.current;
    if (!light) return;
    const curve = getTrackCurve();
    const carPos = getPositionAtProgress(curve, 0);
    const forward = getTangentAtProgress(curve, 0);
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(forward, up).normalize();
    light.position
      .copy(carPos)
      .addScaledVector(forward, KEY_FORWARD)
      .addScaledVector(side, KEY_SIDE)
      .addScaledVector(up, KEY_UP);
    // The target has to be in the scene graph for its matrix to update. It is parented to the
    // light, so its position is the car's position in the light's frame.
    light.add(light.target);
    light.target.position.copy(carPos).sub(light.position);
    return () => {
      light.remove(light.target);
    };
  }, []);

  return (
    <directionalLight
      ref={lightRef}
      color={0xffffff}
      intensity={2.0}
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
      shadow-camera-near={1}
      shadow-camera-far={60}
      shadow-camera-left={-5}
      shadow-camera-right={5}
      shadow-camera-top={5}
      shadow-camera-bottom={-5}
      shadow-bias={-0.0005}
      shadow-normalBias={0.02}
    />
  );
}

export function Lighting() {
  return (
    <group>
      <ambientLight color={0x444444} intensity={0.8} />
      <KeyLight />
      <directionalLight position={[-50, 50, -50]} color={0xaabbcc} intensity={0.6} />
      {/* Studio rim/key light for the car */}
      <spotLight position={[15, 25, 10]} color={0xffffff} intensity={3.5} angle={0.6} penumbra={0.8} />
    </group>
  );
}
