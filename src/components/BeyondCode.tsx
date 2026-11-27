import { Burst, Chapter, Panel } from '@/components/comic/Comic';
import { interestArt } from '@/components/comic/Art';
import { beyond } from '@/data/site';

const sound = ['GOAL!', 'BOOM!', 'BZZT!', 'AHA!', 'GO!'];

const BeyondCode = () => (
  <section id="beyond" className="section overflow-hidden">
    <div className="wrap">
      <Chapter chapter="Chapter 05" label="Off the clock" lines={['Away from', 'the keyboard.']} className="mb-14 sm:mb-20" />

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        {beyond.map((title, i) => (
          <Panel
            as="li"
            key={title}
            delay={i * 0.07}
            rotate={i % 2 ? 1.2 : -1.2}
            tone={i === 1 ? 'yellow' : 'dark'}
            halftone={i === 3}
            className={`relative flex flex-col items-center gap-5 p-5 pt-12 sm:p-7 sm:pt-14 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'col-span-2' : ''}`}
          >
            <Burst className="absolute -top-6 left-1 z-10 h-20 w-20 text-base sm:h-24 sm:w-24 sm:text-xl" rotate={i % 2 ? 10 : -10} tone={i === 1 ? 'bone' : 'yellow'}>
              {sound[i]}
            </Burst>
            <div aria-hidden className={`relative z-10 h-24 w-24 sm:h-32 sm:w-32 ${i === 1 ? 'text-background' : 'text-primary'}`}>
              {interestArt[i]}
            </div>
            <h3 className="relative z-10 text-center font-comic text-2xl uppercase tracking-wide sm:text-3xl">{title}</h3>
          </Panel>
        ))}
      </ul>
    </div>
  </section>
);

export default BeyondCode;
