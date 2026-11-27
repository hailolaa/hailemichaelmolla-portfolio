import { motion, useReducedMotion } from 'framer-motion';
import { Bubble, Caption, Chapter, Panel } from '@/components/comic/Comic';
import { site } from '@/data/site';

const pillars = [
  { n: '1', t: 'Problem-solving', d: 'I start from the problem a person has, then pick the simplest technology that solves it.' },
  { n: '2', t: 'Product thinking', d: 'A feature is finished when someone can use it, not when the code compiles.' },
  { n: '3', t: 'Full-stack engineering', d: 'Comfortable on both sides of the API: React interfaces and Express services.' },
  { n: '4', t: 'Mobile development', d: 'Flutter apps with clear state management and a structure that survives growth.' },
];

const About = () => {
  const reduce = useReducedMotion();
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Chapter chapter="Chapter 02" label="About" lines={['Curiosity drives', 'the build.']} className="mb-14 sm:mb-20" />

        <div className="grid gap-3 lg:grid-cols-12">
          {/* No photo, so a big inked monogram stands in as the "portrait" */}
          <Panel className="halftone-y grid min-h-[260px] place-items-center overflow-hidden lg:col-span-4 lg:row-span-2" rotate={-0.5}>
            <motion.span
              className="ink-title select-none text-[clamp(9rem,20vw,16rem)] leading-none"
              animate={reduce ? undefined : { rotate: [-3, 3, -3], y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              H<em>.</em>
            </motion.span>
            <div className="absolute bottom-3 left-3">
              <Caption>
                {site.name} · {site.location.split(',')[0]}
              </Caption>
            </div>
          </Panel>

          <Panel tone="yellow" delay={0.08} className="p-6 sm:p-8 lg:col-span-8">
            <p className="text-xl font-medium leading-snug sm:text-2xl">
              I&apos;m {site.name}, a software developer who likes turning ideas into digital products people can actually use.
            </p>
          </Panel>

          <Panel delay={0.14} className="p-6 sm:p-8 lg:col-span-5">
            <Caption className="mb-3">Narrator</Caption>
            <p className="mt-3 leading-relaxed text-paper/90">
              I&apos;m studying Software Engineering at Addis Ababa University and learning in public by building: mobile apps in
              Flutter, backends in Node.js, and interfaces in React. I care about code the next person can read, and software that
              stays useful after launch.
            </p>
          </Panel>

          <div className="flex items-start lg:col-span-3">
            <Bubble className="rotate-2 text-lg">
              Always learning something new. I&apos;d rather ship a small, honest feature than promise a big one.
            </Bubble>
          </div>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Panel as="li" key={p.n} delay={i * 0.07} rotate={i % 2 ? 0.6 : -0.6} className="p-5 pt-8 sm:p-6 sm:pt-9" hard={i === 0}>
              <span className="absolute -top-4 left-4 grid h-9 w-9 place-items-center border-[3px] border-background bg-primary font-comic text-xl text-background">
                {p.n}
              </span>
              <h3 className="mb-2 font-comic text-2xl uppercase tracking-wide text-primary">{p.t}</h3>
              <p className="text-sm leading-relaxed text-paper/85">{p.d}</p>
            </Panel>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
