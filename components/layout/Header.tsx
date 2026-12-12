'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useTrackStore } from '@/lib/store/useTrackStore';
import { SECTORS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useScrollSync } from '@/components/providers/ScrollSyncProvider';
import { GITHUB_URL, LEETCODE_URL, LINKEDIN_URL } from '@/content/contact';
import { LeetCodeIcon } from '@/components/ui/LeetCodeIcon';

export function Header() {
  const currentSector = useTrackStore((s) => s.currentSector);
  const { scrollToSector } = useScrollSync();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-line bg-pit/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6 md:px-8">
        <button
          onClick={() => scrollToSector(1)}
          className="flex items-center gap-2 rounded-tag font-display text-body font-bold text-fg"
        >
          <span className="h-4 w-1 bg-livery" aria-hidden="true" />
          Balaji Mallepalli
        </button>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Sections">
          {SECTORS.map((sector) => {
            const active = currentSector === sector.id;
            return (
              <button
                key={sector.id}
                onClick={() => scrollToSector(sector.id)}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'relative flex h-9 items-center gap-2 rounded-control px-3 text-body transition-colors duration-fast ease-out',
                  active ? 'bg-raised text-fg' : 'text-fg-2 hover:text-fg'
                )}
              >
                <span className={cn('font-mono text-meta', active ? 'text-fg-2' : 'text-fg-3')}>S{sector.id}</span>
                {sector.name}
                {active && (
                  <motion.span
                    layoutId="nav-stripe"
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-livery"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1 xl:flex">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-control text-fg-2 transition-colors duration-fast hover:bg-raised hover:text-fg">
            <Github size={18} strokeWidth={1.5} />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-control text-fg-2 transition-colors duration-fast hover:bg-raised hover:text-fg">
            <Linkedin size={18} strokeWidth={1.5} />
          </a>
          <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="flex h-9 w-9 items-center justify-center rounded-control text-fg-2 transition-colors duration-fast hover:bg-raised hover:text-fg">
            <LeetCodeIcon size={18} strokeWidth={1.5} />
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-control border border-line text-fg xl:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line bg-pit xl:hidden"
            aria-label="Sections"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {SECTORS.map((sector) => {
                const active = currentSector === sector.id;
                return (
                  <button
                    key={sector.id}
                    onClick={() => {
                      scrollToSector(sector.id);
                      setIsOpen(false);
                    }}
                    className={cn(
                      'flex h-11 items-center gap-3 rounded-control px-3 text-left text-body transition-colors duration-fast',
                      active ? 'bg-raised text-fg' : 'text-fg-2 hover:text-fg'
                    )}
                  >
                    <span className={cn('w-6 font-mono text-meta', active ? 'text-fg-2' : 'text-fg-3')}>S{sector.id}</span>
                    {sector.name}
                    {active && <span className="ml-auto h-4 w-0.5 bg-livery" aria-hidden="true" />}
                  </button>
                );
              })}
              <div className="mt-2 flex gap-4 border-t border-line px-3 pt-4 text-body">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-fg-2 hover:text-fg">
                  <Github size={16} strokeWidth={1.5} /> GitHub
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-fg-2 hover:text-fg">
                  <Linkedin size={16} strokeWidth={1.5} /> LinkedIn
                </a>
                <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-fg-2 hover:text-fg">
                  <LeetCodeIcon size={16} strokeWidth={1.5} /> LeetCode
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
