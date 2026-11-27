import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Cpu, Database, Headphones, KeyRound, Rocket, Search, Server, ShieldCheck, Smartphone, Backpack, Laptop, Watch, Umbrella } from 'lucide-react';
import { STAR_POINTS } from './star';

// Decorative animated illustrations for places that have no photo or screenshot.
// MotionConfig in App stills transforms for reduced-motion visitors; other properties are guarded here.

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' as const });

/** Request path through the server's real layers. */
export const ApiFlow = () => {
  const reduce = useReducedMotion();
  const steps = [
    { icon: Smartphone, label: 'App' },
    { icon: KeyRound, label: 'Auth' },
    { icon: ShieldCheck, label: 'Guard' },
    { icon: Server, label: 'Service' },
    { icon: Database, label: 'SQLite' },
  ];
  return (
    <div className="halftone-y absolute inset-0 grid place-items-center bg-raised px-4">
      <div className="relative flex w-full max-w-2xl items-center justify-between">
        <span className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 bg-paper" />
        <motion.span
          className="absolute top-1/2 z-10 -ml-2.5 -mt-2.5 h-5 w-5 rounded-full border-[3px] border-background bg-primary"
          animate={reduce ? undefined : { left: ['2%', '98%', '2%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        />
        {steps.map((s, i) => (
          <motion.div
            key={s.label}
            className="relative flex flex-col items-center gap-2"
            animate={{ y: [0, -14, 0] }}
            transition={loop(2.25, i * 0.45)}
          >
            <span className="grid h-12 w-12 place-items-center border-[3px] border-paper bg-background text-primary sm:h-20 sm:w-20">
              <s.icon className="h-1/2 w-1/2" />
            </span>
            <span className="caption !px-1.5 !text-[10px] sm:!text-xs">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/** A magnifying glass sweeping over lost belongings. */
export const Finder = () => {
  const reduce = useReducedMotion();
  const items = [Backpack, Laptop, Watch, Umbrella, Headphones, BookOpen];
  return (
    <div className="halftone-y absolute inset-0 overflow-hidden bg-raised">
      <div className="grid h-full grid-cols-3 place-items-center p-6">
        {items.map((Icon, i) => (
          <motion.span key={i} className="text-paper/70" animate={{ rotate: [-8, 8, -8], scale: [1, 1.12, 1] }} transition={loop(3, i * 0.35)}>
            <Icon className="h-14 w-14 sm:h-20 sm:w-20" strokeWidth={1.5} />
          </motion.span>
        ))}
      </div>
      <motion.span
        className="absolute left-0 top-0 text-primary drop-shadow-[6px_6px_0_#000]"
        animate={reduce ? undefined : { left: ['5%', '65%', '38%', '8%', '5%'], top: ['8%', '15%', '52%', '48%', '8%'] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Search className="h-28 w-28 sm:h-44 sm:w-44" strokeWidth={2.5} />
      </motion.span>
    </div>
  );
};

/** App icon radiating energy rings. */
export const Pulse = ({ src, alt }: { src: string; alt: string }) => {
  const reduce = useReducedMotion();
  return (
  <div className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-[#0b1d2e] via-surface to-[#0c2a24]">
    <div className="speedlines spin-slow absolute aspect-square w-[180%]" />
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="absolute h-40 w-40 rounded-full border-4 border-primary"
        animate={reduce ? undefined : { scale: [0.8, 2.8], opacity: [0.9, 0] }}
        transition={{ duration: 3, delay: i, repeat: Infinity, ease: 'easeOut' }}
      />
    ))}
    <motion.img
      src={src}
      alt={alt}
      width={320}
      height={320}
      loading="lazy"
      className="relative h-32 w-32 rounded-[1.6rem] border-[3px] border-paper shadow-[10px_10px_0_#000] sm:h-48 sm:w-48"
      animate={{ y: [0, -16, 0], rotate: [-4, 4, -4] }}
      transition={loop(4)}
    />
  </div>
  );
};

const Football = () => (
  <motion.svg viewBox="0 0 100 100" className="h-full w-full" animate={{ y: [0, -22, 0], rotate: [0, 180, 360] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
    <circle cx="50" cy="50" r="42" fill="hsl(40 12% 90%)" stroke="#090909" strokeWidth="4" />
    <polygon points="50,32 67,45 60,65 40,65 33,45" fill="#090909" />
    <path d="M50 32V9M67 45l21-8M60 65l13 20M40 65L27 85M33 45l-21-8" stroke="#090909" strokeWidth="4" />
  </motion.svg>
);

const Music = () => {
  const reduce = useReducedMotion();
  return (
  <div className="relative grid h-full w-full place-items-center">
    <Headphones className="h-4/5 w-4/5" />
    <div className="absolute bottom-2 flex h-8 items-end gap-1">
      {[0, 1, 2, 3].map((i) => (
        <motion.span key={i} className="w-2 bg-current" animate={reduce ? { height: 18 } : { height: [6, 30, 12, 24, 6] }} transition={loop(1.2, i * 0.18)} />
      ))}
    </div>
  </div>
  );
};

/** One animated picture per interest, in the order used by the Beyond section. */
export const interestArt = [
  <Football key="f" />,
  <Music key="m" />,
  <motion.div key="t" className="h-full w-full" animate={{ scale: [1, 1.18, 1] }} transition={loop(1.8)}>
    <Cpu className="h-full w-full" />
  </motion.div>,
  <motion.div key="l" className="h-full w-full" animate={{ rotateY: [0, 180, 360] }} transition={loop(4)}>
    <BookOpen className="h-full w-full" />
  </motion.div>,
  <div key="s" className="relative h-full w-full">
    <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-primary/40" animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}>
      <polygon points={STAR_POINTS} fill="currentColor" />
    </motion.svg>
    <motion.div className="relative h-full w-full p-3" animate={{ x: [-6, 8, -6], y: [6, -10, 6] }} transition={loop(2.4)}>
      <Rocket className="h-full w-full" />
    </motion.div>
  </div>,
];
