import { DriftMegaRows, MintArrowIcon, Reveal, SheetSection } from './MintPrimitives';

interface ComparisonSectionProps {
  onOpenLeadership: () => void;
}

const BIGSTEP_POINTS = [
  {
    title: 'Progress in week one',
    description: 'Senior builders join your Slack and ship from day one.',
  },
  {
    title: 'Tested AI guardrails',
    description: 'Automated eval checks prevent accuracy drift before launch.',
  },
  {
    title: 'Fixed sprints & weekly demos',
    description: 'Clear upfront pricing with live working builds every week.',
  },
  {
    title: '100% code ownership',
    description: 'Everything runs in your own cloud accounts with zero lock-in.',
  },
];

const AGENCY_POINTS = [
  {
    title: 'Months of slide decks',
    description: 'Long discovery phases before you see a working screen.',
  },
  {
    title: 'Fragile prototypes',
    description: 'Quick demos that break once real customers arrive.',
  },
  {
    title: 'Unpredictable hourly bills',
    description: 'Junior contractors swapped in after the kickoff call.',
  },
  {
    title: 'Vendor dependency',
    description: 'Messy handovers that tie you to external teams.',
  },
];

export function ComparisonSection({ onOpenLeadership }: ComparisonSectionProps) {
  return (
    <SheetSection id="methodology" tone="white">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-20 md:gap-24">
        <div className="flex flex-col gap-5">
          <Reveal y={14}>
            <p className="font-label text-xs tracking-[0.12em] text-[#525d59]">Why Work With BigStep</p>
          </Reveal>
          <DriftMegaRows topLine="Enterprise quality" bottomLine="Startup speed" />
        </div>

        {/* Clean 2-Column Contrast Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Reveal className="h-full">
            <div className="h-full rounded-[20px] bg-[#0B0E11] text-white p-9 md:p-12 flex flex-col gap-8">
              <div className="flex items-center justify-between pb-5 border-b border-white/15 gap-4">
                <h3 className="font-headline text-2xl font-normal text-white">BigStep Team</h3>
                <span className="font-label text-xs text-[#3FC7F3] whitespace-nowrap">
                  180+ Full-Time Builders
                </span>
              </div>

              <ul className="flex flex-col gap-7">
                {BIGSTEP_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-3.5">
                    <span
                      className="material-symbols-outlined text-[#3FC7F3] text-lg shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="font-body text-base font-semibold text-white">{point.title}</div>
                      <p className="font-body text-sm text-[#a6b0ac]">{point.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-[20px] bg-[#F2F5F7] border border-black/10 p-9 md:p-12 flex flex-col gap-8">
              <div className="flex items-center justify-between pb-5 border-b border-black/10 gap-4">
                <h3 className="font-headline text-2xl font-normal text-[#0B0E11]">Traditional Agencies</h3>
                <span className="font-label text-xs text-[#636E75] whitespace-nowrap">
                  Typical Outsourcing
                </span>
              </div>

              <ul className="flex flex-col gap-7">
                {AGENCY_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-3.5">
                    <span
                      className="material-symbols-outlined text-[#66716d] text-lg shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      close
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="font-body text-base font-semibold text-[#0B0E11]">{point.title}</div>
                      <p className="font-body text-sm text-[#525d59]">{point.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="flex justify-center">
          <button
            type="button"
            onClick={onOpenLeadership}
            className="link-arrow font-body text-sm text-[#0B0E11] hover:text-[#087EA6] transition-colors cursor-pointer"
          >
            <span>Meet Our Leadership Team</span>
            <MintArrowIcon className="w-3.5 h-3.5" />
          </button>
        </Reveal>
      </div>
    </SheetSection>
  );
}
