import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { projects } from '@/data/projects';

const frames = projects.flatMap((p) => p.gallery.map((s) => ({ ...s, slug: p.slug })));

const Row = ({ items, x }: { items: typeof frames; x: MotionValue<string> }) => (
  <motion.div className="flex w-max gap-4" style={{ x }}>
    {[...items, ...items, ...items].map((f, i) => (
      <Link
        key={`${f.src}-${i}`}
        to={`/work/${f.slug}`}
        tabIndex={-1}
        className="halftone relative block h-[clamp(8rem,28svh,15rem)] shrink-0 overflow-hidden border-[3px] border-paper shadow-[6px_6px_0_hsl(var(--primary))] transition-transform duration-300 [aspect-ratio:4/3] odd:rotate-1 even:-rotate-1 hover:z-10 hover:rotate-0 hover:scale-110"
      >
        <img src={f.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </Link>
    ))}
  </motion.div>
);

/** Two strips of project pictures that slide in opposite directions as you scroll. Decorative. */
const Reel = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const left = useTransform(p, [0, 1], reduce ? ['-10%', '-10%'] : ['-4%', '-34%']);
  const right = useTransform(p, [0, 1], reduce ? ['-20%', '-20%'] : ['-36%', '-6%']);
  const half = Math.ceil(frames.length / 2);

  return (
    <div ref={ref} aria-hidden className="relative -rotate-2 space-y-4 py-10">
      <Row items={frames.slice(0, half)} x={left} />
      <Row items={frames.slice(half)} x={right} />
    </div>
  );
};

export default Reel;
