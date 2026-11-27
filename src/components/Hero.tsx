import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { Bubble, Burst } from '@/components/comic/Comic';
import { site } from '@/data/site';

const useAddisTime = () => {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Addis_Ababa' });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const spring = { type: 'spring', stiffness: 260, damping: 17 } as const;

// Each headline line sits on its own tilted bar, like cover tag lines
const bars = [
  { text: 'I build digital', tone: 'bg-paper text-background', shift: 'ml-0' },
  { text: 'experiences', tone: 'bg-paper text-background', shift: 'ml-[4vw] lg:ml-16' },
  { text: 'that matter.', tone: 'bg-primary text-background', shift: 'ml-[1vw] lg:ml-6' },
];

/** Cover page: masthead, tilted headline bars, and a halftone sun with speed lines and sound-effect stickers. */
const Hero = () => {
  const reduce = useReducedMotion();
  const time = useAddisTime();

  // Pointer drives parallax depth; scroll drives a slow lift of the art
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, -90]);

  const l1x = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const l1y = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const l2x = useTransform(sx, [-0.5, 0.5], [34, -34]);
  const l2y = useTransform(sy, [-0.5, 0.5], [24, -24]);
  const l3x = useTransform(sx, [-0.5, 0.5], [-52, 52]);
  const l3y = useTransform(sy, [-0.5, 0.5], [-36, 36]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-3 pb-3 pt-[4.75rem] sm:px-5 sm:pb-5"
    >
      <div className="relative isolate flex flex-1 flex-col overflow-hidden border-[4px] border-paper bg-background">
        {/* Art layer */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10 max-sm:opacity-40" style={{ y: reduce ? 0 : lift }}>
          {/* Speed lines, slowly turning */}
          <div className="absolute left-[72%] top-[42%] h-[2200px] w-[2200px] -translate-x-1/2 -translate-y-1/2">
            <div className="speedlines spin-slow h-full w-full" />
          </div>

          {/* Halftone sun */}
          <motion.div className="absolute right-[3%] top-[10%] sm:right-[5%]" style={{ x: l1x, y: l1y }}>
            <div className="bob">
              <motion.div
                className="halftone grid overflow-hidden h-[min(78vw,420px)] w-[min(78vw,420px)] place-items-center rounded-full border-[4px] border-paper bg-primary lg:h-[min(40vw,520px)] lg:w-[min(40vw,520px)]"
                initial={reduce ? false : { scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ ...spring, delay: 0.4 }}
              >
                <span className="font-comic text-[clamp(7rem,17vw,15rem)] leading-none text-background [-webkit-text-stroke:2px_hsl(var(--background))]">
                  HI!
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Stickers at different depths */}
          <motion.div className="absolute right-[2%] top-[6%] hidden sm:block" style={{ x: l2x, y: l2y }}>
            <div className="bob" style={{ ['--r' as string]: '8deg' }}>
              <Burst className="h-36 w-36 text-3xl lg:h-44 lg:w-44 lg:text-4xl" rotate={8}>NEW!</Burst>
            </div>
          </motion.div>
          <motion.div className="absolute bottom-[22%] right-[34%] hidden lg:block" style={{ x: l3x, y: l3y }}>
            <div className="bob" style={{ ['--r' as string]: '-10deg', animationDelay: '-1.4s' }}>
              <Burst className="h-32 w-32 text-3xl" rotate={-10} tone="bone">POW!</Burst>
            </div>
          </motion.div>
          <motion.div className="absolute right-[9%] top-[62%] hidden sm:block" style={{ x: l3x, y: l2y }}>
            <div className="bob" style={{ ['--r' as string]: '14deg', animationDelay: '-2.6s' }}>
              <Burst className="h-24 w-24 text-2xl" rotate={14}>ZAP!</Burst>
            </div>
          </motion.div>
        </motion.div>

        {/* Masthead strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-paper bg-background px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.14em] sm:px-6 sm:text-sm">
          <span className="text-primary">Issue #01 · A developer story</span>
          <span className="hidden text-mute sm:inline">
            {site.location} · {time || '--:--'} EAT
          </span>
          <span className="bg-primary px-2 py-0.5 text-background">Free</span>
        </div>

        <div className="relative flex flex-1 flex-col justify-end px-4 pb-6 pt-10 sm:px-8 sm:pb-8 lg:px-12">
          {/* Headline bars */}
          <h1 className="relative z-10 flex flex-col items-start gap-2 sm:gap-3">
            {bars.map((b, i) => (
              <motion.span
                key={b.text}
                className={`inline-block origin-left cursor-default border-[3px] border-background px-3 py-1 font-comic uppercase leading-none tracking-wide shadow-[6px_6px_0_hsl(var(--background))] sm:px-5 ${b.tone} ${b.shift}`}
                style={{ fontSize: 'clamp(2.4rem, 9.2vw, 8.5rem)', rotate: reduce ? 0 : -2 + i * 1.2, outline: '3px solid hsl(var(--paper))' }}
                initial={reduce ? false : { opacity: 0, x: -140, scale: 1.25 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                whileHover={reduce ? undefined : { x: 14, rotate: -2 + i * 1.2 + 1.5, scale: 1.02 }}
                transition={{ ...spring, delay: 0.25 + i * 0.16 }}
              >
                {b.text}
              </motion.span>
            ))}
          </h1>

          <div className="relative z-10 mt-8 grid items-end gap-6 lg:grid-cols-12">
            <motion.div
              className="lg:col-span-7"
              initial={reduce ? false : { opacity: 0, y: 40, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ ...spring, delay: 0.85 }}
            >
              <div className="panel panel-yellow max-w-xl -rotate-1 p-4 sm:p-5">
                <p className="text-base font-medium leading-snug sm:text-lg">
                  Turning ideas into thoughtful, functional software — from intuitive interfaces to scalable backend systems.
                </p>
                <p className="mt-2 text-sm leading-snug opacity-80">
                  I&apos;m {site.name}, a software engineering student and full-stack and mobile developer.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:gap-5">
                <button onClick={() => go('work')} className="btn-solid">
                  Explore my work <ArrowDownRight size={20} />
                </button>
                <button onClick={() => go('contact')} className="btn-ghost">
                  Let&apos;s talk
                </button>
              </div>
            </motion.div>

            <motion.div
              className="hidden lg:col-span-5 lg:block lg:pb-6 lg:pl-16"
              initial={reduce ? false : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...spring, delay: 1.15 }}
            >
              <Bubble right className="rotate-2 text-lg">
                Got an idea? <b>Let&apos;s build it!</b>
              </Bubble>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
