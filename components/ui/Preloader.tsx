'use client';

import { useEffect, useState } from 'react';
import { useTrackStore } from '@/lib/store/useTrackStore';
import { useUIStore } from '@/lib/store/useUIStore';
import { motion, AnimatePresence } from 'framer-motion';

// Longest we hold the start lights waiting for the 3D car before letting the visitor in anyway.
const MAX_WAIT_MS = 8000;

// The loading screen keeps its original telemetry look, so its colours live here rather than in
// the site's design tokens.
const C = {
  bg: '#080808',
  panel: '#121212',
  border: '#1a1a1a',
  lamp: '#242424',
  lime: '#00ff66',
  red: '#e10600',
  redGlow: '#ff1e00',
  heading: '#f0f0f0',
  body: '#6b6b6b',
  meta: '#3a3a3a',
};
const GRID_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 0H0V60' fill='none' stroke='%2300ff66' stroke-width='0.5' opacity='0.1'/%3E%3C/svg%3E\")";
const CARBON_NOISE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")";
const CARD_CLIP = 'polygon(8% 0, 100% 0, 100% 92%, 92% 100%, 0 100%, 0 8%)';

export function Preloader() {
  const isLoaded = useTrackStore((s) => s.isLoaded);
  const setLoaded = useTrackStore((s) => s.setLoaded);
  const carReady = useTrackStore((s) => s.carReady);
  const isMobile = useUIStore((s) => s.isMobile);
  const reducedMotion = useUIStore((s) => s.reducedMotion);
  const [lights, setLights] = useState(0); // 0 to 5 lights
  const [timedOut, setTimedOut] = useState(false);
  const [countdown, setCountdown] = useState(true);

  // No 3D scene on phones or with reduced motion, so there is nothing to wait for.
  const needsCar = !isMobile && !reducedMotion;
  const ready = !needsCar || carReady || timedOut;

  useEffect(() => {
    if (lights >= 5) return;
    const timer = setTimeout(() => setLights((prev) => prev + 1), 600);
    return () => clearTimeout(timer);
  }, [lights]);

  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), MAX_WAIT_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (lights >= 5 && ready && !isLoaded) setLoaded(true);
  }, [lights, ready, isLoaded, setLoaded]);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setCountdown(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  const waitingForCar = lights >= 5 && !isLoaded;

  return (
    <AnimatePresence>
      {countdown && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[60] flex select-none flex-col items-center justify-center px-6 text-center"
          style={{ background: C.bg }}
          role="status"
          aria-live="polite"
        >
          <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: CARBON_NOISE }} />
          <div
            className="pointer-events-none absolute inset-0 opacity-5"
            style={{ backgroundImage: GRID_PATTERN, backgroundSize: '60px 60px' }}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 w-full max-w-md"
          >
            <div className="mb-8 animate-pulse font-mono text-xs uppercase tracking-widest" style={{ color: C.lime }}>
              TELEMETRY CONNECTION ESTABLISHED
            </div>

            <div
              className="mb-12 flex items-center justify-center gap-4 border px-6 py-4"
              style={{ background: C.panel, borderColor: C.border, clipPath: CARD_CLIP }}
            >
              {Array.from({ length: 5 }).map((_, i) => {
                const lit = lights > i;
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300"
                      style={
                        lit
                          ? {
                              background: C.red,
                              borderColor: C.redGlow,
                              boxShadow: `0 0 20px ${C.redGlow}, 0 0 40px ${C.redGlow}`,
                            }
                          : { background: C.bg, borderColor: C.lamp }
                      }
                    >
                      {lit && <span className="h-2.5 w-2.5 rounded-full bg-white/40" />}
                    </div>
                    <div className="h-3 w-1.5 rounded-sm" style={{ background: C.lamp }} />
                  </div>
                );
              })}
            </div>

            <h2 className="mb-2 font-mono text-2xl font-bold uppercase tracking-wider" style={{ color: C.heading }}>
              {lights < 5 ? 'WARMING UP TIRES' : waitingForCar ? 'ROLLING OUT' : 'GREEN LIGHTS'}
            </h2>
            <p className="mx-auto max-w-xs text-sm" style={{ color: C.body }}>
              {lights < 5
                ? 'Preparing F1 chassis and telemetry systems...'
                : waitingForCar
                  ? 'Bringing the car out of the garage...'
                  : 'Systems online. Full throttle ahead!'}
            </p>

            <div className="mt-12 flex justify-between font-mono text-xs" style={{ color: C.meta }}>
              <span>MC LAREN MP4/5</span>
              <span>ENG: HONDA V10</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
