import { STAR_POINTS } from './star';

/** DEV AURA mark: a yellow comic starburst with an inked centre. */
const Logo = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
    <polygon points={STAR_POINTS} fill="hsl(46 93% 52%)" stroke="hsl(40 12% 90%)" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="50" cy="50" r="13" fill="#090909" />
  </svg>
);

export default Logo;
