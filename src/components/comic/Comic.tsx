import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';
import { STAR_POINTS } from './star';

const spring = { type: 'spring', stiffness: 280, damping: 19 } as const;

type SlamProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  rotate?: number;
  from?: number;
  lift?: boolean;
  as?: 'div' | 'article' | 'li' | 'section' | 'span';
};

/** A panel "slams" onto the page: overshoots in scale, settles at its resting tilt. Optionally lifts on hover. */
export const Slam = ({ children, className, style, delay = 0, rotate = 0, from = 1.16, lift = false, as = 'div' }: SlamProps) => {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      style={{ ...style, rotate: reduce ? 0 : rotate }}
      initial={reduce ? false : { opacity: 0, scale: from, rotate: rotate + (rotate >= 0 ? 4 : -4), y: 30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: reduce ? 0 : rotate, y: 0 }}
      whileHover={reduce || !lift ? undefined : { y: -8, scale: 1.015, rotate: rotate * 0.3 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ ...spring, delay }}
    >
      {children}
    </Comp>
  );
};

type Tone = 'dark' | 'yellow' | 'bone';

type PanelProps = {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  rotate?: number;
  delay?: number;
  halftone?: boolean;
  hard?: boolean;
  lift?: boolean;
  as?: SlamProps['as'];
};

export const Panel = ({ children, className = '', tone = 'dark', rotate = 0, delay = 0, halftone = false, hard = false, lift = true, as }: PanelProps) => {
  const toneClass = tone === 'yellow' ? 'panel panel-yellow' : tone === 'bone' ? 'panel panel-bone' : 'panel';
  return (
    <Slam as={as} rotate={rotate} delay={delay} lift={lift} className={`${toneClass} ${halftone ? 'halftone' : ''} ${hard ? 'hard' : ''} ${className}`}>
      {children}
    </Slam>
  );
};

/** Yellow narration box, usually tilted a degree or two. */
export const Caption = ({ children, rotate = -1.5, className = '' }: { children: ReactNode; rotate?: number; className?: string }) => (
  <span className={`caption ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
    {children}
  </span>
);

export const Bubble = ({ children, className = '', right = false }: { children: ReactNode; className?: string; right?: boolean }) => (
  <div className={`bubble ${right ? 'bubble-r' : ''} ${className}`}>{children}</div>
);

/** Starburst sticker carrying a sound effect or label. */
export const Burst = ({ children, className = '', rotate = -8, tone = 'yellow' }: { children: ReactNode; className?: string; rotate?: number; tone?: 'yellow' | 'bone' }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`wobble grid place-items-center ${className.includes('absolute') ? '' : 'relative'} ${className}`}
      style={{ ['--r' as string]: `${rotate}deg`, rotate }}
      initial={reduce ? false : { scale: 0, rotate: rotate - 30 }}
      whileInView={{ scale: 1, rotate }}
      whileHover={reduce ? undefined : { scale: 1.18, rotate: rotate + 12 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.2 }}
    >
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full drop-shadow-[4px_4px_0_#000]">
        <polygon points={STAR_POINTS} fill={tone === 'yellow' ? 'hsl(46 93% 52%)' : 'hsl(40 12% 90%)'} stroke="#090909" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      <span className="relative px-3 text-center font-comic leading-none tracking-wide text-[#090909]">{children}</span>
    </motion.div>
  );
};

/** Radiating "impact" lines that pop around a freshly slammed title. */
const ImpactLines = () => {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden
      viewBox="-50 -50 100 100"
      className="pointer-events-none absolute -left-8 -top-10 h-28 w-28 text-primary sm:-left-12 sm:h-36 sm:w-36"
      initial={reduce ? false : { scale: 0, rotate: -40, opacity: 1 }}
      whileInView={{ scale: 1, rotate: 0, opacity: [1, 1, 0.35] }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: 'easeOut', times: [0, 0.4, 1] }}
    >
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 12;
        return (
          <line key={i} x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * (i % 2 ? 38 : 48)} y2={Math.sin(a) * (i % 2 ? 38 : 48)} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        );
      })}
    </motion.svg>
  );
};

type ChapterProps = { chapter: string; label: string; lines: ReactNode[]; className?: string; size?: string };

/** Chapter opener: caption box + title lines that slam in, then skew with scroll speed. */
export const Chapter = ({ chapter, label, lines, className = '', size = 'text-[clamp(2.75rem,min(7vw,13svh),5.5rem)]' }: ChapterProps) => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skewY = useTransform(velocity, [-2500, 2500], [5, -5], { clamp: true });

  return (
    <header className={`relative ${className}`}>
      <ImpactLines />
      <Slam from={1.3} rotate={-2} className="mb-6 inline-block">
        <span className="caption !text-sm sm:!text-base">
          {chapter} <span className="mx-1 opacity-50">/</span> {label}
        </span>
      </Slam>
      <motion.h2 className={`ink-title ${size}`} style={{ skewY: reduce ? 0 : skewY }}>
        {lines.map((line, i) => (
          <motion.span
            key={i}
            className="block origin-left"
            initial={reduce ? false : { opacity: 0, scale: 1.25, x: -30, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ ...spring, delay: 0.1 + i * 0.12 }}
          >
            {line}
          </motion.span>
        ))}
      </motion.h2>
    </header>
  );
};
