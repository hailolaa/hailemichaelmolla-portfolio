import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Burst, Caption, Chapter, Panel } from '@/components/comic/Comic';
import { Slideshow } from '@/components/comic/Media';
import { ApiFlow, Finder, Pulse } from '@/components/comic/Art';
import { projects, type Project } from '@/data/projects';

const sfx: Record<string, string> = {
  'electric-today': 'ZAP!',
  'qirb-garage': 'VROOM!',
  matinsun: 'GROW!',
  'campus-lost-and-found': 'FOUND!',
  'electrictoday-server': 'LOCKED!',
};

/** Slideshow of real pictures when the project has them, otherwise an animated illustration. */
export const ProjectVisual = ({ project, className = '' }: { project: Project; className?: string }) => (
  <div className={`overflow-hidden bg-surface ${className}`}>
    {project.gallery.length > 0 ? (
      <Slideshow shots={project.gallery} className="absolute inset-0" />
    ) : project.slug === 'electric-today' ? (
      <Pulse src={project.image ?? ''} alt={project.imageAlt ?? ''} />
    ) : project.slug === 'campus-lost-and-found' ? (
      <Finder />
    ) : (
      <ApiFlow />
    )}
  </div>
);

type CardProps = { project: Project; index: number; progress: MotionValue<number> };

/** One screen-sized comic page. On desktop the pages stack: each new one slides over the last. */
const Card = ({ project, index, progress }: CardProps) => {
  const reduce = useReducedMotion();
  const n = projects.length;
  const scale = useTransform(progress, [index / n, 1], [1, reduce ? 1 : 1 - (n - 1 - index) * 0.035]);
  const flip = index % 2 === 1;

  return (
    <div className="mb-14 lg:sticky lg:mb-[22vh] lg:last:mb-0" style={{ top: `calc(5rem + ${index * 10}px)` }}>
      <motion.article style={{ scale }} className="origin-top bg-background lg:h-[max(31rem,calc(100svh-8.5rem))]">
        <div className="grid h-full gap-3 lg:grid-cols-12">
          <Panel lift={false} className={`aspect-[4/3] overflow-hidden lg:col-span-8 lg:aspect-auto lg:h-full ${flip ? 'lg:order-2' : ''}`}>
            <ProjectVisual project={project} className="absolute inset-0" />
            <Link to={`/work/${project.slug}`} aria-label={`Open the ${project.name} case study`} className="absolute inset-0 z-20" />
            <div className="pointer-events-none absolute left-4 top-4 z-30">
              <Caption>
                {project.index} · {project.category}
              </Caption>
            </div>
            <Burst className="pointer-events-none absolute bottom-2 right-2 z-30 h-24 w-24 text-xl sm:h-32 sm:w-32 sm:text-3xl" rotate={flip ? 10 : -10}>
              {sfx[project.slug] ?? 'POW!'}
            </Burst>
          </Panel>

          <div className={`flex min-h-0 flex-col gap-3 lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
            <Panel tone="yellow" delay={0.08} className="p-4 sm:p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] opacity-70">
                {project.role} · {project.year}
              </p>
              <h3 className="mt-1 font-comic text-[clamp(2.2rem,min(3.8vw,7svh),3.5rem)] uppercase leading-[0.95] tracking-wide">
                {project.name}
              </h3>
            </Panel>

            <Panel tone="bone" delay={0.14} className="grid flex-1 place-items-center p-4 sm:p-5">
              <p className="text-center font-comic text-[clamp(1.5rem,min(2.4vw,4.5svh),2.25rem)] uppercase leading-tight tracking-wide">
                {project.tagline}
              </p>
            </Panel>

            <Panel delay={0.18} halftone className="p-4">
              <ul aria-label="Built with" className="relative z-10 flex flex-wrap gap-2">
                {project.tech.slice(0, 5).map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>

            <div className="flex flex-wrap items-center gap-4 px-1 pb-2 pt-1">
              <Link to={`/work/${project.slug}`} className="btn-solid !text-lg">
                Open <ArrowUpRight size={18} />
              </Link>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-ghost !text-lg">
                  Live <ArrowUpRight size={18} />
                </a>
              )}
              {project.github.map((g) => (
                <a
                  key={g.url}
                  href={g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} on GitHub: ${g.label}`}
                  title={g.label}
                  className="grid h-11 w-11 place-items-center border-[3px] border-paper transition-all hover:-rotate-12 hover:bg-primary hover:text-background"
                >
                  <Github size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const Projects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section id="work" className="section">
      <div className="wrap">
        <Chapter chapter="Chapter 01" label="Selected work" lines={['Things I’ve', 'brought to life.']} className="mb-12 sm:mb-16" />
        <div ref={ref}>
          {projects.map((p, i) => (
            <Card key={p.slug} project={p} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
