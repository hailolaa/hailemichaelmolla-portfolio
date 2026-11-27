import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { STAR_POINTS } from './star';

const words = ['POW!', 'ZAP!', 'BAM!', 'WHAM!', 'KAPOW!', 'BOOM!'];
type Hit = { id: number; x: number; y: number; word: string; rot: number };

/** Every click or tap pops a small comic sound effect where it landed. */
const ClickBurst = () => {
  const reduce = useReducedMotion();
  const [hits, setHits] = useState<Hit[]>([]);

  useEffect(() => {
    if (reduce) return;
    let n = 0;
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest('input, textarea, select, [data-no-burst]')) return;
      const id = ++n;
      const hit = { id, x: e.clientX, y: e.clientY, word: words[id % words.length], rot: (id % 2 ? 1 : -1) * (6 + (id % 5) * 3) };
      setHits((h) => [...h.slice(-3), hit]);
      setTimeout(() => setHits((h) => h.filter((x) => x.id !== id)), 650);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onDown);
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[130]">
      <AnimatePresence>
        {hits.map((h) => (
          <motion.div
            key={h.id}
            className="absolute grid h-24 w-24 place-items-center"
            style={{ left: h.x - 48, top: h.y - 48 }}
            initial={{ scale: 0.2, rotate: h.rot - 25, opacity: 1 }}
            animate={{ scale: 1.1, rotate: h.rot, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 15 }}
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-[3px_3px_0_#000]">
              <polygon points={STAR_POINTS} fill="hsl(46 93% 52%)" stroke="#090909" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <span className="relative font-comic text-xl leading-none tracking-wide text-[#090909]">{h.word}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ClickBurst;
