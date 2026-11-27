/** Tilted ticker tape used as a section divider. Decorative only. */
const Strip = ({ words, tone = 'yellow', reverse = false, tilt = -1.2 }: { words: string[]; tone?: 'yellow' | 'bone'; reverse?: boolean; tilt?: number }) => (
  <div aria-hidden className="relative z-10 py-6">
    <div
      className={`overflow-hidden border-y-[3px] border-background py-2.5 text-background shadow-[0_0_0_3px_hsl(var(--paper))] ${tone === 'yellow' ? 'bg-primary' : 'bg-paper'}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className={`flex w-max ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {[0, 1].map((copy) =>
          [...words, ...words, ...words].map((w, i) => (
            <span key={`${copy}-${i}`} className="whitespace-nowrap pr-8 font-comic text-2xl uppercase tracking-wider sm:text-3xl">
              {w} <span className="mx-2">✦</span>
            </span>
          )),
        )}
      </div>
    </div>
  </div>
);

export default Strip;
