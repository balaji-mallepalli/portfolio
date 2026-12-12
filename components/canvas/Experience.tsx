'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Track } from './Track';
import { Car } from './Car';
import { CameraRig } from './CameraRig';
import { Lighting } from './Lighting';
import { Environment } from './Environment';

import { useUIStore } from '@/lib/store/useUIStore';

function CanvasContent() {
  return (
    <>
      <Environment />
      <Lighting />
      <Track />
      <Car />
      <CameraRig />

    </>
  );
}

export function Experience() {
  const isMobile = useUIStore((s) => s.isMobile);
  const reducedMotion = useUIStore((s) => s.reducedMotion);

  if (isMobile || reducedMotion) {
    return null;
  }

  return (
    <div className="canvas-container" aria-hidden="true">
      {/* The scene is still unless the car is dragged, so draw only when something changes. */}
      <Canvas
        frameloop="demand"
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        camera={{ position: [0, 4, 12], fov: 60, near: 0.1, far: 1000 }}
        shadows={{ type: 2, autoUpdate: true }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'block' }}
      >
        <Suspense fallback={null}>
          <CanvasContent />
        </Suspense>
      </Canvas>
    </div>
  );
}