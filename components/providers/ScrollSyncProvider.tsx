'use client';

import { createContext, useContext, useEffect } from 'react';
import { useTrackStore } from '@/lib/store/useTrackStore';
import { SECTORS } from '@/lib/constants';

interface ScrollSyncContextValue {
  scrollToSector: (sector: number) => void;
}

const ScrollSyncContext = createContext<ScrollSyncContextValue | null>(null);

export function useScrollSync() {
  const context = useContext(ScrollSyncContext);
  if (!context) {
    throw new Error('useScrollSync must be used within ScrollSyncProvider');
  }
  return context;
}

/** Tracks which section is on screen (for the nav and HUD) and scrolls to a section on request. */
export function ScrollSyncProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Active sector = the last section whose top has passed 40% of the viewport.
    const updateSector = () => {
      const line = window.innerHeight * 0.4;
      let active = 1;
      for (const { id } of SECTORS) {
        const el = document.getElementById(`sector-${id}`);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      if (useTrackStore.getState().currentSector !== active) {
        useTrackStore.getState().setSector(active);
      }
    };
    window.addEventListener('scroll', updateSector, { passive: true });
    window.addEventListener('resize', updateSector);
    updateSector();

    return () => {
      window.removeEventListener('scroll', updateSector);
      window.removeEventListener('resize', updateSector);
    };
  }, []);

  const scrollToSector = (sector: number) => {
    document.getElementById(`sector-${sector}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return <ScrollSyncContext.Provider value={{ scrollToSector }}>{children}</ScrollSyncContext.Provider>;
}
