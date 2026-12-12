'use client';

import { motion } from 'framer-motion';
import { reveal, SectorTag } from '@/components/ui/Section';
import { buttonPrimary, buttonSecondary } from '@/lib/ui';

/**
 * Hero. The scene (track photo + 3D car) is the visual; the text sits in the calm sky at the
 * top left so the car keeps the centre of the frame.
 */
export function Hero() {
  return (
    <section
      id="sector-1"
      aria-labelledby="hero-title"
      className="relative z-10 flex min-h-[100svh] items-start px-6 pb-24 pt-32 md:px-8 md:pt-40"
    >
      {/* initial={false}: the text is in the server HTML at full opacity. The start lights cover
          the hero for 3 s or more, so an entrance fade would never be seen; it only delayed the
          page's main text (Largest Contentful Paint) until the scripts had started. */}
      <motion.div
        className="mx-auto w-full max-w-content"
        initial={false}
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
      >
        <motion.div variants={reveal} className="mb-6 flex items-center gap-3">
          <SectorTag id={1} />
          <span className="text-caption text-fg-2">B.Tech CSE (AI &amp; ML), SRM University AP</span>
        </motion.div>

        <motion.h1
          id="hero-title"
          variants={reveal}
          className="font-display text-[2.75rem] font-extrabold italic leading-[1.02] tracking-[-0.02em] text-fg md:text-hero"
        >
          Balaji Mallepalli
        </motion.h1>

        <motion.p variants={reveal} className="mt-5 max-w-[34rem] text-lead text-fg-2">
          AI/ML engineer and full-stack developer. I build machine learning models and the web apps
          that put them to work, with Python and the MERN stack.
        </motion.p>

        <motion.div variants={reveal} className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#sector-3" className={buttonPrimary}>
            View projects
          </a>
          <a href="#sector-5" className={buttonSecondary}>
            Contact
          </a>
        </motion.div>

        {/* Phones and reduced-motion visitors get no 3D scene, so they see a still of the parked
            car. Chosen in CSS (same 768px breakpoint and motion query the canvas uses) so it paints
            with the first HTML instead of after hydration; as a background it is not downloaded
            where it stays hidden. Phones: under the buttons. Wider screens: parked on the right. */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-6 hidden aspect-[1000/329] w-[90vw] max-w-[30rem] bg-contain bg-right bg-no-repeat max-md:ml-auto max-md:block motion-reduce:block md:absolute md:bottom-[16svh] md:right-[6%] md:mt-0 md:w-[44vw] md:max-w-[44rem]"
          style={{ backgroundImage: 'url(/images/car-still.webp)' }}
        />
      </motion.div>

    </section>
  );
}
