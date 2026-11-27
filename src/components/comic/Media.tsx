import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

export type Shot = { src: string; alt: string };

/** Image that is uncovered by a yellow comic wipe while it zooms back into place. */
export const ComicImage = ({ src, alt, className = '', delay = 0 }: Shot & { className?: string; delay?: number }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`group/img relative overflow-hidden bg-surface ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-500 group-hover/img:saturate-150"
        variants={{ hidden: { scale: 1.45 }, show: { scale: 1 } }}
        whileHover={reduce ? undefined : { scale: 1.1 }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      {!reduce && (
        <motion.span
          aria-hidden
          className="halftone pointer-events-none absolute inset-0 bg-primary"
          style={{ position: 'absolute' }}
          variants={{ hidden: { x: '0%' }, show: { x: '105%' } }}
          transition={{ duration: 0.75, delay: delay + 0.1, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </motion.div>
  );
};

/** Cycles through shots with a diagonal page-wipe. Only runs while on screen; static under reduced motion. */
export const Slideshow = ({ shots, className = '', interval = 3200, dots = true }: { shots: Shot[]; className?: string; interval?: number; dots?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!inView || reduce || shots.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % shots.length), interval);
    return () => clearInterval(id);
  }, [inView, reduce, shots.length, interval]);

  const shot = shots[i % shots.length];

  return (
    <div ref={ref} className={`isolate overflow-hidden bg-surface ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={shot.src}
          className="absolute inset-0"
          initial={{ clipPath: 'polygon(100% 0, 130% 0, 100% 100%, 100% 100%)', zIndex: 1 }}
          animate={{ clipPath: 'polygon(-30% 0, 130% 0, 100% 100%, -60% 100%)', zIndex: 1 }}
          exit={{ zIndex: 0, opacity: 0.99 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            initial={reduce ? false : { scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: interval / 1000 + 0.8, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>
      {dots && shots.length > 1 && (
        <div aria-hidden className="absolute bottom-3 left-3 z-10 flex gap-1.5">
          {shots.map((s, n) => (
            <span key={s.src} className={`h-2.5 border-2 border-background transition-all duration-300 ${n === i ? 'w-8 bg-primary' : 'w-2.5 bg-paper'}`} />
          ))}
        </div>
      )}
    </div>
  );
};
