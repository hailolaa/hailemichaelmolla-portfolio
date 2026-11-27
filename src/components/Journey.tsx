import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Code2, GraduationCap, Rocket } from 'lucide-react';
import { Caption, Chapter, Panel } from '@/components/comic/Comic';
import { ComicImage } from '@/components/comic/Media';
import { journey } from '@/data/site';

const pictures: Record<string, string> = {
  'Qirb Garage and Matinsun': '/projects/qirb-site.webp',
};
const icons: Record<string, typeof Rocket> = { Education: GraduationCap, Internship: Briefcase, 'Product work': Rocket, Project: Code2 };

/** Zig-zag timeline: panels alternate sides of a line that draws itself as you scroll. */
const Journey = () => {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="journey" className="section">
      <div className="wrap">
        <Chapter chapter="Chapter 04" label="Journey" lines={['The story', 'so far.']} className="mb-12 sm:mb-16" />

        <ol ref={ref} className="relative space-y-10 md:space-y-0">
          <span aria-hidden className="absolute bottom-0 left-4 top-0 w-1.5 -translate-x-1/2 bg-border md:left-1/2" />
          <motion.span aria-hidden className="absolute bottom-0 left-4 top-0 w-1.5 -translate-x-1/2 origin-top bg-primary md:left-1/2" style={{ scaleY: reduce ? 1 : scaleY }} />
          {journey.map((j, i) => {
            const Icon = icons[j.kind] ?? Rocket;
            const right = i % 2 === 1;
            const picture = pictures[j.title];
            return (
              <li key={j.title} className={`relative pl-12 md:flex md:pl-0 ${right ? 'md:justify-end' : ''} md:[&:not(:first-child)]:-mt-8`}>
                <motion.span
                  aria-hidden
                  className="absolute left-4 top-6 z-10 -ml-6 grid h-12 w-12 place-items-center rounded-full border-[3px] border-paper bg-primary text-background md:left-1/2"
                  initial={reduce ? false : { scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                >
                  <Icon size={20} />
                </motion.span>
                <motion.div
                  className="md:w-[calc(50%-3.5rem)]"
                  initial={reduce ? false : { opacity: 0, x: right ? 140 : -140, rotate: right ? 6 : -6 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                  transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                >
                  <Panel rotate={right ? 1 : -1} tone={i === 0 ? 'yellow' : 'dark'}>
                    {picture && <ComicImage src={picture} alt="Qirb Garage web home page" className="aspect-[16/8] border-b-[3px] border-paper" />}
                    <div className="p-5">
                      <Caption>{j.when}</Caption>
                      <h3 className={`mt-3 font-comic text-3xl uppercase leading-none tracking-wide ${i === 0 ? '' : 'text-primary'}`}>{j.title}</h3>
                      <p className="mt-2 text-sm leading-snug">{j.body}</p>
                    </div>
                  </Panel>
                </motion.div>
              </li>
            );
          })}
        </ol>
        <p className="nudge mt-10 text-center font-comic text-3xl uppercase tracking-wide text-primary">To be continued…</p>
      </div>
    </section>
  );
};

export default Journey;
