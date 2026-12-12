'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { categories, getProjectsByCategory, type Project } from '@/content/projects';
import { Section, reveal } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

// Hide filters with no projects in them (e.g. NLP until one is added).
const visibleCategories = categories.filter((cat) => cat.count > 0);
const categoryLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const visibleProjects = getProjectsByCategory(activeCategory);
  // A featured project with a screenshot gets a full-width card; everything else sits in the grid.
  const wide = visibleProjects.filter((p) => p.featured && p.thumbnail);
  const rest = visibleProjects.filter((p) => !wide.includes(p));

  return (
    <Section
      id={3}
      title="Projects"
      intro="LLM apps, machine learning, deep learning and full-stack work, each with its source code."
    >
      <motion.div variants={reveal} className="mb-8 flex flex-wrap gap-1" role="group" aria-label="Filter projects">
        {visibleCategories.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={active}
              className={cn(
                'flex h-9 items-center gap-2 rounded-control border px-3 text-body transition-colors duration-fast ease-out',
                active ? 'border-line bg-raised text-fg' : 'border-transparent text-fg-2 hover:text-fg'
              )}
            >
              {cat.label}
              <span className="font-mono text-meta text-fg-3">{cat.count}</span>
            </button>
          );
        })}
      </motion.div>

      <div className="space-y-6">
        {wide.map((project) => (
          <ProjectCard key={project.id} project={project} wide />
        ))}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const year = project.startDate.slice(0, 4);

  return (
    <motion.article
      variants={reveal}
      initial="hidden"
      animate="show"
      className={cn(
        'chamfer-card group flex flex-col overflow-hidden bg-card transition-colors duration-fast ease-out hover:[--edge:var(--line-strong)]',
        wide && 'lg:grid lg:grid-cols-12'
      )}
    >
      {project.thumbnail && (
        <div
          className={cn(
            'relative aspect-[16/10] overflow-hidden border-b border-line bg-raised',
            wide && 'lg:col-span-7 lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 lg:border-r'
          )}
        >
          <Image
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            fill
            sizes={wide ? '(min-width: 1024px) 760px, 100vw' : '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw'}
            className={cn('object-cover', wide ? 'object-left-top' : 'object-top')}
          />
        </div>
      )}

      <div className={cn('flex flex-1 flex-col p-6', wide && 'lg:col-span-5 lg:p-8')}>
        <p className="mb-3 flex items-center gap-3 font-mono text-meta text-fg-3">
          <span>{categoryLabel[project.category]}</span>
          <span aria-hidden="true">·</span>
          <span>{year}</span>
        </p>
        <h3 className={cn('font-display font-semibold text-fg', wide ? 'text-title-sm md:text-[1.75rem] md:leading-[1.15]' : 'text-title-sm')}>
          {project.title}
        </h3>
        <p className="mt-2 text-body text-fg-2">{project.shortDesc}</p>

        <ul className="mt-4 space-y-1.5">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 text-caption text-fg-2">
              <span className="mt-[9px] h-px w-3 shrink-0 bg-livery" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-tag bg-raised px-2 py-0.5 text-meta text-fg-2">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-5 pt-6 text-body">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code on GitHub`}
            className="flex items-center gap-2 text-fg-2 transition-colors duration-fast hover:text-fg"
          >
            <Github size={16} strokeWidth={1.5} aria-hidden="true" />
            Source
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              className="flex items-center gap-2 text-fg transition-colors duration-fast hover:text-fg-2"
            >
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              Live site
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
