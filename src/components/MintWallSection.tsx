import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { TELEMETRY_STATS } from '../data/bigstepData';
import { AnimatedCounter, MintButton, Reveal, SheetSection } from './MintPrimitives';

type WallCard =
  | { type: 'image'; src: string; alt: string }
  | { type: 'metric'; metric: string; label: string };

const COL_1_CARDS: WallCard[] = [
  {
    type: 'image',
    src: '/src/assets/images/team_engineers_group_1796316366705.jpg',
    alt: 'BigStep engineering hub collaboration',
  },
  {
    type: 'metric',
    metric: '80%',
    label: 'Less manual lease entry · Document AI',
  },
  {
    type: 'metric',
    metric: '5x',
    label: 'Faster creator campaign setup · WondrAgents',
  },
  {
    type: 'image',
    src: '/src/assets/images/insight_laptop_analytics_1796316366377.jpg',
    alt: 'Production AI evaluation dashboard',
  },
];

const COL_2_CARDS: WallCard[] = [
  {
    type: 'metric',
    metric: '300M+',
    label: 'Sq. Ft. powered by VTS Rise platform',
  },
  {
    type: 'image',
    src: '/src/assets/images/insight_laptop_analytics_1796316366377.jpg',
    alt: 'Production AI evaluation dashboard',
  },
  {
    type: 'metric',
    metric: '3x',
    label: 'Faster construction quotes · JSW BuildAssist',
  },
  {
    type: 'metric',
    metric: '92%',
    label: 'Daily tenant adoption across PropTech towers',
  },
];

const COL_3_CARDS: WallCard[] = [
  {
    type: 'image',
    src: '/src/assets/images/insight_office_corridor_1796316367682.jpg',
    alt: 'Private VPC cloud infrastructure',
  },
  {
    type: 'metric',
    metric: '< 2 sec',
    label: 'Real-time 5-step LangGraph targeting',
  },
  {
    type: 'metric',
    metric: '65%',
    label: 'Less manual QA review · Agentic Ops',
  },
  {
    type: 'image',
    src: '/src/assets/images/team_engineers_group_1796316366705.jpg',
    alt: 'Dedicated full-time product engineering pods',
  },
];

function renderCard(item: WallCard, key: string) {
  if (item.type === 'image') {
    return (
      <img
        key={key}
        src={item.src}
        alt={item.alt}
        referrerPolicy="no-referrer"
        className="w-full h-44 object-cover rounded-[14px] shrink-0"
      />
    );
  }
  return (
    <div
      key={key}
      className="rounded-[14px] bg-[#0B0E11] text-white p-3.5 sm:p-5 flex flex-col justify-between h-36 sm:h-40 shrink-0"
    >
      <span className="font-headline text-xl sm:text-2xl md:text-3xl text-[#3FC7F3] tabular-nums">
        {item.metric}
      </span>
      <span className="font-body text-[11px] sm:text-xs text-[#a6b0ac] leading-snug">{item.label}</span>
    </div>
  );
}

export function MintWallSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const col1Y = useTransform(smooth, [0, 1], ['8%', '-18%']);
  const col2Y = useTransform(smooth, [0, 1], ['-18%', '8%']);
  const col3Y = useTransform(smooth, [0, 1], ['12%', '-16%']);

  return (
    <SheetSection tone="mint" className="overflow-hidden">
      <div ref={sectionRef} className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <Reveal className="lg:col-span-5 relative z-10 flex flex-col items-start gap-6">
            <p className="font-label text-xs tracking-[0.12em] text-[#083444]">Proven in Production</p>
            <h2 className="font-headline text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.98] tracking-[-0.05em] font-normal text-[#0B0E11] text-balance">
              18+ years shipping software that stays in production<span className="mint-dot">.</span>
            </h2>
            <p className="font-body text-base md:text-lg text-[#083444] max-w-[36ch] text-pretty">
              Every line of code, model pipeline, and cloud account lives inside your organization with 95% client
              retention across 700+ launches.
            </p>
            <MintButton label="See Case Studies" href="#outcomes" variant="primary" />
          </Reveal>

          {/* Right Tilted 3-Column Parallax Wall */}
          <div className="lg:col-span-7 relative h-[420px] md:h-[500px] overflow-hidden rounded-[22px]">
            <div className="grid grid-cols-3 gap-3 md:gap-4 transform rotate-[6deg] -skew-x-[4deg] scale-110 -my-12">
              <motion.div style={{ y: col1Y }} className="flex flex-col gap-3 md:gap-4">
                {COL_1_CARDS.map((item, i) => renderCard(item, `c1-${i}`))}
              </motion.div>

              <motion.div style={{ y: col2Y }} className="flex flex-col gap-3 md:gap-4">
                {COL_2_CARDS.map((item, i) => renderCard(item, `c2-${i}`))}
              </motion.div>

              <motion.div style={{ y: col3Y }} className="flex flex-col gap-3 md:gap-4">
                {COL_3_CARDS.map((item, i) => renderCard(item, `c3-${i}`))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* 4-Column BigTrack Record Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-black/25 pt-6 gap-y-8">
          {TELEMETRY_STATS.map((stat, idx) => (
            <Reveal
              key={stat.index}
              delay={idx * 0.06}
              className={`flex flex-col gap-2 pr-6 ${
                idx > 0 ? 'lg:pl-6 lg:border-l lg:border-black/15' : ''
              }`}
            >
              <span className="font-label text-xs text-[#083444] tabular-nums">{stat.index}</span>
              <span className="font-headline text-[clamp(2.8rem,4.8vw,5.4rem)] leading-none tracking-[-0.06em] font-normal text-[#0B0E11] tabular-nums">
                <AnimatedCounter value={stat.num} suffix={stat.suffix} duration={1.3} />
              </span>
              <p className="font-body text-sm text-[#083444]">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </SheetSection>
  );
}
