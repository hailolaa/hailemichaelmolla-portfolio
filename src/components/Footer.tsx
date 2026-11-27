import { site } from '@/data/site';
import { useGoToSection } from '@/components/Navbar';

const Footer = () => {
  const go = useGoToSection();
  return (
    <footer className="overflow-hidden border-t-[3px] border-paper">
      <div className="wrap flex flex-col justify-between gap-6 py-8 font-display text-sm font-semibold uppercase tracking-[0.12em] sm:flex-row sm:items-center">
        <span className="text-mute">
          © {new Date().getFullYear()} {site.name}
        </span>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="u-link hover:text-primary">GitHub</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="u-link hover:text-primary">LinkedIn</a></li>
          <li><a href={`mailto:${site.email}`} className="u-link hover:text-primary">Email</a></li>
          <li><button onClick={() => go('home')} className="u-link hover:text-primary">Back to cover ↑</button></li>
        </ul>
      </div>
      <p aria-hidden className="ink-title select-none pb-4 text-center text-[clamp(3rem,min(12vw,22svh),9rem)]">
        The end<em>?</em>
      </p>
    </footer>
  );
};

export default Footer;
