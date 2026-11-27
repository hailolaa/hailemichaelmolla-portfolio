import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Layers, Puzzle, Smartphone, Target } from 'lucide-react';
import { Caption, Chapter, Panel } from '@/components/comic/Comic';
import { ComicImage } from '@/components/comic/Media';
import { site } from '@/data/site';

const pillars = [
  { icon: Puzzle, t: 'Problem-solving' },
  { icon: Target, t: 'Product thinking' },
  { icon: Layers, t: 'Full-stack' },
  { icon: Smartphone, t: 'Mobile' },
];

const About = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const up = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -70]);
  const down = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);

  return (
    <section id="about" className="section">
      <div className="wrap">
        <Chapter chapter="Chapter 02" label="About" lines={['Curiosity drives', 'the build.']} className="mb-12 sm:mb-16" />

        {/* Collage: panels drift at different speeds */}
        <div ref={ref} className="grid items-center gap-4 md:grid-cols-12">
          <motion.div className="md:col-span-4" style={{ y: up }}>
            <Panel className="halftone-y grid aspect-[4/5] place-items-center overflow-hidden" rotate={-2}>
              <motion.span
                className="ink-title select-none text-[clamp(8rem,16vw,13rem)] leading-none"
                animate={reduce ? undefined : { rotate: [-4, 4, -4], y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                H<em>.</em>
              </motion.span>
              <div className="absolute bottom-3 left-3">
                <Caption>{site.location.split(',')[0]}</Caption>
              </div>
            </Panel>
          </motion.div>

          <div className="space-y-4 md:col-span-4">
            <Panel rotate={1.5} className="overflow-hidden">
              <ComicImage src="/projects/matinsun-coffee.webp" alt="A coffee plant in flower, from the Matinsun project" className="aspect-[4/3]" />
            </Panel>
            <Panel tone="yellow" delay={0.1} rotate={-1} className="p-5 sm:p-6">
              <p className="font-comic text-2xl uppercase leading-tight tracking-wide sm:text-3xl">
                I&apos;m {site.name.split(' ')[0]}. I turn ideas into products people actually use.
              </p>
              <p className="mt-2 text-sm font-medium opacity-80">Software engineering student, Addis Ababa University.</p>
            </Panel>
          </div>

          <motion.div className="md:col-span-4" style={{ y: down }}>
            <Panel rotate={2} delay={0.15} className="overflow-hidden">
              <ComicImage src="/projects/qirb-classics.webp" alt="Classic cars, from the Qirb Garage project" className="aspect-[4/5]" delay={0.15} />
            </Panel>
          </motion.div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Panel as="li" key={p.t} delay={i * 0.08} rotate={i % 2 ? 1.2 : -1.2} tone={i % 2 ? 'yellow' : 'dark'} className="group flex flex-col items-center gap-3 p-5 text-center sm:p-7">
              <motion.span
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 2.4, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p.icon className={`h-12 w-12 transition-transform duration-300 group-hover:rotate-[20deg] group-hover:scale-125 sm:h-16 sm:w-16 ${i % 2 ? '' : 'text-primary'}`} />
              </motion.span>
              <h3 className="font-comic text-xl uppercase tracking-wide sm:text-2xl">{p.t}</h3>
            </Panel>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
