import { motion } from 'motion/react';
import { HERO_ROTATING_WORDS, TELEMETRY_STATS } from '../data/bigstepData';
import { GhostFibers } from './GhostFibers';
import { AnimatedCounter, MintButton, RotatingWord } from './MintPrimitives';

export function HeroSection() {
  return (
    <section
      data-tone="ink"
      className="hero-section tone tone--ink relative overflow-hidden min-h-[calc(100svh+var(--sheet))] flex flex-col justify-between bg-[#0C0E10] pt-28 md:pt-32 pb-[calc(var(--sheet)+22px)]"
    >
      <div className="veil" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0C0E10] bg-[radial-gradient(circle_at_80%_10%,rgba(63,199,243,0.08),transparent_35%)]"
      >
        <GhostFibers
          glowColor="#3FC7F3"
          secondaryColor="#06b6d4"
          layers={3}
          twist={1.2}
          threads={72}
          fiberStyle="dots"
          depthOfField={0.85}
          hoverEffect="focus"
          intro={true}
          mouseInteraction={true}
          pulseOnClick={true}
        />
      </div>

      <div className="hero-scroll-inner relative z-10 w-full max-w-[1640px] mx-auto px-[var(--gutter)] my-auto text-center flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
          className="font-headline text-[clamp(2.4rem,6.4vw,6.75rem)] leading-[0.98] tracking-[-0.055em] font-normal text-[#FFFFFF] max-w-[18ch] text-balance"
        >
          Custom <RotatingWord words={HERO_ROTATING_WORDS} />
          <br />
          built to scale
          <span className="mint-dot">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
          className="mt-8 font-body text-[clamp(1.0625rem,1.2vw,1.3rem)] leading-[1.55] text-[#A3A7AC] max-w-[36ch] text-pretty"
        >
          Senior builders embedded in your team—shipping tested AI workflows, cloud platforms, and custom software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MintButton label="Book a 15-Min Intro Call" href="#book" variant="primary" />
          <MintButton label="See Fixed Sprints" href="#sprints" variant="ghost" />
        </motion.div>
      </div>

      {/* Hero Foot: Stats · Scroll Drop Hint · Direct Mail */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.56 }}
        className="relative z-10 w-full max-w-[1640px] mx-auto px-[var(--gutter)] mt-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-6"
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4 text-left">
          {TELEMETRY_STATS.slice(0, 3).map((stat) => (
            <div key={stat.index} className="flex flex-col gap-1">
              <dd className="font-headline text-2xl md:text-[1.75rem] leading-none font-normal tracking-tight text-[#FFFFFF] tabular-nums">
                <AnimatedCounter value={stat.num} duration={1.1} />
                <span className="text-[#3FC7F3]">{stat.suffix}</span>
              </dd>
              <dt className="font-body text-[11px] text-[#A3A7AC]">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <div className="hidden md:flex flex-col items-center gap-2.5 text-[#A3A7AC] -mb-5" aria-hidden="true">
          <span className="font-label text-[11px] tracking-[0.14em]">Scroll</span>
          <span className="scroll-hint-bar" />
        </div>

        <div className="md:justify-self-end">
          <a
            href="mailto:hello@bigsteptech.com"
            className="link-arrow font-body text-sm text-[#A3A7AC] hover:text-white transition-colors"
          >
            hello@bigsteptech.com
          </a>
        </div>
      </motion.div>
    </section>
  );
}
