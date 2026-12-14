import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { CASE_STUDIES, type CaseCategory, type CaseStudy } from '../data/bigstepData';
import { refreshScrollLayout } from '../hooks/useMintScrollChoreography';
import { MintButton, Reveal, SheetSection } from './MintPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const FILTER_OPTIONS: { id: CaseCategory; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'agents', label: 'AI Agents & Workflows' },
  { id: 'data', label: 'Data & Document AI' },
  { id: 'platform', label: 'Enterprise Platforms' },
];

function TiltSchematicPreview({ study }: { study: CaseStudy }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, dx: 0, dy: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({
      rx: -ny * 6,
      ry: nx * 7,
      dx: -nx * 14,
      dy: -ny * 10,
      active: true,
    });
  };

  return (
    <div
      data-cursor="View"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, dx: 0, dy: 0, active: false })}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.01)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)',
      }}
      className="relative rounded-[20px] bg-[#0B0E11] text-white p-7 md:p-9 aspect-[16/10] flex flex-col justify-between overflow-hidden transition-transform duration-300 ease-out border border-black/10 group-hover:border-[#3FC7F3]/60"
    >
      {/* Subtle architectural photo backdrop that illuminates on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 group-hover:opacity-85 group-focus-within:opacity-85 transition-opacity duration-500 ease-out"
      >
        <img
          src={study.previewImage}
          alt={study.title}
          referrerPolicy="no-referrer"
          style={{
            transform: `translate3d(${(tilt.dx * 0.45).toFixed(1)}px, ${(tilt.dy * 0.45).toFixed(1)}px, 0) scale(${tilt.active ? 1.06 : 1.02})`,
          }}
          className="w-full h-full object-cover transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E11]/90 via-[#0B0E11]/45 to-[#0B0E11]/35" />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 font-label text-xs text-[#c8d0cd]">
        <span>{study.previewDiscipline}</span>
        <span className="text-[#3FC7F3] opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-300">
          View →
        </span>
      </div>

      <div
        style={{ transform: `translate3d(${tilt.dx.toFixed(1)}px, ${tilt.dy.toFixed(1)}px, 0)` }}
        className="relative z-10 transition-transform duration-200 ease-out pt-6 drop-shadow-[0_2px_12px_rgba(11,14,17,0.9)]"
      >
        <div className="font-headline text-[clamp(2.4rem,3.8vw,3.6rem)] leading-none font-normal text-[#3FC7F3] tabular-nums">
          {study.metricValue}
        </div>
        <div className="font-body text-sm text-white/90 mt-1.5">{study.metricLabel}</div>
      </div>
    </div>
  );
}

export function CaseStudiesSection({ onSelectCaseStudy }: CaseStudiesSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<CaseCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredStudies =
    selectedFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selectedFilter);

  const visibleStudies =
    selectedFilter === 'all' && !showAll ? filteredStudies.slice(0, 4) : filteredStudies;

  useEffect(() => {
    refreshScrollLayout(380);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const staggered = gsap.utils.toArray<HTMLElement>('.case-stagger-col', grid);
        staggered.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 56 },
            {
              y: -56,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            },
          );
        });
      });
    }, grid);

    return () => ctx.revert();
  }, [selectedFilter, showAll]);

  return (
    <SheetSection id="outcomes" tone="white">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-16 md:gap-20">
        {/* Header Row */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs tracking-[0.12em] text-[#525d59]">Selected Work</p>
            <h2 className="font-headline text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.98] tracking-[-0.05em] font-normal text-[#0B0E11] text-balance">
              Make it <span className="text-[#087EA6]">measurable</span>
              <span className="mint-dot">.</span>
            </h2>
          </div>
          <p className="font-body text-[#525d59] max-w-[34ch]">
            Production AI systems and platforms shipped for global teams.
          </p>
        </Reveal>

        {/* Minimal Editorial Underline Filter Tabs */}
        <Reveal delay={0.05}>
          <div
            className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-black/12"
            role="group"
            aria-label="Filter case studies by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedFilter(option.id);
                    if (option.id !== 'all') setShowAll(true);
                  }}
                  className={`relative pb-3.5 font-body text-sm whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#066788] cursor-pointer ${
                    isActive
                      ? 'font-semibold text-[#0B0E11]'
                      : 'font-normal text-[#636E75] hover:text-[#0B0E11]'
                  }`}
                >
                  {option.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-[#0B0E11]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mint-Style 2-Column Editorial Work Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-20 md:gap-y-24">
          {visibleStudies.map((study, idx) => (
            <div
              key={study.id}
              className={idx % 2 === 1 ? 'case-stagger-col md:mt-16' : ''}
            >
              <motion.article
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: (idx % 2) * 0.08 }}
                className="group flex flex-col gap-4"
              >
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(study)}
                  aria-label={`Read Case Study: ${study.title}`}
                  className="text-left flex flex-col gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#066788] rounded-[20px]"
                >
                  <TiltSchematicPreview study={study} />

                  <div className="flex items-baseline justify-between gap-4 pt-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-label text-xs text-[#66716d] tabular-nums">{study.number}</span>
                      <h3 className="font-headline text-xl md:text-2xl font-normal tracking-tight text-[#0B0E11] group-hover:text-[#087EA6] transition-colors">
                        {study.title}
                      </h3>
                    </div>
                    <span className="font-label text-xs text-[#636E75] shrink-0">{study.regionLabel}</span>
                  </div>

                  <p className="font-body text-sm text-[#525d59] max-w-[46ch]">{study.summary}</p>
                </button>
              </motion.article>
            </div>
          ))}
        </div>

        <Reveal className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {selectedFilter === 'all' && !showAll && filteredStudies.length > 4 && (
            <MintButton
              label="Show All 6 Case Studies"
              onClick={() => setShowAll(true)}
              variant="ghost"
            />
          )}
          <MintButton label="Discuss a Similar Project" href="#book" variant="primary" />
        </Reveal>
      </div>
    </SheetSection>
  );
}
