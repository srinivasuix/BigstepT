'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { type ReactNode, useEffect, useRef } from 'react';

gsap.registerPlugin(useGSAP);

export type WheelPhoto = {
  src: string;
  alt: string;
  objectPosition?: string;
};

type Props = {
  items: WheelPhoto[];
  /** How far the photos travel along the curve per scroll: 1 moves them about as far as the page would have moved. */
  speed?: number;
  /** How fast the wheel turns on its own, as a share of the screen's width per second, in percent. 0 stops it. */
  drift?: number;
  /** When true, prevents page scroll over the wheel so scroll exclusively drives wheel rotation. */
  trapScroll?: boolean;
  /** What sits over the screen, like a heading at the top. The photos climb beside it on the right. */
  children?: ReactNode;
  className?: string;
};

/** One ring per layout: photo size, wheel radius and where the wheel's lowest point sits across, in units of the
 *  section's width; how many photos go round it; and the space below the lowest photo, in screen heights. */
type Ring = { show: string; size: number; radius: number; x: number; count: number; pad: number };
const RINGS: Ring[] = [
  // Phones: big photos on a wide, flat wheel centred under the text, lifted towards the middle of the tall screen.
  { show: 'block sm:hidden', size: 44, radius: 150, x: 50, count: 19, pad: 24 },
  // Tablets: a tighter wheel, low point a third of the way across, also lifted.
  { show: 'hidden sm:block lg:hidden', size: 28, radius: 120, x: 30, count: 24, pad: 22 },
  // Desktops: about a fifth of the width each, on a wheel about as wide as the screen, its lowest point a fifth of the way across.
  { show: 'hidden lg:block', size: 19.5, radius: 103, x: 20, count: 29, pad: 8 },
];

// The opening: the wheel spins in by this much while each photo opens in turn.
const SPIN = 55;

/**
 * Square photos round the rim of a huge wheel. Only the bottom of the wheel shows: the strip dips
 * on the left and climbs steeply to the right, each photo tilted to the curve. It opens by spinning in from the right
 * while each photo grows into its place and the picture inside settles, then keeps turning slowly on its own.
 */
