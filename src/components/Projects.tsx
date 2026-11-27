import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Burst, Caption, Chapter, Panel } from '@/components/comic/Comic';
import { projects, type Project } from '@/data/projects';

const sfx: Record<string, string> = {
  'electric-today': 'ZAP!',
  'qirb-garage': 'VROOM!',
  matinsun: 'GROW!',
  'campus-lost-and-found': 'FOUND!',
  'electrictoday-server': 'LOCKED!',
};

/** Project visual: real image when the repo ships one, otherwise a typographic panel. Halftone-shaded. */
export const ProjectVisual = ({ project, className = '' }: { project: Project; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <div ref={ref} className={`halftone relative overflow-hidden bg-surface ${className}`}>
      {project.image && project.slug !== 'electric-today' ? (
        <motion.img
          src={project.image}
          alt={project.imageAlt ?? ''}
          loading="lazy"
          decoding="async"
          width={1024}
          height={1024}
          style={{ y }}
          className="absolute inset-0 h-[112%] w-full -translate-y-[6%] object-cover contrast-125 grayscale-[0.5] transition duration-500 ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
        />
      ) : project.slug === 'electric-today' ? (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#0b1d2e] via-surface to-[#0c2a24]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            width={320}
            height={320}
            className="relative h-28 w-28 rounded-[1.6rem] shadow-2xl transition-transform duration-500 ease-out group-hover:scale-110 sm:h-40 sm:w-40"
          />
        </div>
      ) : (
        <div className="halftone-y absolute inset-0 grid place-items-center bg-raised">
          <span className="outline-text relative font-comic text-[clamp(4rem,11vw,9rem)] tracking-wide transition-transform duration-500 ease-out group-hover:scale-105">
            {project.glyph}
          </span>
        </div>
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
    </div>
  );
};

/** One "comic page" per project, panels laid out on a 12-column grid with gutters. */
const Page = ({ project, flip }: { project: Project; flip: boolean }) => (
  <article className="group mb-16 grid gap-3 sm:mb-24 lg:grid-cols-12">
    {/* Splash panel */}
    <Panel
      className={`min-h-[300px] overflow-hidden sm:min-h-[420px] lg:col-span-8 lg:row-span-2 ${flip ? 'lg:col-start-5 lg:row-start-1' : ''}`}
      rotate={flip ? 0.4 : -0.4}
    >
      <Link to={`/work/${project.slug}`} aria-label={`Open the ${project.name} case study`} className="absolute inset-0 block">
        <ProjectVisual project={project} className="h-full w-full" />
      </Link>
      <div className="absolute left-4 top-4">
        <Caption>
          Story {project.index} · {project.category}
        </Caption>
      </div>
      <Burst className="pointer-events-none absolute bottom-2 right-2 h-28 w-28 text-2xl sm:h-36 sm:w-36 sm:text-3xl" rotate={flip ? 10 : -10}>
        {sfx[project.slug] ?? 'POW!'}
      </Burst>
    </Panel>

    {/* Title panel */}
    <Panel tone="yellow" delay={0.08} className={`p-5 sm:p-6 ${flip ? 'lg:col-span-4 lg:col-start-1 lg:row-start-1' : 'lg:col-span-4'}`}>
      <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.14em] opacity-70">{project.year}</p>
      <h3 className="font-comic text-[clamp(2.4rem,4.4vw,4.2rem)] uppercase leading-[0.95] tracking-wide">
        <Link to={`/work/${project.slug}`} className="hover:underline hover:decoration-4">
          {project.name}
        </Link>
      </h3>
    </Panel>

    {/* Summary bubble */}
    <Panel tone="bone" delay={0.14} rotate={0.6} className={`p-5 sm:p-6 ${flip ? 'lg:col-span-4 lg:col-start-1 lg:row-start-2' : 'lg:col-span-4'}`}>
      <p className="text-[15px] font-medium leading-relaxed sm:text-base">{project.summary}</p>
    </Panel>

    {/* Contribution */}
    <Panel delay={0.1} className="p-5 sm:p-6 lg:col-span-5">
      <Caption className="mb-3" rotate={-1}>
        My part
      </Caption>
      <p className="mt-3 text-sm leading-relaxed text-paper/90">{project.contribution}</p>
    </Panel>

    {/* Tech */}
    <Panel delay={0.16} halftone className="p-5 sm:p-6 lg:col-span-4">
      <Caption className="mb-3" rotate={1}>
        Built with
      </Caption>
      <ul className="relative z-10 mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
    </Panel>

    {/* Links */}
    <Panel tone="yellow" delay={0.22} className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-3">
      <Link to={`/work/${project.slug}`} className="inline-flex items-center justify-between font-comic text-2xl uppercase tracking-wide hover:translate-x-1 transition-transform">
        Open file <ArrowUpRight size={22} />
      </Link>
      <div className="flex flex-col gap-1.5 font-display text-sm font-semibold uppercase tracking-[0.08em]">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="u-link inline-flex w-fit items-center gap-1.5">
            Live site <ArrowUpRight size={14} />
          </a>
        )}
        {project.github.map((g) => (
          <a key={g.url} href={g.url} target="_blank" rel="noopener noreferrer" className="u-link inline-flex w-fit items-center gap-1.5">
            <Github size={14} /> {g.label}
          </a>
        ))}
      </div>
    </Panel>
  </article>
);

const Projects = () => (
  <section id="work" className="section">
    <div className="wrap">
      <Chapter chapter="Chapter 01" label="Selected work" lines={['Things I’ve', 'brought to life.']} className="mb-14 sm:mb-20" />
      {projects.map((p, i) => (
        <Page key={p.slug} project={p} flip={i % 2 === 1} />
      ))}
    </div>
  </section>
);

export default Projects;
