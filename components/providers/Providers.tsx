'use client';

import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import { ScrollSyncProvider } from './ScrollSyncProvider';
import { UIProvider } from './UIProvider';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export function Providers({ children }: { children: React.ReactNode }) {
  // Dark-only design. MotionConfig makes every framer animation respect reduced-motion settings.
  return (
    <ThemeProvider attribute="class" forcedTheme="dark">
      <MotionConfig reducedMotion="user">
        <UIProvider>
          <ScrollSyncProvider>
            {children}
            <Analytics />
            <SpeedInsights />
          </ScrollSyncProvider>
        </UIProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}