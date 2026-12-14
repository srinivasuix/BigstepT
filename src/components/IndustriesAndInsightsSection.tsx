import { useState } from 'react';
import { GUIDE_ARTICLES, INDUSTRIES_LIST, type GuideArticle } from '../data/bigstepData';
import { MintArrowIcon, Reveal, SheetSection } from './MintPrimitives';

interface IndustriesAndInsightsSectionProps {
  onSelectGuide: (guide: GuideArticle) => void;
}

export function IndustriesAndInsightsSection({ onSelectGuide }: IndustriesAndInsightsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const featuredGuide = GUIDE_ARTICLES[0];
  const secondaryGuides = GUIDE_ARTICLES.slice(1);

  return (
    <SheetSection id="insights" tone="ink">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-28 md:gap-36">
        {/* Part A: Industries Matrix (Mint Sliding Curtain Tiles) */}
        <div className="flex flex-col gap-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex flex-col gap-3">
              <p className="font-label text-xs tracking-[0.12em] text-[#A3A7AC]">Domains We Serve</p>
              <h2 className="font-headline text-[clamp(2rem,4vw,4rem)] leading-[1.02] tracking-[-0.045em] font-normal text-white">
                Built across high-stakes industries<span className="mint-dot">.</span>
              </h2>
            </div>
            <p className="font-body text-[#A3A7AC] max-w-[34ch]">
              Commercial real estate, construction estimating, adtech, and enterprise SaaS.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
              {INDUSTRIES_LIST.map((ind) =>
                ind.isCta ? (
                  <a
                    key={ind.num}
                    href="#book"
                    className="industry-tile bg-[#151C21] text-white p-7 md:p-8 min-h-[168px] border-r border-b border-white/15 flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3]"
                  >
                    <span className="font-label text-xs text-[#3FC7F3] group-hover:text-[#0B0E11] transition-colors">
                      {ind.num}
                    </span>
                    <strong className="font-headline text-xl font-normal tracking-tight text-white group-hover:text-[#0B0E11] transition-colors">
                      {ind.name}
                    </strong>
                  </a>
                ) : (
                  <div
                    key={ind.num}
                    className="industry-tile bg-[#0B0E11] p-7 md:p-8 min-h-[168px] border-r border-b border-white/15 flex flex-col justify-between group"
                  >
                    <span className="font-label text-xs text-[#848D94] group-hover:text-[#0B0E11] transition-colors">
                      {ind.num}
                    </span>
                    <strong className="font-headline text-xl font-normal tracking-tight text-white group-hover:text-[#0B0E11] transition-colors">
                      {ind.name}
                    </strong>
                  </div>
                ),
              )}
            </div>
          </Reveal>
        </div>

        {/* Part B: Practical Guides & Insights */}
        <div className="flex flex-col gap-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex flex-col gap-3">
              <p className="font-label text-xs tracking-[0.12em] text-[#A3A7AC]">
                Practical Guides &amp; Insights
              </p>
              <h2 className="font-headline text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.04] tracking-[-0.04em] font-normal text-white max-w-[22ch] text-balance">
                Real-world lessons on building AI and software that pays off<span className="mint-dot">.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onSelectGuide(featuredGuide)}
              className="link-arrow font-body text-sm text-white hover:text-[#3FC7F3] transition-colors w-fit cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] rounded-sm"
            >
              <span>Read All Guides</span>
              <MintArrowIcon className="w-3.5 h-3.5" />
            </button>
          </Reveal>

          <Reveal delay={0.06} className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Featured Card */}
            <button
              type="button"
              onClick={() => onSelectGuide(featuredGuide)}
              className="lg:col-span-7 text-left group overflow-hidden rounded-[20px] bg-[#11161A] border border-white/15 flex flex-col justify-between transition-colors duration-200 hover:border-[#3FC7F3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] cursor-pointer"
            >
              <div className="w-full h-72 bg-[#07090B] relative overflow-hidden">
                {featuredGuide.image && !failedImages[featuredGuide.id] ? (
                  <img
                    src={featuredGuide.image}
                    alt={featuredGuide.imageAlt ?? featuredGuide.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [featuredGuide.id]: true }))}
                    className="w-full h-72 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-72 bg-[#07090B] flex items-center justify-center text-[#3FC7F3] font-label text-xs">
                    AI Reliability Field Guide
                  </div>
                )}
              </div>
              <div className="p-8 md:p-9 flex flex-col gap-3">
                <span className="font-label text-xs text-[#3FC7F3]">{featuredGuide.categoryLabel}</span>
                <h3 className="font-headline text-2xl font-normal tracking-tight text-white group-hover:text-[#3FC7F3] transition-colors">
                  {featuredGuide.title}
                </h3>
                <p className="font-body text-sm text-[#A3A7AC] text-pretty max-w-[54ch]">
                  {featuredGuide.summary}
                </p>
              </div>
            </button>

            {/* Right Stacked Cards */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              {secondaryGuides.map((guide) =>
                guide.layout === 'thumbnail' ? (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => onSelectGuide(guide)}
                    className="text-left group rounded-[20px] bg-[#11161A] border border-white/15 p-7 flex items-center gap-5 transition-colors duration-200 hover:border-[#3FC7F3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] cursor-pointer"
                  >
                    <div className="w-28 h-24 rounded-xl overflow-hidden shrink-0 bg-[#07090B]">
                      {guide.image && !failedImages[guide.id] ? (
                        <img
                          src={guide.image}
                          alt={guide.imageAlt ?? guide.title}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [guide.id]: true }))}
                          className="w-28 h-24 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-28 h-24 bg-[#07090B] flex items-center justify-center text-[#3FC7F3]">
                          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                            cloud_lock
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-xs text-[#3FC7F3]">{guide.categoryLabel}</span>
                      <h3 className="font-headline text-lg font-normal text-white group-hover:text-[#3FC7F3] transition-colors">
                        {guide.title}
                      </h3>
                      <span className="font-body text-xs text-[#848D94]">{guide.meta}</span>
                    </div>
                  </button>
                ) : (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => onSelectGuide(guide)}
                    className="text-left group rounded-[20px] bg-[#11161A] border border-white/15 p-7 flex flex-col justify-between gap-5 flex-1 transition-colors duration-200 hover:border-[#3FC7F3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] cursor-pointer"
                  >
                    <div className="flex flex-col gap-2.5">
                      <span className="font-label text-xs text-[#3FC7F3]">{guide.categoryLabel}</span>
                      <h3 className="font-headline text-lg font-normal text-white group-hover:text-[#3FC7F3] transition-colors">
                        {guide.title}
                      </h3>
                    </div>
                    <span className="font-label text-xs text-[#848D94]">{guide.meta}</span>
                  </button>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </SheetSection>
  );
}
