'use client';

import { motion } from 'framer-motion';
import { skillGroups } from '@/content/skills';
import { Section, reveal } from '@/components/ui/Section';

/** Skills as a timing sheet: one row per area, the skills listed across it. No self-rated scores. */
export function Skills() {
  return (
    <Section id={4} title="Skills" intro="Languages, libraries and tools I use, grouped by area.">
      <motion.dl variants={reveal} className="border-t border-line">
        {skillGroups.map((group) => (
          <div key={group.id} className="grid gap-2 border-b border-line py-5 md:grid-cols-[16rem_1fr] md:gap-8">
            <dt className="text-body font-semibold text-fg md:pt-1">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-tag border border-line px-2.5 py-1 text-caption text-fg-2">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </motion.dl>
    </Section>
  );
}
