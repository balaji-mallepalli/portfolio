'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useUIStore } from '@/lib/store/useUIStore';

interface UIContextValue {
  isMobile: boolean;
  reducedMotion: boolean;
  audioEnabled: boolean;
  toggleAudio: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within UIProvider');
  }
  return context;
}

export function UIProvider({ children }: { children: React.ReactNode }) {
  const { isMobile, reducedMotion, audioEnabled, toggleAudio, setIsMobile, setReducedMotion } = useUIStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };
    const checkReducedMotion = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setReducedMotion(reduced);
    };

    checkMobile();
    checkReducedMotion();

    window.addEventListener('resize', checkMobile);
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', checkReducedMotion);

    return () => {
      window.removeEventListener('resize', checkMobile);
      mediaQuery.removeEventListener('change', checkReducedMotion);
    };
  }, [setIsMobile, setReducedMotion]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <UIContext.Provider value={{ isMobile, reducedMotion, audioEnabled, toggleAudio }}>
      {children}
    </UIContext.Provider>
  );
}