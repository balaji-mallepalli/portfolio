'use client';

import dynamic from 'next/dynamic';
import { useUIStore } from '@/lib/store/useUIStore';
import { Header } from '@/components/layout/Header';
import { HUD } from '@/components/canvas/HUD';
import { Preloader } from '@/components/ui/Preloader';
import { Hero } from '@/components/dom/Hero';
import { About } from '@/components/dom/About';
import { Projects } from '@/components/dom/Projects';
import { Skills } from '@/components/dom/Skills';
import { Contact } from '@/components/dom/Contact';
import { EMAIL, GITHUB_URL, LEETCODE_URL, LINKEDIN_URL } from '@/content/contact';

// three.js is loaded only when the scene is shown, so phones and reduced-motion visitors skip it.
const Experience = dynamic(() => import('@/components/canvas/Experience').then((m) => m.Experience), {
  ssr: false,
});

export default function PortfolioPage() {
  // Selectors, so this page doesn't re-render on every scroll animation frame.
  const isMobile = useUIStore((s) => s.isMobile);
  const reducedMotion = useUIStore((s) => s.reducedMotion);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-page">
      <Preloader />

      {/* Fixed background photo: 2000x1120 (source in ../images/track-bg-hd-source.webp; two
          corner marks patched out in track-bg-hd-clean.png). The 3D camera in CameraRig is matched
          to its horizon, so re-tune HORIZON_FRAC there if this image changes. */}
      <div
        // Portrait phones only see the middle of the photo, so they get a centre crop at the same
        // sharpness (track-bg-portrait.jpg is x 570-1430 of the 2000px photo).
        className="fixed inset-0 z-0 bg-[url(/track-bg.jpg)] bg-cover bg-center bg-no-repeat max-md:portrait:bg-[url(/track-bg-portrait.jpg)]"
      >
        {/* Darkens the sky behind the hero text; the track and car stay clear */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(11,12,14,0.85) 0%, rgba(11,12,14,0.6) 38%, rgba(11,12,14,0.12) 64%, rgba(11,12,14,0.55) 100%)',
          }}
        />
      </div>
      
      {!isMobile && !reducedMotion && <Experience />}

      <Header />
      
      <HUD />

      <div className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </div>

      <footer className="relative z-20 border-t border-line bg-pit">
        <div className="mx-auto flex max-w-content flex-col gap-4 px-6 py-8 text-caption text-fg-3 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <span>© {new Date().getFullYear()} Balaji Mallepalli</span>
          <div className="flex gap-6">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition-colors duration-fast hover:text-fg">
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="transition-colors duration-fast hover:text-fg">
              LinkedIn
            </a>
            <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" className="transition-colors duration-fast hover:text-fg">
              LeetCode
            </a>
            <a href={`mailto:${EMAIL}`} className="transition-colors duration-fast hover:text-fg">
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}