export function PhotoWheel({ items, speed = 1, drift = 4, trapScroll = false, children, className = '' }: Props) {
  const section = useRef<HTMLDivElement>(null);
  const settings = useRef({ speed, drift });

  // The running wheel reads the latest settings without restarting.
  useEffect(() => {
    settings.current = { speed, drift };
  }, [speed, drift]);

  useGSAP(
    () => {
      const box = section.current!;
      if (!box || items.length === 0) return;

      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const wheels = gsap.utils.toArray<HTMLElement>('[data-wheel]', box).map((el) => ({
        set: gsap.quickSetter(el, 'rotation', 'deg'),
        radius: Number(el.dataset.radius),
      }));

      const travel = { now: 0, goal: 0 };
      const intro = { deg: reduced ? 0 : -SPIN };
      const render = () => {
        const W = box.clientWidth || 1;
        wheels.forEach((w) => w.set(intro.deg + (travel.now / ((w.radius / 100) * W)) * (180 / Math.PI)));
      };

      let way = 1;
      const hoveredFrames = new Set<EventTarget>();
      let drifting = false;
      let visible = false;
      let hasOpened = false;
      let pace = 0;

      let running = false;
      let then = 0;
      const tick = () => {
        const now = performance.now();
        const dt = Math.min(0.05, (now - then) / 1000);
        then = now;
        const want =
          drifting && hoveredFrames.size === 0 && !reduced
            ? (way * settings.current.drift * box.clientWidth) / 100
            : 0;
        pace += (want - pace) * (1 - Math.exp(-dt * 2.2));
        travel.goal += pace * dt;
        travel.now += (travel.goal - travel.now) * (1 - Math.exp(-dt * 5));
        if (!visible || (want === 0 && Math.abs(pace) < 0.1 && Math.abs(travel.goal - travel.now) < 0.05)) {
          if (want === 0) pace = 0;
          travel.now = travel.goal;
          gsap.ticker.remove(tick);
          running = false;
        }
        render();
      };

      const wake = () => {
        if (running || !visible) return;
        running = true;
        then = performance.now();
        gsap.ticker.add(tick);
      };

      const push = (px: number) => {
        if (px !== 0) way = Math.sign(px);
        travel.goal += px * settings.current.speed;
        if (reduced) {
          travel.now = travel.goal;
          render();
          return;
        }
        wake();
      };

      const frames = gsap.utils.toArray<HTMLElement>('[data-frame]', box);
      render();

      if (!reduced) {
        frames.forEach((frame) => {
          gsap.set(frame, { scale: 0.6, opacity: 0 });
          if (frame.firstElementChild) {
            gsap.set(frame.firstElementChild, { scale: 1.45 });
          }
        });
      }

      const playOpening = () => {
        if (hasOpened) return;
        hasOpened = true;
        if (reduced) {
          render();
          return;
        }
        gsap.to(intro, { deg: 0, duration: 2.6, ease: 'power4.out', onUpdate: render });
        gsap.delayedCall(1.4, () => {
          drifting = true;
          wake();
        });
        frames.forEach((frame) => {
          const angle = Number(frame.dataset.angle);
          const step = Number(frame.dataset.step);
          const order = Math.min(Math.max((30 - angle) / step, 0), 10);
          const delay = 0.15 + order * 0.08;
          gsap.to(frame, { scale: 1, opacity: 1, duration: 1.8, ease: 'power4.out', delay });
          if (frame.firstElementChild) {
            gsap.to(frame.firstElementChild, { scale: 1, duration: 2.4, ease: 'power4.out', delay });
          }
        });
      };

      const onWheel = (e: WheelEvent) => {
        if (trapScroll) {
          e.preventDefault();
        }
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? box.clientHeight : 1;
        push((e.deltaY + e.deltaX) * unit * (trapScroll ? 1 : 0.45));
      };

      let lastX = 0;
      let lastY = 0;
      const onTouchStart = (e: TouchEvent) => {
        lastX = e.touches[0].clientX;
        lastY = e.touches[0].clientY;
      };
      const onTouchMove = (e: TouchEvent) => {
        const t = e.touches[0];
        push((trapScroll ? lastY - t.clientY : 0) + (lastX - t.clientX));
        lastX = t.clientX;
        lastY = t.clientY;
      };

      const enter = (e: Event) => {
        if (e.currentTarget) hoveredFrames.add(e.currentTarget);
        wake();
      };
      const leave = (e: Event) => {
        if (e.currentTarget) hoveredFrames.delete(e.currentTarget);
        wake();
      };

      frames.forEach((f) => {
        f.addEventListener('pointerenter', enter);
        f.addEventListener('pointerleave', leave);
      });

      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) {
            playOpening();
            wake();
          }
        },
        { threshold: 0.08 },
      );
      io.observe(box);

      const ro = new ResizeObserver(render);
      ro.observe(box);

      box.addEventListener('wheel', onWheel, { passive: !trapScroll });
      box.addEventListener('touchstart', onTouchStart, { passive: true });
      box.addEventListener('touchmove', onTouchMove, { passive: true });

      return () => {
        gsap.ticker.remove(tick);
        io.disconnect();
        ro.disconnect();
        frames.forEach((f) => {
          f.removeEventListener('pointerenter', enter);
          f.removeEventListener('pointerleave', leave);
        });
        box.removeEventListener('wheel', onWheel);
        box.removeEventListener('touchstart', onTouchStart);
        box.removeEventListener('touchmove', onTouchMove);
      };
    },
    { scope: section, dependencies: [items.length, trapScroll], revertOnUpdate: true },
  );

  return (
    <div
      ref={section}
      className={`relative h-svh min-h-[680px] ${trapScroll ? 'touch-none' : 'touch-pan-y'} overflow-hidden [container-type:inline-size] ${className}`}
    >
      {children}
      {RINGS.map((ring) => {
        const step = 360 / ring.count;
        return (
          <div key={ring.show} className={`pointer-events-none absolute inset-0 ${ring.show}`}>
            {/* The wheel's centre, placed so its lowest photo sits cleanly near the bottom of the section. */}
            <div
              data-wheel
              data-radius={ring.radius}
              className="absolute"
              style={{ left: `${ring.x}cqw`, bottom: `calc(${ring.pad}svh + ${ring.size / 2 + ring.radius}cqw)` }}
            >
              {Array.from({ length: ring.count }, (_, i) => {
                let k = i % items.length;
                if (i === ring.count - 1 && k === 0 && items.length > 2) k = Math.floor(items.length / 2);
                const it = items[k];
                const first = i < items.length;
                const angle = -(((i * step + 180) % 360) - 180);
                return (
                  <div
                    key={i}
                    className="absolute top-0 left-0 aspect-square origin-top-left"
                    style={{
                      width: `${ring.size}cqw`,
                      transform: `rotate(${(-i * step).toFixed(3)}deg) translateY(${ring.radius}cqw) translate(-50%, -50%)`,
                    }}
                  >
                    <div
                      data-frame
                      data-angle={angle.toFixed(2)}
                      data-step={step.toFixed(3)}
                      className="pointer-events-auto size-full overflow-hidden rounded-[14px] bg-black/5 shadow-[0_18px_40px_-18px_rgba(11,14,17,0.22)] ring-1 ring-black/8"
                    >
                      <img
                        src={it.src}
                        alt={first ? it.alt : ''}
                        aria-hidden={first ? undefined : true}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        style={{ objectPosition: it.objectPosition ?? 'center 30%' }}
                        className="size-full object-cover scale-[1.03]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PhotoWheel;
