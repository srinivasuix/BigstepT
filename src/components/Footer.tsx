import { motion } from 'motion/react';
import { BigStepLogo } from './Navbar';

interface FooterProps {
  onOpenLegal: (docType: 'security' | 'privacy' | 'terms') => void;
}

const WORDMARK_LETTERS = ['b', 'i', 'g', 's', 't', 'e', 'p'];

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer data-tone="ink" className="tone tone--ink sheet pt-20 pb-10 overflow-hidden">
      <div className="w-full max-w-[1640px] mx-auto px-[var(--gutter)] flex flex-col gap-14">
        {/* Ask AI about BigStep Strip */}
        <div className="pb-10 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-xl text-white">Ask AI about BigStep</span>
            <span className="font-body text-sm text-[#a6b0ac]">
              Verify our track record in your favorite AI assistant:
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://chatgpt.com/?q=Tell+me+about+BigStep+Technologies+software+and+AI+engineering"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask ChatGPT about BigStep"
              className="group relative w-11 h-11 rounded-xl bg-white border border-white/20 shadow-sm inline-flex items-center justify-center hover:-translate-y-0.5 hover:border-[#3FC7F3] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 whitespace-nowrap rounded-md bg-[#11161A] border border-white/15 px-2.5 py-1 font-label text-[11px] text-white shadow-lg"
              >
                ChatGPT
              </span>
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#10A37F]" fill="currentColor" aria-hidden="true">
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
              </svg>
            </a>
            <a
              href="https://claude.ai/new?q=Tell+me+about+BigStep+Technologies+software+and+AI+engineering"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask Claude about BigStep"
              className="group relative w-11 h-11 rounded-xl bg-white border border-white/20 shadow-sm inline-flex items-center justify-center hover:-translate-y-0.5 hover:border-[#3FC7F3] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 whitespace-nowrap rounded-md bg-[#11161A] border border-white/15 px-2.5 py-1 font-label text-[11px] text-white shadow-lg"
              >
                Claude
              </span>
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#D97757]" fill="currentColor" aria-hidden="true">
                <path d="M12.05 2.5c.45 0 .82.34.86.79l.56 6.26 2.84-5.4a.86.86 0 0 1 1.56.73l-2.2 5.66 4.95-3.48a.86.86 0 0 1 1.03 1.38l-4.9 3.63 5.45.77a.86.86 0 0 1-.2 1.7l-5.65-.68 4.48 4.02a.86.86 0 0 1-1.15 1.28l-4.35-4.38 1.24 5.74a.86.86 0 0 1-1.67.42l-1.42-5.74-2.1 5.56a.86.86 0 0 1-1.62-.58l1.95-5.63-4.6 3.74a.86.86 0 0 1-1.12-1.31l4.75-3.77-5.67.42a.86.86 0 0 1-.16-1.71l5.66-.32-4.8-3.42a.86.86 0 0 1 .98-1.42l5.15 3.31-2.55-5.5a.86.86 0 0 1 1.54-.77l2.92 5.38.44-6.25c.03-.45.41-.8.87-.8Z" />
              </svg>
            </a>
            <a
              href="https://gemini.google.com/app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask Google Gemini about BigStep"
              className="group relative w-11 h-11 rounded-xl bg-white border border-white/20 shadow-sm inline-flex items-center justify-center hover:-translate-y-0.5 hover:border-[#3FC7F3] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 whitespace-nowrap rounded-md bg-[#11161A] border border-white/15 px-2.5 py-1 font-label text-[11px] text-white shadow-lg"
              >
                Gemini
              </span>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="footer-gemini-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5B7CFA" />
                    <stop offset="55%" stopColor="#4285F4" />
                    <stop offset="100%" stopColor="#3FC7F3" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2.5C12.75 7.45 16.55 11.25 21.5 12C16.55 12.75 12.75 16.55 12 21.5C11.25 16.55 7.45 12.75 2.5 12C7.45 11.25 11.25 7.45 12 2.5Z"
                  fill="url(#footer-gemini-grad)"
                />
              </svg>
            </a>
            <a
              href="https://www.perplexity.ai/search?q=BigStep+Technologies+software+and+AI+engineering"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask Perplexity about BigStep"
              className="group relative w-11 h-11 rounded-xl bg-white border border-white/20 shadow-sm inline-flex items-center justify-center hover:-translate-y-0.5 hover:border-[#3FC7F3] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 whitespace-nowrap rounded-md bg-[#11161A] border border-white/15 px-2.5 py-1 font-label text-[11px] text-white shadow-lg"
              >
                Perplexity
              </span>
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-[#20808D]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v18" />
                <path d="M7.2 4.5v5l4.8 3 4.8-3v-5L12 9.5 7.2 4.5Z" />
                <path d="M4.5 9.5h15" />
                <path d="M4.5 9.5v6h2.7" />
                <path d="M19.5 9.5v6h-2.7" />
                <path d="M12 9.5l-4.8 5.2v4.8L12 15l4.8 4.5v-4.8L12 9.5Z" />
              </svg>
            </a>
            <a
              href="https://grok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask Grok about BigStep"
              className="group relative w-11 h-11 rounded-xl bg-white border border-white/20 shadow-sm inline-flex items-center justify-center hover:-translate-y-0.5 hover:border-[#3FC7F3] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 whitespace-nowrap rounded-md bg-[#11161A] border border-white/15 px-2.5 py-1 font-label text-[11px] text-white shadow-lg"
              >
                Grok
              </span>
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0B0E11]" fill="none" aria-hidden="true">
                <path
                  d="M17.4 7.7A6.2 6.2 0 1 0 18.2 12c0-.45-.05-.88-.14-1.3"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path d="M4.5 19.5L19.5 4.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 flex flex-col gap-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] rounded-sm"
            >
              <BigStepLogo />
              <span className="font-headline text-lg font-bold text-white lowercase tracking-tight">
                bigstep
              </span>
            </a>
            <p className="font-body text-sm text-[#a6b0ac] max-w-xs">
              Custom software and AI automation built by 180+ full-time engineers.
            </p>
            <p className="font-label text-xs text-[#8b9692]">
              Gurugram · Bengaluru · Austin ·{' '}
              <a
                href="mailto:hello@bigsteptech.com"
                className="hover:text-[#3FC7F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FC7F3] rounded-sm"
              >
                hello@bigsteptech.com
              </a>
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-xs text-[#8b9692]">What We Build</span>
            <a href="#practices" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Custom AI Tools
            </a>
            <a href="#practices" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Cloud &amp; Security
            </a>
            <a href="#practices" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Web &amp; Mobile Apps
            </a>
            <a href="#practices" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Dedicated Teams
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-xs text-[#8b9692]">Packages</span>
            <a href="#sprints" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Free Reliability Session
            </a>
            <a href="#sprints" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              AI Reliability Audit
            </a>
            <a href="#sprints" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              AI Feature Sprint
            </a>
            <a href="#sprints" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Eval Harness &amp; Cloud Setup
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5">
            <span className="font-label text-xs text-[#8b9692]">Company</span>
            <a href="#outcomes" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Case Studies
            </a>
            <a href="#insights" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              Engineering Guides
            </a>
            <a href="#faq" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              FAQ
            </a>
            <a href="#methodology" className="font-body text-sm text-[#a6b0ac] hover:text-[#3FC7F3] transition-colors w-fit">
              About &amp; Leadership
            </a>
          </div>
        </div>

        {/* Interactive Oversized Wordmark (Mint signature play) */}
        <div
          aria-hidden="true"
          className="pt-4 border-t border-white/10 flex items-baseline justify-between select-none overflow-hidden"
        >
          <div className="flex items-baseline font-headline text-[clamp(4rem,15vw,13.5rem)] leading-[0.82] tracking-[-0.06em] font-semibold text-white/95">
            {WORDMARK_LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                whileHover={{ y: -14, rotate: idx % 2 === 0 ? -4 : 4, color: '#3FC7F3' }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="inline-block cursor-pointer"
              >
                {char}
              </motion.span>
            ))}
            <span className="mint-dot">.</span>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-sm text-[#8b9692]">© 2026 BigStep Technologies</span>
          <div className="flex items-center gap-3 font-body text-sm text-[#8b9692]">
            <button
              type="button"
              onClick={() => onOpenLegal('security')}
              className="hover:text-[#3FC7F3] transition-colors cursor-pointer"
            >
              Security &amp; SOC2
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#3FC7F3] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#3FC7F3] transition-colors cursor-pointer"
            >
              Terms &amp; Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
