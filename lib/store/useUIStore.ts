import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UIState {
  theme: 'dark' | 'light';
  isMobile: boolean;
  reducedMotion: boolean;
  showHUD: boolean;
  audioEnabled: boolean;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  setIsMobile: (mobile: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setShowHUD: (show: boolean) => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      isMobile: false,
      reducedMotion: false,
      showHUD: true,
      audioEnabled: true,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setIsMobile: (mobile) => set({ isMobile: mobile }),
      setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
      setShowHUD: (show) => set({ showHUD: show }),
      setAudioEnabled: (enabled) => set({ audioEnabled: enabled }),
      toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
    }),
    {
      name: 'portfolio-ui',
      partialize: (state) => ({
        theme: state.theme,
        audioEnabled: state.audioEnabled,
      }),
    }
  )
);