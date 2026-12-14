import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PROCESS_TIMELINE,
  SPRINT_PACKAGES,
  WHAT_WE_BUILD_PHRASES,
  type SprintPackage,
} from '../data/bigstepData';
import { EdgeGlowGrid, MintArrowIcon, MintButton, Reveal, SheetSection } from './MintPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ProcessAndSprintsSectionProps {
  onSelectSprint: (sprint: SprintPackage) => void;
}

function InteractiveBuildStream() {
  const containerRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const ul = containerRef.current;
    if (!ul) return;

    const items = Array.from(ul.children) as HTMLElement[];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.style.setProperty('--p', '1'));
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { '--p': 0 },
        {
          '--p': 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: {
            trigger: ul,
            start: 'top 82%',
            end: 'bottom 52%',
            scrub: true,
          },
        },
      );
    }, ul);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLUListElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ul = containerRef.current;
    if (!ul) return;
    const items = Array.from(ul.children) as HTMLElement[];
    items.forEach((el) => {
      const span = el.firstElementChild as HTMLElement | null;
      if (!span) return;
      const r = span.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const n = Math.pow(Math.max(0, 1 - Math.hypot(dx, dy) / 180), 1.5);
      span.style.setProperty('--n', n.toFixed(3));
    });
  };

  const handleMouseLeave = () => {
    const ul = containerRef.current;
    if (!ul) return;
    const items = Array.from(ul.children) as HTMLElement[];
    items.forEach((el) => {
      const span = el.firstElementChild as HTMLElement | null;
      span?.style.setProperty('--n', '0');
    });
  };

  return (
    <ul
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="build-list"
    >
      {WHAT_WE_BUILD_PHRASES.map((phrase) => (
        <li key={phrase}>
          <span>{phrase}</span>
        </li>
      ))}
    </ul>
  );
}

function ProcessTimeline() {
  const tlRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;

    const steps = Array.from(tl.querySelectorAll<HTMLElement>('.tl-step'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tl.style.setProperty('--p', '1');
      steps.forEach((s) => s.classList.add('is-on'));
      return;
    }

    const ctx = gsap.context(() => {
      const tall = () => tl.offsetHeight > window.innerHeight * 0.7;

      ScrollTrigger.create({
        trigger: tl,
        start: 'top 78%',
        end: () => (tall() ? 'bottom 60%' : 'top 28%'),
        invalidateOnRefresh: true,
        scrub: 0.5,
        animation: gsap.fromTo(
          tl,
          { '--p': 0 },
          {
            '--p': 1,
            ease: 'none',
            onUpdate() {
              const p = parseFloat(tl.style.getPropertyValue('--p')) || 0;
              const vert = steps[1] ? steps[1].offsetTop > 40 : false;
              steps.forEach((s) => {
                const threshold = vert
                  ? s.offsetTop / tl.offsetHeight
                  : s.offsetLeft / tl.offsetWidth;
                s.classList.toggle('is-on', p > 0.004 && p >= threshold - 0.004);
              });
            },
          },
        ),
      });
    }, tl);

    return () => ctx.revert();
  }, []);

  return (
    <ol ref={tlRef} className="tl">
      {PROCESS_TIMELINE.map((step) => (
        <li key={step.step} className="tl-step">
          <i aria-hidden="true" />
          <span className="font-label text-xs text-[#8b9692] tabular-nums">{step.step}</span>
          <h3 className="font-headline text-2xl md:text-[2rem] font-normal tracking-[-0.035em] text-white mt-2.5 mb-2.5">
            {step.title}
          </h3>
          <p className="font-body text-sm text-[#a6b0ac] max-w-[30ch] leading-relaxed">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function ProcessAndSprintsSection({ onSelectSprint }: ProcessAndSprintsSectionProps) {
  return (
    <SheetSection id="process" tone="ink">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-24 md:gap-32">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs tracking-[0.12em] text-[#a6b0ac]">The BigStep Method</p>
            <h2 className="font-headline text-[clamp(2.2rem,4.8vw,4.8rem)] leading-[0.96] tracking-[-0.05em] font-normal text-white">
              Design. Code.
              <br />
              Scale. Ship<span className="mint-dot">.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 max-w-sm">
            <p className="font-body text-[#a6b0ac] text-base">
              One senior engineering partner—from initial discovery to production scale.
            </p>
            <MintButton label="Plan a Project" href="#book" variant="ghost" size="sm" />
          </div>
        </Reveal>

        {/* 01 What we build */}
        <div>
          <div className="pb-3 border-b border-white/15 flex items-center gap-3 font-label text-xs">
            <span className="text-[#3FC7F3]">01</span>
            <span className="text-[#a6b0ac]">What We Build</span>
          </div>
          <InteractiveBuildStream />
        </div>

        {/* 02 Our process */}
        <div>
          <div className="pb-3 border-b border-white/15 flex items-center gap-3 font-label text-xs">
            <span className="text-[#3FC7F3]">02</span>
            <span className="text-[#a6b0ac]">Our Process</span>
          </div>
          <ProcessTimeline />
        </div>

        {/* 03 Fixed-Scope Sprints & Engagement Models */}
        <div id="sprints" className="pt-8 scroll-mt-24">
          <div className="pb-4 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3 font-label text-xs text-[#8b9692]">
              <span className="text-[#3FC7F3]">03</span>
              <span>Fixed-Scope Programmes</span>
            </div>
            <span className="font-body text-xs text-[#a6b0ac]">
              Fixed timeline, clear price, 100% code ownership.
            </span>
          </div>

          <EdgeGlowGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {SPRINT_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.06} className="h-full">
                <article
                  className={`mint-glow h-full rounded-[20px] p-8 flex flex-col justify-between gap-8 border transition-colors duration-300 ${
                    pkg.featured
                      ? 'bg-[#14232B] border-[#3FC7F3]/50'
                      : 'bg-[#11161A] border-white/15 hover:border-[#3FC7F3]/45'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2 font-label text-xs">
                      <span className="text-[#3FC7F3]">{pkg.badge}</span>
                      <span className="text-[#8b9692] tabular-nums">{pkg.duration}</span>
                    </div>

                    <h3 className="font-headline text-xl font-normal tracking-tight text-white mt-1">
                      {pkg.title}
                    </h3>

                    <div className="font-headline text-3xl font-normal text-[#3FC7F3] tabular-nums">
                      {pkg.price}
                    </div>

                    <p className="font-body text-sm text-[#a6b0ac] leading-relaxed">
                      {pkg.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => onSelectSprint(pkg)}
                      className="group w-full min-h-[40px] inline-flex items-center justify-between font-body text-sm font-medium text-white hover:text-[#3FC7F3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] rounded-sm"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <span className="w-9 h-9 rounded-full bg-white/10 text-white inline-flex items-center justify-center group-hover:bg-[#3FC7F3] group-hover:text-[#0B0E11] group-hover:-rotate-45 transition-all duration-300">
                        <MintArrowIcon className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </EdgeGlowGrid>
        </div>
      </div>
    </SheetSection>
  );
}
