import { motion, useReducedMotion } from 'framer-motion';
import { Database, Monitor, Server, Smartphone, Wrench } from 'lucide-react';
import { Chapter, Panel } from '@/components/comic/Comic';
import { capabilities } from '@/data/site';

// Uneven grid, with alternating panel tones, like a page of mixed panel sizes
const layout = [
  { icon: Monitor, span: 'lg:col-span-7', tone: 'dark' as const, tilt: -0.8 },
  { icon: Server, span: 'lg:col-span-5', tone: 'yellow' as const, tilt: 1 },
  { icon: Smartphone, span: 'lg:col-span-4', tone: 'dark' as const, tilt: 0.8 },
  { icon: Database, span: 'lg:col-span-4', tone: 'bone' as const, tilt: -1 },
  { icon: Wrench, span: 'lg:col-span-4', tone: 'dark' as const, tilt: 0.6 },
];

const Capabilities = () => {
  const reduce = useReducedMotion();
  return (
    <section id="capabilities" className="section">
      <div className="wrap">
        <Chapter chapter="Chapter 03" label="Capabilities" lines={['What I bring', 'to the table.']} className="mb-12 sm:mb-16" />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {capabilities.map((c, i) => {
            const l = layout[i] ?? layout[0];
            const light = l.tone !== 'dark';
            return (
              <Panel as="li" key={c.title} tone={l.tone} rotate={l.tilt} delay={i * 0.07} halftone={!light} className={`overflow-hidden p-6 sm:p-7 ${l.span} ${i === 4 ? 'sm:col-span-2' : ''}`}>
                {/* Oversized icon bleeding off the corner */}
                <motion.span
                  aria-hidden
                  className={`absolute -bottom-6 -right-6 ${light ? 'text-background/15' : 'text-primary/20'}`}
                  animate={reduce ? undefined : { rotate: [-8, 8, -8], scale: [1, 1.1, 1] }}
                  transition={{ duration: 5, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <l.icon className="h-44 w-44" strokeWidth={1.5} />
                </motion.span>
                <div className="relative z-10">
                  <h3 className={`mb-5 flex items-center gap-3 font-comic text-3xl uppercase tracking-wide sm:text-4xl ${light ? '' : 'text-primary'}`}>
                    <l.icon className="h-8 w-8 shrink-0" /> {c.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {c.items.map((item, j) => (
                      <motion.li
                        key={item}
                        initial={reduce ? false : { opacity: 0, scale: 0, rotate: -25 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: j % 2 ? 1.5 : -1.5 }}
                        whileHover={reduce ? undefined : { y: -6, rotate: 6, scale: 1.12 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', stiffness: 360, damping: 16, delay: 0.15 + j * 0.05 }}
                        className={`border-[3px] bg-background px-3 py-1.5 font-mono text-xs font-medium text-paper ${light ? 'border-background' : 'border-paper'}`}
                      >
                        {item}
                      </motion.li>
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
};

export default Capabilities;
