import { Burst, Chapter, Panel } from '@/components/comic/Comic';
import { beyond } from '@/data/site';

const sound = ['GOAL!', '♪ BOOM!', 'BZZT!', 'AHA!', 'TINKER!'];
const words = ['Football', 'Music', 'Technology', 'Learning', 'Side projects', 'New ideas'];

const BeyondCode = () => (
  <section id="beyond" className="section overflow-hidden">
    <div className="wrap">
      <Chapter chapter="Chapter 05" label="Off the clock" lines={['Away from', 'the keyboard.']} className="mb-14 sm:mb-20" />

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {beyond.map((b, i) => (
          <Panel
            as="li"
            key={b.title}
            delay={i * 0.07}
            rotate={i % 2 ? 0.7 : -0.7}
            tone={i === 1 ? 'yellow' : 'dark'}
            halftone={i === 3}
            className={`relative p-6 pt-24 sm:p-7 sm:pt-28 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
          >
            <Burst
              className="absolute -top-6 left-4 h-28 w-28 text-xl sm:h-32 sm:w-32 sm:text-2xl"
              rotate={i % 2 ? 8 : -8}
              tone={i === 1 ? 'bone' : 'yellow'}
            >
              {sound[i]}
            </Burst>
            <h3 className={`relative z-10 font-comic text-3xl uppercase tracking-wide ${i === 1 ? '' : 'text-primary'}`}>{b.title}</h3>
            <p className={`relative z-10 mt-2 text-sm leading-relaxed ${i === 1 ? '' : 'text-paper/85'}`}>{b.body}</p>
          </Panel>
        ))}
      </ul>
    </div>

    {/* Ticker of interests */}
    <div aria-hidden className="mt-20 overflow-hidden border-y-[3px] border-paper bg-primary py-3 text-background">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) =>
          [...words, ...words].map((w, i) => (
            <span key={`${copy}-${i}`} className="whitespace-nowrap pr-8 font-comic text-3xl uppercase tracking-wide sm:text-4xl">
              {w} <span className="mx-2">✦</span>
            </span>
          )),
        )}
      </div>
    </div>
  </section>
);

export default BeyondCode;
