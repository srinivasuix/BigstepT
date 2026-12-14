import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLIENT_QUOTES, TECH_STACK_CARDS } from '../data/bigstepData';
import { EdgeGlowGrid, MintArrowIcon, Reveal, SheetSection } from './MintPrimitives';

export function QuotesAndStackSection() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  const prevQuote = () => {
    setQuoteIdx((prev) => (prev - 1 + CLIENT_QUOTES.length) % CLIENT_QUOTES.length);
  };

  const nextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % CLIENT_QUOTES.length);
  };

  const current = CLIENT_QUOTES[quoteIdx];
  const progressPct = ((quoteIdx + 1) / CLIENT_QUOTES.length) * 100;

  return (
    <SheetSection tone="ink">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-28 md:gap-36">
        {/* Part A: Client Outcomes Quotes Carousel */}
        <Reveal className="flex flex-col items-center text-center gap-10 max-w-4xl mx-auto py-4">
          <svg viewBox="0 0 48 36" className="w-10 h-auto fill-[#3FC7F3]" aria-hidden="true">
            <path d="M0 36V22C0 9 7 2 19 0l2 5C14 7 11 11 11 17h9v19H0zm27 0V22C27 9 34 2 46 0l2 5c-7 2-10 6-10 12h9v19H27z" />
          </svg>

          <div className="min-h-[160px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.figure
                key={quoteIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-7"
              >
                <blockquote className="font-headline text-[clamp(1.6rem,3.2vw,3.15rem)] leading-[1.12] tracking-[-0.04em] font-normal text-white/55 text-balance max-w-[26ch]">
                  {current.quotePrefix}
                  <em className="not-italic text-white">{current.quoteHighlight}</em>
                  <span className="mint-dot">.</span>
                </blockquote>
                <figcaption className="flex flex-wrap items-center justify-center gap-3 text-sm text-[#a6b0ac]">
                  <strong className="text-white font-medium">{current.role}</strong>
                  <span aria-hidden="true">·</span>
                  <span>{current.industry}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={prevQuote}
              aria-label="Previous client outcome"
              className="w-11 h-11 rounded-full border border-white/25 inline-flex items-center justify-center text-white hover:border-[#3FC7F3] hover:text-[#3FC7F3] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" aria-hidden="true">
                <path
                  d="M15 8H2M7 3 2 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <span className="font-label text-xs text-[#a6b0ac] tabular-nums">
              0{quoteIdx + 1} / 0{CLIENT_QUOTES.length}
            </span>

            <span className="w-24 h-[2px] bg-white/15 overflow-hidden rounded-full" aria-hidden="true">
              <span
                className="block h-full bg-[#3FC7F3] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </span>

            <button
              type="button"
              onClick={nextQuote}
              aria-label="Next client outcome"
              className="w-11 h-11 rounded-full border border-white/25 inline-flex items-center justify-center text-white hover:border-[#3FC7F3] hover:text-[#3FC7F3] transition-colors cursor-pointer"
            >
              <MintArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        {/* Part B: Enterprise AI Security & Cloud Stack */}
        <div className="pt-16 border-t border-white/15 flex flex-col gap-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="font-label text-xs text-[#3FC7F3]">
                Enterprise AI Security &amp; Cloud Stack
              </span>
              <h2 className="font-headline text-3xl md:text-4xl font-normal tracking-tight text-white text-balance">
                Built on trusted technology—installed in your own cloud<span className="mint-dot">.</span>
              </h2>
            </div>
            <p className="font-body text-sm md:text-base text-[#a6b0ac] max-w-[34ch] text-pretty">
              Model-agnostic inference inside your own VPC with zero data retention.
            </p>
          </Reveal>

          <EdgeGlowGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TECH_STACK_CARDS.map((card, idx) => (
              <Reveal key={card.kicker} delay={idx * 0.06} className="h-full">
                <div className="mint-glow h-full rounded-[20px] bg-[#11161A] border border-white/15 p-8 md:p-9 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2.5">
                    <span className="font-label text-xs text-[#3FC7F3]">{card.kicker}</span>
                    <p className="font-body text-sm text-[#a6b0ac]">{card.description}</p>
                  </div>
                  <ul className="divide-y divide-white/10 pt-2">
                    {card.capabilities.map((cap) => (
                      <li
                        key={cap.name}
                        className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                      >
                        <span className="font-body text-sm font-medium text-white shrink-0">{cap.name}</span>
                        <span className="font-body text-xs text-[#8b9692] text-right truncate">{cap.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </EdgeGlowGrid>
        </div>
      </div>
    </SheetSection>
  );
}
