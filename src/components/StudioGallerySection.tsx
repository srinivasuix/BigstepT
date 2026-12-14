import { useEffect, useRef, useState } from 'react';
import { STUDIO_GALLERY_ITEMS } from '../data/bigstepData';
import { Reveal, SheetSection } from './MintPrimitives';

// Duplicate items to form a seamless 14-slot loop so outer slots never jump
const LOOP_ITEMS = [
  ...STUDIO_GALLERY_ITEMS.map((item, idx) => ({ ...item, key: `${item.id}-a-${idx}` })),
  ...STUDIO_GALLERY_ITEMS.map((item, idx) => ({ ...item, key: `${item.id}-b-${idx}` })),
];

const TOTAL = LOOP_ITEMS.length;

function wrapOffset(i: number, pos: number, n: number): number {
  const half = n / 2;
  return ((((i - pos + half) % n) + n) % n) - half;
}

export function StudioGallerySection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [stageWidth, setStageWidth] = useState(1200);
  const [activeSlide, setActiveSlide] = useState(0);

  const stateRef = useRef({
    pos: 0,
    target: 0,
    vel: 0,
    dragging: false,
    hovered: false,
    dragStartX: 0,
    dragStartPos: 0,
    lastX: 0,
    lastTime: 0,
    movedPx: 0,
    visible: true,
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? window.innerWidth;
      setStageWidth(w);
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.visible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastNow = performance.now();
    let lastReportedIndex = 0;

    const cardWidth = Math.max(240, Math.min(470, stageWidth * (stageWidth < 640 ? 0.68 : 0.31)));
    const radius = cardWidth * 2.02;
    const angleStep = 0.47;

    const updateTransforms = () => {
      const s = stateRef.current;
      for (let i = 0; i < TOTAL; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const d = wrapOffset(i, s.pos, TOTAL);
        const absD = Math.abs(d);

        if (absD > 3.65) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.transform = 'translate3d(-50%, -50%, -900px) scale(0.5)';
          el.style.zIndex = '0';
          continue;
        }

        const theta = d * angleStep;
        const tx = Math.sin(theta) * radius;
        const tz = (Math.cos(theta) - 1) * radius * 0.92;
        const ry = -theta * (180 / Math.PI) * 0.96;
        const scale = Math.max(0.58, 1 - absD * 0.095);
        const opacity = Math.max(0, Math.min(1, 1 - Math.pow(absD / 3.35, 1.55)));
        const zIndex = Math.round(100 - absD * 12);

        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
        el.style.zIndex = String(zIndex);
        el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), -50%, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const s = stateRef.current;

      if (s.visible) {
        if (!s.dragging) {
          if (!reduced.matches && !s.hovered && Math.abs(s.target - s.pos) < 0.08 && Math.abs(s.vel) < 0.08) {
            // Subtle idle drift along the curved 3D ring
            s.target += dt * 0.14;
            s.pos = s.target;
          } else if (reduced.matches) {
            s.pos = s.target;
            s.vel = 0;
          } else {
            const omega = 10.5;
            const a = (s.target - s.pos) * omega * omega - s.vel * 2 * omega;
            s.vel += a * dt;
            s.pos += s.vel * dt;
          }
        }

        const currentIdx = ((Math.round(s.pos) % STUDIO_GALLERY_ITEMS.length) + STUDIO_GALLERY_ITEMS.length) % STUDIO_GALLERY_ITEMS.length;
        if (currentIdx !== lastReportedIndex) {
          lastReportedIndex = currentIdx;
          setActiveSlide(currentIdx);
        }

        updateTransforms();
      }

      rafId = requestAnimationFrame(tick);
    };

    updateTransforms();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [stageWidth]);

  const cardWidth = Math.max(240, Math.min(470, stageWidth * (stageWidth < 640 ? 0.68 : 0.31)));
  const dragStepPx = Math.max(180, cardWidth * 0.85);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const s = stateRef.current;
    s.dragging = true;
    s.dragStartX = e.clientX;
    s.lastX = e.clientX;
    s.dragStartPos = s.pos;
    s.lastTime = e.timeStamp;
    s.vel = 0;
    s.movedPx = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.dragStartX;
    s.movedPx = Math.max(s.movedPx, Math.abs(dx));
    const dt = Math.max(1, e.timeStamp - s.lastTime) / 1000;
    const instantVel = -(e.clientX - s.lastX) / dragStepPx / dt;
    s.vel = s.vel * 0.55 + instantVel * 0.45;
    s.pos = s.dragStartPos - dx / dragStepPx;
    s.target = s.pos;
    s.lastX = e.clientX;
    s.lastTime = e.timeStamp;
  };

  const handlePointerUp = () => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    const throwOffset = Math.max(-2.5, Math.min(2.5, s.vel * 0.16));
    s.target = Math.round(s.pos + throwOffset);
  };

  const focusCard = (loopIndex: number) => {
    const s = stateRef.current;
    if (s.movedPx > 8) return;
    const delta = wrapOffset(loopIndex, s.pos, TOTAL);
    s.target = Math.round(s.pos + delta);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stateRef.current.target = Math.round(stateRef.current.target) + 1;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stateRef.current.target = Math.round(stateRef.current.target) - 1;
    }
  };

  return (
    <SheetSection id="studios" tone="white" className="section-pad overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-[var(--gutter)] text-center">
        <Reveal className="flex flex-col items-center gap-3.5 max-w-[44rem] mx-auto">
          <p className="font-label text-xs tracking-[0.14em] uppercase text-[#636E75]">
            Engineering Studios
          </p>
          <h2 className="font-headline text-[clamp(2.1rem,4.3vw,4.15rem)] leading-[1.03] tracking-[-0.045em] font-semibold text-[#0B0E11] text-balance">
            180+ full-time engineers,
            <span className="block font-medium text-[#636E75]">
              zero freelancers<span className="mint-dot">.</span>
            </span>
          </h2>
          <p className="font-body text-sm md:text-base text-[#4E585E] max-w-[48ch] text-pretty leading-relaxed">
            Founded in 2008 across Gurugram, Bengaluru, and Austin—dedicated engineering studios built for stability, security, and long-term codebase stewardship.
          </p>
        </Reveal>
      </div>

      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Engineering studios gallery, slide ${activeSlide + 1} of ${STUDIO_GALLERY_ITEMS.length}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={() => {
          stateRef.current.hovered = true;
        }}
        onPointerLeave={() => {
          stateRef.current.hovered = false;
        }}
        onKeyDown={handleKeyDown}
        className="relative w-full h-[clamp(300px,42vw,470px)] mt-10 md:mt-14 select-none touch-pan-y cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-[#087EA6]/40"
        style={{ perspective: '1350px', transformStyle: 'preserve-3d' }}
      >
        {LOOP_ITEMS.map((item, i) => (
          <button
            key={item.key}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            type="button"
            tabIndex={-1}
            aria-label={item.caption}
            onClick={() => focusCard(i)}
            className="absolute left-1/2 top-1/2 aspect-[4/3] rounded-[20px] overflow-hidden border border-[#0B0E11]/10 bg-[#F2F5F7] shadow-[0_28px_60px_-20px_rgba(11,14,17,0.22)] will-change-transform focus:outline-none"
            style={{
              width: `${cardWidth}px`,
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
            }}
          >
            <img
              src={item.src}
              alt={item.alt}
              draggable={false}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover pointer-events-none select-none"
              style={{ objectPosition: item.objectPosition ?? 'center center' }}
            />
          </button>
        ))}

        {/* Soft edge fade into the white sheet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[12%] md:w-[16%] z-[150] bg-gradient-to-r from-white via-white/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[12%] md:w-[16%] z-[150] bg-gradient-to-l from-white via-white/75 to-transparent"
        />
      </div>
    </SheetSection>
  );
}

