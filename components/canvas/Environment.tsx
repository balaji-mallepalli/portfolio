'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three-stdlib';
import * as THREE from 'three';

/**
 * Reflections for the car's paint, built in code from three's studio-room environment, so the
 * scene needs no lighting file from another site. The background stays transparent so the
 * track photo shows through.
 */
export function Environment() {
  const scene = useThree((state) => state.scene);
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = RoomEnvironment();
    const envMap = pmrem.fromScene(room, 0.04).texture;
    scene.environment = envMap;
    scene.background = null;
    scene.fog = null;
    gl.setClearColor(0x000000, 0);
    invalidate();

    return () => {
      scene.environment = null;
      envMap.dispose();
      pmrem.dispose();
      room.traverse((obj: THREE.Object3D) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });
    };
  }, [scene, gl, invalidate]);

  return null;
}
