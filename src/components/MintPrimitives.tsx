import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

export function MintArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface MintButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  size?: 'md' | 'sm';
  type?: 'button' | 'submit';
  ariaLabel?: string;
  className?: string;
}

export function MintButton({
  label,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  ariaLabel,
  className = '',
}: MintButtonProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.22;
    const y = (e.clientY - r.top - r.height / 2) * 0.22;
    el.style.transition = 'transform 0.2s ease-out, color 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), color 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = '';
  };

  const classes = `mint-btn ${variant === 'primary' ? 'mint-btn--primary' : 'mint-btn--ghost'} ${
    size === 'sm' ? 'mint-btn--sm' : ''
  } cursor-pointer ${className}`;

  const content = (
    <>
      <span>{label}</span>
      <span className="mint-btn-arrow" aria-hidden="true">
        <MintArrowIcon className="w-4 h-4" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={classes}
    >
      {content}
    </button>
  );
}

export function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, 2600);
    return () => window.clearInterval(id);
  }, [words.length]);

  const currentWord = words[index];

  return (
    <motion.span
      layout
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative inline-flex overflow-hidden align-bottom text-[var(--mint)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentWord}
          initial={{ y: '105%', opacity: 0.15 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-105%', opacity: 0.15 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="inline-block whitespace-nowrap"
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  duration = 1.4,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function ScrubWord({
  word,
  highlight,
  progress,
  range,
}: {
  word: string;
  highlight: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={highlight ? 'text-[var(--hl)] inline-block mr-[0.26em]' : 'inline-block mr-[0.26em]'}
    >
      {word}
    </motion.span>
  );
}

export function ScrollFillStatement({
  segments,
}: {
  segments: { text: string; highlight?: boolean }[];
}) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'center 0.36'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const allWords = segments.flatMap((seg) =>
    seg.text
      .split(' ')
      .filter(Boolean)
      .map((w) => ({ word: w, highlight: Boolean(seg.highlight) })),
  );

  return (
    <h2
      ref={containerRef}
      className="font-headline text-[clamp(2rem,4.2vw,4.35rem)] leading-[1.05] tracking-[-0.045em] font-normal text-balance"
    >
      {allWords.map((item, idx) => {
        const start = (idx / allWords.length) * 0.72;
        const end = Math.min(1, start + 0.28);
        return (
          <ScrubWord
            key={`${item.word}-${idx}`}
            word={item.word}
            highlight={item.highlight}
            progress={smoothProgress}
            range={[start, end]}
          />
        );
      })}
    </h2>
  );
}

export function DriftMegaRows({ topLine, bottomLine }: { topLine: string; bottomLine: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const xRight = useTransform(smooth, [0, 0.5, 1], ['16%', '0%', '-12%']);
  const xLeft = useTransform(smooth, [0, 0.5, 1], ['-16%', '0%', '12%']);
  const opacity = useTransform(smooth, [0, 0.25, 0.85, 1], [0.25, 1, 1, 0.35]);

  return (
    <div ref={ref} className="overflow-hidden py-2 select-none">
      <motion.div
        style={{ x: xRight, opacity }}
        className="font-headline text-[clamp(2rem,7.2vw,7.4rem)] leading-[0.92] tracking-[-0.06em] font-normal text-right whitespace-nowrap"
      >
        {topLine}
        <span className="mint-dot">.</span>
      </motion.div>
      <motion.div
        style={{ x: xLeft, opacity }}
        className="font-headline text-[clamp(2rem,7.2vw,7.4rem)] leading-[0.92] tracking-[-0.06em] font-normal text-left text-[var(--hl)] whitespace-nowrap mt-2"
      >
        {bottomLine}
        <span className="mint-dot">.</span>
      </motion.div>
    </div>
  );
}

export function SheetSection({
  id,
  tone,
  isFirst = false,
  className = '',
  children,
}: {
  id?: string;
  tone: 'ink' | 'white' | 'mint';
  isFirst?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={`tone tone--${tone} ${isFirst ? '' : 'sheet'} section-pad ${className}`}
    >
      <div className="veil" aria-hidden="true" />
      {children}
    </section>
  );
}

export function EdgeGlowGrid({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>('.mint-glow');
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  };

  return (
    <div ref={gridRef} onMouseMove={handleMouseMove} className={className}>
      {children}
    </div>
  );
}
