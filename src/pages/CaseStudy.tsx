import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ProjectVisual } from '@/components/Projects';
import { Caption, Chapter, Panel } from '@/components/comic/Comic';
import { getProject, projects } from '@/data/projects';

const CaseStudy = () => {
  const { slug = '' } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (!project) return;
    const prev = document.title;
    document.title = `${project.name} — Case study · DEV AURA`;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute('content') ?? '';
    meta?.setAttribute('content', project.summary);
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
      meta?.setAttribute('content', prevDesc);
    };
  }, [project]);

  if (!project) return <Navigate to="/404" replace />;

  const { caseStudy: c } = project;
  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main id="main">
        <header className="wrap pb-10 pt-28 sm:pb-14 sm:pt-36">
          <Link to="/#work" className="u-link mb-8 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-mute hover:text-paper">
            <ArrowLeft size={14} /> All work
          </Link>
          <Chapter
            chapter={`Story ${project.index}`}
            label={`${project.category} · ${project.year}`}
            lines={[project.name]}
            size="text-[clamp(3rem,10vw,9rem)]"
          />
          <Panel tone="yellow" delay={0.2} className="mt-10 max-w-3xl p-5 sm:p-7" rotate={-0.5}>
            <p className="text-lg font-medium leading-snug sm:text-xl">{c.intro}</p>
          </Panel>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-solid">
                Live site <ArrowUpRight size={20} />
              </a>
            )}
            {project.github.map((g) => (
              <a key={g.url} href={g.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Github size={18} /> {g.label}
              </a>
            ))}
          </div>
        </header>

        <div className="wrap grid gap-3 pb-20 lg:grid-cols-12">
          <Panel className="aspect-[4/3] overflow-hidden sm:aspect-[21/10] lg:col-span-12">
            <ProjectVisual project={project} className="absolute inset-0" />
          </Panel>

          <Panel tone="bone" className="p-6 sm:p-8 lg:col-span-7" rotate={-0.3}>
            <Caption className="mb-4">The problem</Caption>
            <p className="mt-3 text-lg font-medium leading-relaxed">{c.problem}</p>
          </Panel>

          <Panel delay={0.08} className="p-6 sm:p-8 lg:col-span-5">
            <Caption className="mb-4" rotate={1}>Product overview</Caption>
            <ul className="mt-3 space-y-3">
              {c.overview.map((o) => (
                <li key={o} className="flex gap-3 text-sm leading-relaxed text-paper/90">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-primary" />
                  {o}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel tone="yellow" className="p-6 sm:p-8 lg:col-span-5">
            <Caption className="mb-4" rotate={-1}>My role</Caption>
            <p className="mt-3 text-sm font-medium opacity-80">{project.contribution}</p>
            <ul className="mt-4 space-y-2.5">
              {c.role.map((r) => (
                <li key={r} className="border-b-2 border-background/30 pb-2.5 text-[15px] font-medium">{r}</li>
              ))}
            </ul>
          </Panel>

          <Panel halftone className="p-6 sm:p-8 lg:col-span-7">
            <Caption className="mb-4" rotate={1}>Technical architecture</Caption>
            <div className="relative z-10 mt-4 grid gap-3 sm:grid-cols-2">
              {c.architecture.map((a) => (
                <div key={a.title} className="border-[3px] border-paper bg-background p-4">
                  <h3 className="mb-2 font-comic text-2xl uppercase tracking-wide text-primary">{a.title}</h3>
                  <p className="text-sm leading-relaxed text-paper/85">{a.body}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-6 sm:p-8 lg:col-span-12">
            <Caption className="mb-6">Implementation decisions</Caption>
            <ol className="mt-4 grid gap-6 md:grid-cols-3">
              {c.decisions.map((d, n) => (
                <li key={d.title} className="relative pl-14">
                  <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center border-[3px] border-background bg-primary font-comic text-2xl text-background">
                    {n + 1}
                  </span>
                  <h3 className="font-comic text-2xl uppercase tracking-wide">{d.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{d.body}</p>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel tone="yellow" className="p-6 sm:p-8 lg:col-span-4">
            <Caption className="mb-4" rotate={1}>Built with</Caption>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="border-[3px] border-background bg-background px-2.5 py-1 font-mono text-xs text-paper">{t}</li>
              ))}
            </ul>
          </Panel>

          <Panel className="p-6 sm:p-8 lg:col-span-8">
            <Caption className="mb-5">Challenges &amp; solutions</Caption>
            <div className="mt-3 space-y-5">
              {c.challenges.map((ch) => (
                <div key={ch.challenge} className="grid gap-3 sm:grid-cols-2 sm:gap-8">
                  <p className="font-medium text-paper">
                    <span className="mr-2 font-comic text-xl text-primary">PROBLEM:</span>
                    {ch.challenge}
                  </p>
                  <p className="text-sm leading-relaxed text-mute">
                    <span className="mr-2 font-comic text-xl text-primary">FIX:</span>
                    {ch.solution}
                  </p>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Link to={`/work/${next.slug}`} className="group block border-y-[3px] border-paper bg-primary py-14 text-background sm:py-20">
          <div className="wrap">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.14em]">Next issue</p>
            <p className="flex items-center justify-between gap-6 font-comic text-[clamp(2.5rem,8vw,7rem)] uppercase leading-none tracking-wide">
              {next.name}
              <ArrowRight className="h-[0.7em] w-[0.7em] shrink-0 transition-transform duration-200 group-hover:translate-x-3" />
            </p>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
};

export default CaseStudy;
