import { create } from 'zustand';

export interface TrackState {
  /** The section (1–7) currently on screen, for the nav and HUD. */
  currentSector: number;
  /** True once the loading screen has finished. */
  isLoaded: boolean;
  /** True once the 3D car model has finished loading and is in the scene. */
  carReady: boolean;
  setSector: (sector: number) => void;
  setLoaded: (loaded: boolean) => void;
  setCarReady: (ready: boolean) => void;
}

export const useTrackStore = create<TrackState>()((set) => ({
  currentSector: 1,
  isLoaded: false,
  carReady: false,
  setSector: (sector) => set({ currentSector: Math.max(1, Math.min(7, sector)) }),
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  setCarReady: (ready) => set({ carReady: ready }),
}));
