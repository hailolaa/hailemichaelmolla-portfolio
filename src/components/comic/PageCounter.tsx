import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const pages = ['home', 'work', 'about', 'capabilities', 'journey', 'beyond', 'contact'];

/** Fixed "PAGE 03 / 07" tag whose number flips as you read down the page. */
const PageCounter = () => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    const els = pages.map((id) => document.getElementById(id));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setPage(pages.indexOf(e.target.id) + 1);
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none fixed bottom-4 left-4 z-40 hidden items-center gap-2 transition-opacity duration-300 md:flex ${page === 1 ? 'opacity-0' : 'opacity-100'}`}>
      <span className="caption !text-xs" style={{ transform: 'rotate(-3deg)' }}>
        Page
        <span className="relative ml-2 inline-block h-[1.1em] w-[1.4em] overflow-hidden align-bottom">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={page}
              className="absolute inset-0 text-center"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            >
              0{page}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="opacity-60"> / 0{pages.length}</span>
      </span>
    </div>
  );
};

export default PageCounter;
