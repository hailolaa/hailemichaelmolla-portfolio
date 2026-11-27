import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/comic/Logo';

const links = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

/** Scrolls to a homepage section, navigating home first when on another route. */
export const useGoToSection = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (id: string) => {
    if (pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { pathname } = useLocation();
  const go = useGoToSection();

  // Highlight the section currently in view (homepage only)
  useEffect(() => {
    if (pathname !== '/') {
      setActive('');
      return;
    }
    const sections = ['work', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const onNav = (id: string) => {
    setOpen(false);
    go(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-paper bg-background">
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-primary">
          <Logo className="h-9 w-9" />
          <span className="font-comic text-3xl leading-none tracking-wider">DEV AURA</span>
        </Link>

        <ul className="hidden items-center gap-3 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => onNav(l.id)}
                aria-current={active === l.id ? 'true' : undefined}
                className={`px-3 py-1.5 font-display text-sm font-semibold uppercase tracking-[0.1em] transition-colors ${
                  active === l.id ? '-rotate-2 bg-primary text-background' : 'text-paper hover:text-primary'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <span className="caption hidden !text-[11px] sm:inline-block" style={{ transform: 'rotate(1.5deg)' }}>
            <span className="relative mr-2 inline-flex h-2 w-2 align-middle">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-background" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-background" />
            </span>
            Open for work
          </span>
          <button
            className="-mr-2 p-2 text-paper md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: 'calc(100dvh - 4rem)' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="halftone-y overflow-hidden border-t-[3px] border-paper bg-background md:hidden"
          >
            <ul className="wrap flex h-full flex-col justify-center gap-5 pb-20">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, scale: 1.3, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 1.5 : -1.5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 + i * 0.07 }}
                >
                  <button
                    onClick={() => onNav(l.id)}
                    className="panel panel-yellow w-full px-5 py-4 text-left font-comic text-5xl uppercase tracking-wide"
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}
              <li className="mt-4">
                <span className="caption">Open for work</span>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
