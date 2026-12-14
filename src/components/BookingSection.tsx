import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BOOKING_DAYS, BOOKING_TIMES, type SprintPackage } from '../data/bigstepData';
import { refreshScrollLayout } from '../hooks/useMintScrollChoreography';
import { HalftoneCanvas } from './HalftoneCanvas';
import { MintButton, Reveal, SheetSection } from './MintPrimitives';

interface BookingSectionProps {
  selectedPackage: SprintPackage | null;
  onClearPackage: () => void;
}

export function BookingSection({ selectedPackage, onClearPackage }: BookingSectionProps) {
  const [selectedDay, setSelectedDay] = useState(BOOKING_DAYS[0].value);
  const [selectedTime, setSelectedTime] = useState(BOOKING_TIMES[0]);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    refreshScrollLayout(380);
  }, [showDetailsForm, isConfirmed, selectedPackage]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@bigsteptech.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleOpenConfirm = () => {
    setIsConfirmed(false);
    setErrorMsg('');
    setShowDetailsForm(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setErrorMsg('Please enter your name so our architect knows who to address.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }

    setErrorMsg('');
    setIsConfirmed(true);
    setShowDetailsForm(false);
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setShowDetailsForm(false);
    setErrorMsg('');
  };

  return (
    <SheetSection id="book" tone="mint" className="overflow-hidden">
      <HalftoneCanvas theme="mint" size="cta" />

      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-[var(--gutter)] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-24 items-start">
        {/* Left Column: Mint CTA Copy & 3-Step Summary */}
        <Reveal className="lg:col-span-5 flex flex-col gap-9">
          <div className="flex flex-col gap-4">
            <p className="font-label text-xs tracking-[0.12em] text-[#083444]">
              90 Minutes · Free · No Salespeople
            </p>
            <h2 className="font-headline text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.98] tracking-[-0.05em] font-normal text-[#0B0E11] text-balance">
              Tell us what you&apos;re building<span className="mint-dot">.</span>
            </h2>
            <p className="font-body text-base md:text-lg text-[#083444] max-w-[34ch] text-pretty">
              Bring the bottleneck or prototype. We’ll tell you plainly what it takes.
            </p>
          </div>

          <ol className="flex flex-col gap-4 border-t border-black/20 pt-7">
            <li className="flex items-baseline gap-4">
              <span className="font-label text-xs text-[#0B0E11] tabular-nums shrink-0">01.</span>
              <span className="font-body text-sm md:text-base text-[#0B0E11]">
                Pick a 90-minute slot across US, Europe, or India hours
              </span>
            </li>
            <li className="flex items-baseline gap-4">
              <span className="font-label text-xs text-[#0B0E11] tabular-nums shrink-0">02.</span>
              <span className="font-body text-sm md:text-base text-[#0B0E11]">
                Speak directly with a Principal Architect
              </span>
            </li>
            <li className="flex items-baseline gap-4">
              <span className="font-label text-xs text-[#0B0E11] tabular-nums shrink-0">03.</span>
              <span className="font-body text-sm md:text-base text-[#0B0E11]">
                Leave with 3 clear steps and realistic timelines in writing
              </span>
            </li>
          </ol>

          <div className="pt-5 border-t border-black/20 flex flex-wrap items-center gap-4">
            <a
              href="mailto:hello@bigsteptech.com"
              className="link-arrow font-headline text-xl text-[#0B0E11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0E11] rounded-sm"
            >
              hello@bigsteptech.com
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-full border border-black/30 bg-white/35 hover:bg-white/60 px-4 py-1.5 font-label text-xs text-[#0B0E11] transition-colors cursor-pointer"
            >
              {copiedEmail ? 'Copied!' : 'Copy email'}
            </button>
          </div>
        </Reveal>

        {/* Right Column: Crisp White Form & Scheduler Card */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-[20px] bg-white text-[#0B0E11] p-6 sm:p-8 md:p-10 shadow-[0_24px_60px_-20px_rgba(11,14,17,0.28)] flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 flex-wrap pb-4 border-b border-black/10">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-2xl font-normal tracking-tight text-[#0B0E11]">
                  BigStep Strategy Session
                </h3>
                <p className="font-body text-sm text-[#525d59]">
                  Select a day and time slot — 100% free, zero obligation.
                </p>
              </div>
              <span className="font-label text-xs text-[#066788]">December 2026</span>
            </div>

            {selectedPackage && (
              <div className="rounded-xl bg-[#F2F5F7] border border-black/10 px-4 py-3 flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="font-label text-xs text-[#066788]">Selected Sprint Package</span>
                  <span className="font-body text-sm font-semibold text-[#0B0E11]">
                    {selectedPackage.title} ({selectedPackage.price})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClearPackage}
                  aria-label="Clear selected package"
                  className="text-[#525d59] hover:text-[#0B0E11] p-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            )}

            {/* Day Picker */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BOOKING_DAYS.map((day) => {
                const active = selectedDay === day.value;
                return (
                  <button
                    key={day.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedDay(day.value);
                      setIsConfirmed(false);
                    }}
                    className={`rounded-xl p-3 min-h-[60px] text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#066788] ${
                      active
                        ? 'bg-[#0B0E11] text-white border border-[#0B0E11]'
                        : 'bg-[#F2F5F7] text-[#0B0E11] border border-black/10 hover:border-[#087EA6]'
                    }`}
                  >
                    <div className={`font-label text-xs ${active ? 'text-[#3FC7F3]' : 'text-[#525d59]'}`}>
                      {day.label}
                    </div>
                    <div className="font-headline text-lg tabular-nums">{day.date}</div>
                  </button>
                );
              })}
            </div>

            {/* Time Picker */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BOOKING_TIMES.map((time) => {
                const active = selectedTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedTime(time);
                      setIsConfirmed(false);
                    }}
                    className={`rounded-xl py-2.5 px-3 min-h-[42px] font-label text-xs tabular-nums whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#066788] ${
                      active
                        ? 'bg-[#0B0E11] text-[#3FC7F3] border border-[#0B0E11]'
                        : 'bg-[#F2F5F7] text-[#0B0E11] border border-black/10 hover:border-[#087EA6]'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {showDetailsForm && !isConfirmed && (
                <motion.form
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handleSubmit}
                  className="pt-5 border-t border-black/10 flex flex-col gap-4 overflow-hidden"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="booking-name" className="font-label text-xs text-[#525d59]">
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="rounded-lg bg-[#F2F5F7] border border-black/15 px-4 py-2.5 min-h-[42px] font-body text-sm text-[#0B0E11] placeholder:text-[#66716d] focus:outline-none focus:border-[#087EA6]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="booking-email" className="font-label text-xs text-[#525d59]">
                        Work Email
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="rounded-lg bg-[#F2F5F7] border border-black/15 px-4 py-2.5 min-h-[42px] font-body text-sm text-[#0B0E11] placeholder:text-[#66716d] focus:outline-none focus:border-[#087EA6]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="booking-notes" className="font-label text-xs text-[#525d59]">
                      What are you building or fixing? (Optional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Automating document workflows or scaling our web platform"
                      className="rounded-lg bg-[#F2F5F7] border border-black/15 px-4 py-2.5 min-h-[42px] font-body text-sm text-[#0B0E11] placeholder:text-[#66716d] focus:outline-none focus:border-[#087EA6]"
                    />
                  </div>
                  {errorMsg && (
                    <p role="alert" className="font-body text-xs text-red-600 font-medium">
                      {errorMsg}
                    </p>
                  )}
                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowDetailsForm(false)}
                      className="px-4 py-2 min-h-[40px] font-body text-sm text-[#525d59] hover:text-[#0B0E11] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <MintButton type="submit" label="Send Calendar Invite" variant="primary" size="sm" />
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {isConfirmed && (
              <div
                role="status"
                className="rounded-xl bg-[#F2F5F7] border border-[#087EA6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#066788] shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-body text-sm font-semibold text-[#0B0E11]">
                      Session Requested ({selectedDay} at {selectedTime})
                    </span>
                    <span className="font-body text-xs text-[#525d59]">
                      Calendar invite details queued for {email}
                      {selectedPackage ? ` · ${selectedPackage.title}` : ''}.
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-label text-xs text-[#066788] hover:underline shrink-0 cursor-pointer"
                >
                  Change Time
                </button>
              </div>
            )}

            <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-body text-sm text-[#525d59] tabular-nums">
                Selected: <strong className="font-medium text-[#0B0E11]">{selectedDay}</strong> at{' '}
                <strong className="font-medium text-[#0B0E11]">{selectedTime}</strong>
              </span>
              <MintButton
                label={isConfirmed ? `Session Requested (${selectedDay})` : 'Confirm Free Session'}
                onClick={handleOpenConfirm}
                variant="primary"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </SheetSection>
  );
}
