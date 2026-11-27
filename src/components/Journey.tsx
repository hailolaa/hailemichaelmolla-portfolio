import { Caption, Chapter, Panel } from '@/components/comic/Comic';
import { journey } from '@/data/site';

const Journey = () => (
  <section id="journey" className="section">
    <div className="wrap">
      <Chapter chapter="Chapter 04" label="Origin story" lines={['The story', 'so far.']} className="mb-6" />
      <p className="mb-14 max-w-md text-sm leading-relaxed text-mute sm:mb-20">
        Dates are taken from project history. I&apos;m early in my career, and I&apos;d rather show real work than inflate titles.
      </p>

      {/* A comic strip: each entry is a panel with its own time-jump caption */}
      <ol className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {journey.map((j, i) => (
          <Panel
            as="li"
            key={j.title}
            delay={(i % 3) * 0.08}
            rotate={i % 2 ? 0.7 : -0.7}
            tone={i === 0 ? 'yellow' : 'dark'}
            halftone={i === journey.length - 1}
            className="flex min-h-[260px] flex-col p-5 pt-9 sm:p-6 sm:pt-10"
          >
            <span className="absolute -top-4 left-4 z-10">
              <Caption rotate={i % 2 ? 1.5 : -1.5}>{j.when}</Caption>
            </span>
            <span className={`mb-3 font-display text-xs font-semibold uppercase tracking-[0.14em] ${i === 0 ? 'opacity-70' : 'text-mute'}`}>{j.kind}</span>
            <h3 className={`font-comic text-3xl uppercase leading-none tracking-wide sm:text-4xl ${i === 0 ? '' : 'text-primary'}`}>{j.title}</h3>
            <p className={`mt-1 font-mono text-xs ${i === 0 ? 'opacity-70' : 'text-mute'}`}>{j.place}</p>
            <p className={`mt-4 text-sm leading-relaxed ${i === 0 ? '' : 'text-paper/85'}`}>{j.body}</p>
            <span className="nudge relative z-10 mt-auto self-end pt-4 font-comic text-2xl text-primary" aria-hidden>
              {i === journey.length - 1 ? 'TO BE CONTINUED…' : '▶▶'}
            </span>
          </Panel>
        ))}
      </ol>
    </div>
  </section>
);

export default Journey;
