import { Caption, Chapter, Panel } from '@/components/comic/Comic';
import { capabilities } from '@/data/site';

// Uneven grid, with alternating panel tones, like a page of mixed panel sizes
const layout = [
  { span: 'lg:col-span-7', tone: 'dark' as const, tilt: -0.5 },
  { span: 'lg:col-span-5', tone: 'yellow' as const, tilt: 0.6 },
  { span: 'lg:col-span-4', tone: 'dark' as const, tilt: 0.5 },
  { span: 'lg:col-span-4', tone: 'bone' as const, tilt: -0.6 },
  { span: 'lg:col-span-4', tone: 'dark' as const, tilt: 0.4 },
];

const Capabilities = () => (
  <section id="capabilities" className="section">
    <div className="wrap">
      <Chapter chapter="Chapter 03" label="Capabilities" lines={['What I bring', 'to the table.']} className="mb-14 sm:mb-20" />

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {capabilities.map((c, i) => {
          const l = layout[i] ?? layout[0];
          const light = l.tone !== 'dark';
          return (
            <Panel as="li" key={c.title} tone={l.tone} rotate={l.tilt} delay={i * 0.07} halftone={!light} className={`p-6 sm:p-8 ${l.span} ${i === 4 ? 'sm:col-span-2' : ''}`}>
              <div className="relative z-10">
                <Caption rotate={-1} className="mb-4">
                  Skill set 0{i + 1}
                </Caption>
                <h3 className={`font-comic text-4xl uppercase tracking-wide sm:text-5xl ${light ? '' : 'text-primary'}`}>{c.title}</h3>
                <p className={`mb-6 mt-2 text-sm ${light ? 'opacity-80' : 'text-mute'}`}>{c.note}</p>
                <ul className="flex flex-wrap gap-2.5">
                  {c.items.map((item, j) => (
                    <li
                      key={item}
                      className={`border-[3px] px-3 py-1.5 font-mono text-xs font-medium transition-transform duration-150 hover:-translate-y-1 hover:rotate-3 ${
                        light ? 'border-background bg-background text-paper' : 'border-paper bg-background text-paper hover:border-primary hover:text-primary'
                      }`}
                      style={{ transform: `rotate(${j % 2 ? 1 : -1}deg)` }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Capabilities;
