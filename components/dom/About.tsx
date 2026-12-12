'use client';

import { motion } from 'framer-motion';
import { experience, education } from '@/content/stats';
import { Section, reveal } from '@/components/ui/Section';

/** About: experience and education set like a timing tower, dates and scores right-aligned. */
export function About() {
  return (
    <Section
      id={2}
      title="About"
      intro="I apply machine learning, deep learning and NLP to real problems: data analysis, model tuning and visualisation, then the full-stack app around the model. Grounded in data structures, OOP, operating systems and networks."
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <motion.div variants={reveal} className="lg:col-span-7">
          <h3 className="mb-4 text-caption font-semibold text-fg-3">Experience</h3>
          <ol className="border-t border-line">
            {experience.map((exp) => (
              <li key={exp.id} className="border-b border-line py-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h4 className="font-display text-title-sm font-semibold text-fg">{exp.role}</h4>
                    <p className="text-body text-fg-2">{exp.company}</p>
                  </div>
                  <span className="shrink-0 font-mono text-meta text-fg-3">{exp.period}</span>
                </div>
                <p className="mt-3 max-w-prose text-body text-fg-2">{exp.description}</p>
                <ul className="mt-3 space-y-1">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-caption text-fg-2">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-fg-3" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div variants={reveal} className="lg:col-span-5">
          <h3 className="mb-4 text-caption font-semibold text-fg-3">Education</h3>
          <ol className="border-t border-line">
            {education.map((edu) => (
              <li key={edu.id} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-line py-6">
                <h4 className="text-body font-semibold text-fg">{edu.degree}</h4>
                <span className="row-span-2 self-start text-right font-mono text-lead text-fg">{edu.grade}</span>
                <p className="text-caption text-fg-2">
                  {edu.institution}
                  <span className="ml-3 font-mono text-meta text-fg-3">{edu.period}</span>
                </p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </Section>
  );
}
