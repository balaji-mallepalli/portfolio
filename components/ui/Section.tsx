'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

/** The one entrance on the site: a short fade and rise, children staggered 50ms. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

/**
 * Signature detail: the sector tag. Sector number on a raised tab with a livery-red stripe,
 * used only in the nav, section headers and HUD.
 */
export function SectorTag({ id, className }: { id: number; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center rounded-tag border-l-2 border-livery bg-raised pl-2 pr-2 font-mono text-meta text-fg',
        className
      )}
    >
      S{id}
    </span>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
  className,
}: {
  id: number;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={`sector-${id}`} aria-labelledby={`sector-${id}-title`} className={cn('section', className)}>
      <motion.div
        className="mx-auto max-w-content px-6 py-24 md:px-8 md:py-32"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-15% 0px' }}
      >
        <motion.header variants={reveal} className="mb-12 max-w-2xl md:mb-16">
          <SectorTag id={id} className="mb-4" />
          <h2 id={`sector-${id}-title`} className="font-display text-title font-bold text-fg md:text-title-lg">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lead text-fg-2">{intro}</p>}
        </motion.header>
        {children}
      </motion.div>
    </section>
  );
}
