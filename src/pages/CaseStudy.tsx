import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Plus } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ProjectVisual } from '@/components/Projects';
import { Caption, Chapter, Panel } from '@/components/comic/Comic';
import { ComicImage } from '@/components/comic/Media';
import { getProject, projects } from '@/data/projects';

/** Collapsible panel, so the page leads with pictures and detail is one tap away. */
const Fold = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Panel lift={false}>
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-comic text-3xl uppercase tracking-wide transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
        {title}
        <Plus className="h-8 w-8 shrink-0 text-primary transition-transform duration-300 group-open:rotate-[135deg]" />
      </summary>
      <div className="animate-unfold px-5 pb-6">{children}</div>
    </details>
  </Panel>
);

const Block = ({ title, body }: { title: string; body: string }) => (
  <div className="border-[3px] border-paper bg-background p-4">
    <h3 className="mb-2 font-comic text-xl uppercase tracking-wide text-primary">{title}</h3>
    <p className="text-sm leading-relaxed text-paper/85">{body}</p>
  </div>
);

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
        <header className="wrap pb-8 pt-24 sm:pb-10 sm:pt-28">
          <Link to="/#work" className="u-link mb-8 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-mute hover:text-paper">
            <ArrowLeft size={14} /> All work
          </Link>
          <Chapter
            chapter={`Story ${project.index}`}
            label={`${project.category} · ${project.year}`}
            lines={[project.name]}
            size="text-[clamp(2.75rem,min(8vw,14svh),6rem)]"
          />
          <Panel tone="yellow" delay={0.2} className="mt-10 max-w-3xl p-5 sm:p-7" rotate={-0.5}>
            <p className="font-comic text-2xl uppercase leading-tight tracking-wide sm:text-3xl">{project.tagline}</p>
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

        <div className="wrap pb-20">
          <Panel lift={false} className="aspect-[4/3] max-h-[78svh] w-full overflow-hidden sm:aspect-[16/9]">
            <ProjectVisual project={project} className="absolute inset-0" />
          </Panel>

          {project.gallery.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {project.gallery.map((shot, n) => (
                <Panel as="li" key={shot.src} delay={(n % 3) * 0.08} rotate={n % 2 ? 1.4 : -1.4} className="overflow-hidden">
                  <ComicImage {...shot} delay={(n % 3) * 0.08} className="aspect-[4/3]" />
                </Panel>
              ))}
            </ul>
          )}

          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <Panel tone="bone" className="p-6 lg:col-span-7" rotate={-0.5}>
              <Caption className="mb-3">The problem</Caption>
              <p className="mt-3 text-base font-medium leading-relaxed">{c.problem}</p>
            </Panel>

            <Panel tone="yellow" delay={0.08} className="p-6 lg:col-span-5" rotate={0.6}>
              <Caption className="mb-3" rotate={1}>My part</Caption>
              <p className="mt-3 text-base font-medium leading-relaxed">{project.contribution}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="border-[3px] border-background bg-background px-2.5 py-1 font-mono text-xs text-paper">{t}</li>
                ))}
              </ul>
            </Panel>

            <div className="space-y-4 lg:col-span-12">
              <Fold title="What it does">
                <ul className="grid gap-3 md:grid-cols-2">
                  {c.overview.map((o) => (
                    <li key={o} className="flex gap-3 text-sm leading-relaxed text-paper/90">
                      <span className="mt-2 h-2 w-2 shrink-0 bg-primary" />
                      {o}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 space-y-2 text-sm text-mute">
                  {c.role.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </Fold>
              <Fold title="Architecture">
                <div className="grid gap-3 sm:grid-cols-2">
                  {c.architecture.map((item) => (
                    <Block key={item.title} title={item.title} body={item.body} />
                  ))}
                </div>
              </Fold>
              <Fold title="Key decisions">
                <div className="grid gap-3 md:grid-cols-3">
                  {c.decisions.map((d) => (
                    <Block key={d.title} title={d.title} body={d.body} />
                  ))}
                </div>
              </Fold>
              <Fold title="Challenges">
                <div className="grid gap-3 md:grid-cols-2">
                  {c.challenges.map((ch) => (
                    <Block key={ch.challenge} title={ch.challenge} body={ch.solution} />
                  ))}
                </div>
              </Fold>
            </div>
          </div>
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
