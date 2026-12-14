import { useEffect, useState } from 'react';
import { setSmoothScrollPaused } from '../hooks/useMintScrollChoreography';
import { MintButton } from './MintPrimitives';

export function BigStepLogo({ darkText = false }: { darkText?: boolean }) {
  return (
    <svg viewBox="0 0 28 24" className="w-7 h-6 shrink-0" fill="none" aria-hidden="true">
      <path d="M2 5.5L10.5 2L19 5.5L10.5 9L2 5.5Z" fill={darkText ? '#0B0E11' : '#3FC7F3'} />
      <path
        d="M2 5.5V14.5L10.5 18V9L2 5.5Z"
        fill={darkText ? '#0B0E11' : '#3FC7F3'}
        fillOpacity="0.72"
      />
      <path
        d="M10.5 9V18L19 14.5V5.5L10.5 9Z"
        fill={darkText ? '#087EA6' : '#ffffff'}
        fillOpacity="0.92"
      />
      <path
        d="M9 14.5L17.5 11L26 14.5L17.5 18L9 14.5Z"
        fill={darkText ? '#0B0E11' : '#3FC7F3'}
        fillOpacity="0.45"
      />
      <path d="M17.5 18V22L26 18.5V14.5L17.5 18Z" fill={darkText ? '#0B0E11' : '#3FC7F3'} />
    </svg>
  );
}

const NAV_LINKS = [
  { href: '#practices', label: 'Services' },
  { href: '#outcomes', label: 'Case Studies' },
  { href: '#process', label: 'Process' },
  { href: '#sprints', label: 'Fixed Sprints' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [tone, setTone] = useState<'ink' | 'white' | 'mint'>('ink');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setSmoothScrollPaused(mobileMenuOpen);
  }, [mobileMenuOpen]);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const line = 42;
      const sections = document.querySelectorAll<HTMLElement>('main [data-tone]');
      let matched: 'ink' | 'white' | 'mint' | null = null;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          const t = sec.dataset.tone;
          if (t === 'ink' || t === 'white' || t === 'mint') {
            matched = t;
          }
        }
      });

      if (matched) setTone(matched);
      setIsScrolled(y > 30);

      if (Math.abs(y - lastY) > 4) {
        setIsHidden(y > 420 && y > lastY && !mobileMenuOpen);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen]);

  const effectiveTone = mobileMenuOpen ? 'ink' : tone;
  const isLightHeader = effectiveTone !== 'ink';

  return (
    <>
      <header
        data-tone={effectiveTone}
        className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${isHidden ? 'is-hidden' : ''}`}
      >
        <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 justify-self-start shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dot)] rounded-sm"
          >
            <BigStepLogo darkText={isLightHeader} />
            <span
              className={`font-headline text-[18px] font-bold lowercase tracking-tight whitespace-nowrap transition-colors duration-300 ${
                isLightHeader ? 'text-[#0B0E11]' : 'text-white'
              }`}
            >
              bigstep
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-2 font-body text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dot)] rounded-sm group"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-[1.5px] bg-[var(--dot)] scale-x-0 origin-right transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:origin-left"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 justify-self-end shrink-0">
            <MintButton label="Book a Free Call" href="#book" variant="primary" size="sm" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--line-strong)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dot)]"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          data-tone="ink"
          className="fixed inset-0 z-70 bg-[#0B0E11] text-white flex flex-col justify-end px-[var(--gutter)] pb-12 pt-28 lg:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-headline text-[clamp(2.25rem,11vw,3.5rem)] leading-[1.1] tracking-[-0.04em] py-1 hover:text-[#3FC7F3] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-6 text-sm text-[#A3A7AC]">
            <a href="mailto:hello@bigsteptech.com" className="hover:text-[#3FC7F3]">
              hello@bigsteptech.com
            </a>
            <span>Gurugram · Bengaluru · Austin</span>
          </div>
        </div>
      )}
    </>
  );
}
