import { MintButton, Reveal, ScrollFillStatement, SheetSection } from './MintPrimitives';

export function StatementSection() {
  return (
    <SheetSection tone="white">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-14 md:gap-20">
        <Reveal y={16}>
          <p className="font-label text-xs tracking-[0.12em] text-[#525d59]">Who We Are</p>
        </Reveal>

        <ScrollFillStatement
          segments={[
            {
              text: 'We turn engineering bottlenecks into dependable software. Where product, cloud, and',
            },
            { text: 'AI meet in one team.', highlight: true },
          ]}
        />

        <Reveal delay={0.08} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-8 border-t border-[var(--line)]">
          <p className="md:col-span-6 font-body text-[var(--muted)] text-base md:text-lg max-w-[40ch] text-pretty">
            Senior builders join in Week 1, ship inside your own cloud accounts, and leave you with 100% ownership.
          </p>
          <div className="md:col-span-6 md:justify-self-end">
            <MintButton label="Explore How We Work" href="#process" variant="ghost" />
          </div>
        </Reveal>
      </div>
    </SheetSection>
  );
}
