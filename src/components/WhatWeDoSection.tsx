import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PRACTICE_COLUMNS, type PracticeColumn } from '../data/bigstepData';
import { MintArrowIcon, MintButton, Reveal, SheetSection } from './MintPrimitives';

interface WhatWeDoSectionProps {
  onSelectPractice: (practice: PracticeColumn) => void;
}

export function WhatWeDoSection({ onSelectPractice }: WhatWeDoSectionProps) {
  const [hoveredPractice, setHoveredPractice] = useState<PracticeColumn | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const coordsRef = useRef({ fx: -999, fy: -999, tx: -999, ty: -999, raf: 0 });

  useEffect(() => {
    const coords = coordsRef.current;
    return () => {
      if (coords.raf) cancelAnimationFrame(coords.raf);
    };
  }, []);

  const updateFloatPos = () => {
    const el = floatRef.current;
    if (!el) return;
    const c = coordsRef.current;
    c.fx += (c.tx - c.fx) * 0.14;
    c.fy += (c.ty - c.fy) * 0.14;
    el.style.left = `${c.fx}px`;
    el.style.top = `${c.fy}px`;
    const tilt = Math.max(-10, Math.min(10, (c.tx - c.fx) * 0.06));
    el.style.setProperty('--tilt', `${tilt.toFixed(2)}deg`);

    if (Math.abs(c.tx - c.fx) + Math.abs(c.ty - c.fy) > 0.25) {
      c.raf = requestAnimationFrame(updateFloatPos);
    } else {
      c.raf = 0;
    }
  };

  const handleRowEnter = (col: PracticeColumn, e: React.MouseEvent<HTMLButtonElement>) => {
    setHoveredPractice(col);
    const c = coordsRef.current;
    const el = floatRef.current;
    if (!hoveredPractice || c.fx < 0) {
      c.fx = e.clientX;
      c.fy = e.clientY;
      if (el) {
        el.style.left = `${e.clientX}px`;
        el.style.top = `${e.clientY}px`;
      }
    }
    c.tx = e.clientX;
    c.ty = e.clientY;
    if (!c.raf) c.raf = requestAnimationFrame(updateFloatPos);
  };

  const handleRowMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const c = coordsRef.current;
    c.tx = e.clientX;
    c.ty = e.clientY;
    if (!c.raf) c.raf = requestAnimationFrame(updateFloatPos);
  };

  const handleListLeave = () => {
    setHoveredPractice(null);
    if (coordsRef.current.raf) {
      cancelAnimationFrame(coordsRef.current.raf);
      coordsRef.current.raf = 0;
    }
  };

  const floatBox = (
    <div
      ref={floatRef}
      aria-hidden="true"
      className={`svc-float-box hidden lg:block bg-[#101215] overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75)] border border-white/10 ${
        hoveredPractice ? 'is-on' : ''
      }`}
    >
      {hoveredPractice && (
        <div className="relative w-full h-full">
          <img
            src={hoveredPractice.previewImage}
            alt={hoveredPractice.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E11] via-[#0B0E11]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-1">
            <span className="font-label text-[11px] text-[#3FC7F3]">
              {hoveredPractice.number} · {hoveredPractice.typicalTimeline}
            </span>
            <span className="font-headline text-lg leading-tight text-white">
              {hoveredPractice.title}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <SheetSection id="practices" tone="ink">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-16 md:gap-20">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs tracking-[0.12em] text-[#A3A7AC]">Our Expertise</p>
            <h2 className="font-headline text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.98] tracking-[-0.05em] font-normal text-white text-balance">
              Everything from idea to scale<span className="mint-dot">.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-5">
            <p className="font-body text-[#A3A7AC] max-w-[34ch] md:text-right">
              AI workflows, reliable software, private cloud, and dedicated pods.
            </p>
            <MintButton label="See Fixed Sprints" href="#sprints" variant="ghost" size="sm" />
          </div>
        </Reveal>

        {/* Mint-Style Full-Bleed Cyan Wipe Interactive Service Rows */}
        <div className="border-t border-white/15">
          <div onMouseLeave={handleListLeave} className="divide-y divide-white/15 border-b border-white/15">
            {PRACTICE_COLUMNS.map((col, idx) => (
              <Reveal key={col.id} delay={idx * 0.05} y={20}>
                <button
                  type="button"
                  onClick={() => onSelectPractice(col)}
                  onMouseEnter={(e) => handleRowEnter(col, e)}
                  onMouseMove={handleRowMove}
                  className="svc-row w-full text-left py-10 md:py-13 grid grid-cols-1 lg:grid-cols-[84px_1.2fr_0.9fr_56px] items-center gap-4 lg:gap-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] cursor-pointer"
                >
                  <span className="svc-row-num font-label text-sm text-[#3FC7F3] tabular-nums">
                    {col.number}
                  </span>

                  <div className="svc-row-title">
                    <h3 className="font-headline text-[clamp(1.75rem,2.8vw,3rem)] leading-[1.05] tracking-[-0.045em] font-normal">
                      {col.title}
                    </h3>
                  </div>

                  <div className="svc-row-tags font-body">
                    {col.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <span
                    aria-hidden="true"
                    className="svc-row-arrow hidden lg:inline-flex w-13 h-13 rounded-full border border-white/25 items-center justify-center text-white justify-self-end"
                  >
                    <MintArrowIcon className="w-4 h-4" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {typeof document !== 'undefined' ? createPortal(floatBox, document.body) : null}
    </SheetSection>
  );
}
