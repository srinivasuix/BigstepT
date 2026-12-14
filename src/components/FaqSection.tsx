import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/bigstepData';
import { refreshScrollLayout } from '../hooks/useMintScrollChoreography';
import { MintArrowIcon, Reveal, SheetSection } from './MintPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    refreshScrollLayout(380);
  }, [openId]);

  return (
    <SheetSection id="faq" tone="white">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-24 items-start">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5">
          <p className="font-label text-xs tracking-[0.12em] text-[#525d59]">
            FAQ
          </p>
          <h2 className="font-headline text-[clamp(2.2rem,4vw,4rem)] leading-[1.02] tracking-[-0.045em] font-normal text-[#0B0E11] text-balance">
            Questions, answered<span className="mint-dot">.</span>
          </h2>
          <p className="font-body text-base text-[#525d59] max-w-[34ch] text-pretty">
            Clarity on timelines, code ownership, cloud security, and ongoing support.
          </p>
          <div className="pt-2">
            <a
              href="#book"
              className="link-arrow font-body text-sm text-[#0B0E11] w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#066788] rounded-sm"
            >
              <span>Ask our team directly</span>
              <MintArrowIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>

        <div className="lg:col-span-7 border-t border-black/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-black/15">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-content`}
                  className="w-full py-7 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#066788] rounded-sm"
                >
                  <span className="font-headline text-xl md:text-[1.4rem] leading-snug font-normal tracking-[-0.02em] text-[#0B0E11] group-hover:text-[#087EA6] transition-colors">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-full border inline-flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'border-[#0B0E11] bg-[#0B0E11] text-white rotate-45'
                        : 'border-black/20 text-[#0B0E11] group-hover:border-[#087EA6]'
                    }`}
                  >
                    <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none">
                      <path
                        d="M6 1v10M1 6h10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${item.id}-content`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-8 font-body text-base text-[#525d59] max-w-[60ch] leading-relaxed text-pretty">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </SheetSection>
  );
}
