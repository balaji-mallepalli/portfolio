'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { GLTFLoader, MeshoptDecoder } from 'three-stdlib';
import * as THREE from 'three';
import { setupMaterials } from '@/lib/car/animations';
import {
  getTrackCurve,
  getPositionAtProgress,
  getTangentAtProgress,
  getHeadingFromTangent,
} from '@/lib/track/trackPath';
import { useTrackStore } from '@/lib/store/useTrackStore';

export const CAR_MODEL_URL = '/models/mclaren_mp45_web.glb';

export function configureCarLoader(loader: GLTFLoader) {
  loader.setMeshoptDecoder(MeshoptDecoder());
}

/**
 * A soft dark patch on the ground under the car. Over the hero photo there is no 3D road to
 * catch light, so this is what makes the tyres read as touching the asphalt.
 */
function createContactShadow(box: THREE.Box3) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(0,0,0,1)');
  gradient.addColorStop(0.55, 'rgba(0,0,0,0.75)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const size = box.getSize(new THREE.Vector3());
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size.x * 1.25, size.z * 1.15),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  // Just above the ground, centred under the car (the group is lifted by -box.min.y).
  const center = box.getCenter(new THREE.Vector3());
  mesh.position.set(center.x, box.min.y + 0.01, center.z);
  mesh.renderOrder = -1;
  mesh.name = 'contact-shadow';
  return mesh;
}

// Drag to spin: the car stands still until you press on it and drag sideways, then it turns
// on the spot. When you let go it swings back to its parked angle, like a spring.
/** Radians of turn per pixel dragged. */
const DRAG_SPEED = 0.01;
/** Spring pulling the car back to its parked angle (higher returns faster). */
const RETURN_STIFFNESS = 14;
/** Damping on that spring; about 2 × √stiffness settles without overshooting much. */
const RETURN_DAMPING = 6.5;
/** Presses on these never start a drag, so links, buttons, forms and section text keep working. */
const NO_DRAG = 'a, button, input, textarea, select, label, [role="button"], .section';

/** The car, parked at the start of the track. It stays put while the page scrolls. */
export function Car() {
  const gltf = useLoader(GLTFLoader, CAR_MODEL_URL, (loader) => configureCarLoader(loader as GLTFLoader));
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  // The canvas only redraws on request (frameloop="demand"), so ask for frames while the car moves.
  const invalidate = useThree((state) => state.invalidate);
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  // Shaders are built before the car is first drawn (see below); until then it isn't mounted.
  const [compiled, setCompiled] = useState(false);

  // Build and place the car once per loaded model, not on every render.
  const { carGroup, parkedHeading } = useMemo(() => {
    setupMaterials(gltf.scene);
    gltf.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) obj.castShadow = true;
    });
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const group = new THREE.Group();
    group.add(gltf.scene);
    group.add(createContactShadow(box));

    const curve = getTrackCurve();
    const heading = getHeadingFromTangent(getTangentAtProgress(curve, 0));
    group.position.copy(getPositionAtProgress(curve, 0));
    // Lift the model so the bottom of the tyres sits exactly on the ground (y = 0).
    group.position.y = -box.min.y;
    group.rotation.y = heading;
    return { carGroup: group, parkedHeading: heading };
  }, [gltf]);

  const spin = useRef({ dragging: false, lastX: 0, lastTime: 0, turn: 0, velocity: 0 });
  // Read inside the event handlers, which are set up once.
  const view = useRef({ camera, size });
  view.current = { camera, size };

  // Drawing the car for the first time used to compile and link all its shaders in one go, which
  // froze the page for over half a second. compileAsync builds them in the background (with the
  // scene's lights, so they match), while the start lights are still showing; the car is then
  // mounted and the start lights are told it is ready.
  useEffect(() => {
    let live = true;
    // The car isn't in the scene yet, so compile it and the rest of the scene (ground, shadow).
    Promise.all([gl.compileAsync(carGroup, camera, scene), gl.compileAsync(scene, camera)])
      .catch(() => {}) // if it fails, the first draw compiles them as before
      .then(() => {
        if (!live) return;
        setCompiled(true);
        useTrackStore.getState().setCarReady(true);
        invalidate();
      });
    return () => {
      live = false;
    };
  }, [gl, carGroup, camera, scene, invalidate]);

  useEffect(() => {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const state = spin.current;
    let hovering = false;

    // The canvas sits behind the page and ignores the mouse, so check for the car ourselves.
    const isOverCar = (clientX: number, clientY: number, target: EventTarget | null) => {
      if (target instanceof Element && target.closest(NO_DRAG)) return false;
      const { camera, size } = view.current;
      pointer.set((clientX / size.width) * 2 - 1, -(clientY / size.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObject(gltf.scene, true).length > 0;
    };
    const setCursor = (value: string) => {
      document.body.style.cursor = value;
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || !isOverCar(e.clientX, e.clientY, e.target)) return;
      e.preventDefault(); // no text selection while dragging
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastTime = e.timeStamp;
      state.velocity = 0;
      setCursor('grabbing');
    };
    const onMove = (e: PointerEvent) => {
      if (state.dragging) {
        const turn = (e.clientX - state.lastX) * DRAG_SPEED;
        const dt = Math.max((e.timeStamp - state.lastTime) / 1000, 1 / 120);
        state.turn += turn;
        state.velocity = turn / dt;
        state.lastX = e.clientX;
        state.lastTime = e.timeStamp;
        invalidate();
        return;
      }
      if (e.pointerType !== 'mouse') return;
      const over = isOverCar(e.clientX, e.clientY, e.target);
      if (over !== hovering) {
        hovering = over;
        setCursor(over ? 'grab' : '');
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!state.dragging) return;
      state.dragging = false;
      // A pause before letting go means no flick.
      if (e.timeStamp - state.lastTime > 80) state.velocity = 0;
      state.velocity = THREE.MathUtils.clamp(state.velocity, -6, 6);
      // Return the shortest way round, not by unwinding every full turn.
      state.turn = Math.atan2(Math.sin(state.turn), Math.cos(state.turn));
      setCursor(hovering ? 'grab' : '');
      invalidate();
    };
    // On touch screens, stop the page from scrolling when the press starts on the car.
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (e.touches.length === 1 && isOverCar(t.clientX, t.clientY, e.target)) e.preventDefault();
    };

    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('touchstart', onTouchStart);
      setCursor('');
    };
  }, [gltf, invalidate]);

  useFrame((_, delta) => {
    const state = spin.current;
    if (!state.dragging && (state.turn !== 0 || state.velocity !== 0)) {
      // Spring back to the parked angle. Small steps keep it stable even at a low frame rate.
      const steps = Math.ceil(Math.min(delta, 0.1) / (1 / 120));
      const dt = Math.min(delta, 0.1) / steps;
      for (let i = 0; i < steps; i++) {
        state.velocity += (-RETURN_STIFFNESS * state.turn - RETURN_DAMPING * state.velocity) * dt;
        state.turn += state.velocity * dt;
      }
      if (Math.abs(state.turn) < 0.0005 && Math.abs(state.velocity) < 0.005) {
        state.turn = 0;
        state.velocity = 0;
      } else {
        invalidate(); // keep drawing until it has settled
      }
    }
    carGroup.rotation.y = parkedHeading + state.turn;
  });

  return compiled ? <primitive object={carGroup} dispose={null} /> : null;
}
