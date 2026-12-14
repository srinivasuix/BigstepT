import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function scrollToAnchor(target: string | HTMLElement) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, {
      offset: -70,
      duration: 1.6,
      easing: (x) => 1 - Math.pow(1 - x, 4),
    });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function refreshScrollLayout(delayMs = 80) {
  window.setTimeout(() => {
    ScrollTrigger.refresh();
    activeLenis?.resize();
  }, delayMs);
}

export function setSmoothScrollPaused(paused: boolean) {
  if (!activeLenis) return;
  if (paused) {
    activeLenis.stop();
  } else {
    activeLenis.start();
  }
}

export function useMintScrollChoreography(isModalOpen: boolean) {
  useEffect(() => {
    setSmoothScrollPaused(isModalOpen);
  }, [isModalOpen]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.config({ force3D: true });
    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Overlapping .sheet curtain panels: incoming section slides cleanly over previous section,
      // while the previous section sinks slightly and dims under its .veil overlay.
      const sheets = gsap.utils.toArray<HTMLElement>('.sheet');
      sheets.forEach((sheet) => {
        const prev = sheet.previousElementSibling as HTMLElement | null;
        if (!prev) return;

        const host =
          prev.tagName === 'MAIN'
            ? (prev.lastElementChild as HTMLElement | null)
            : prev;
        if (!host) return;

        const veil = host.querySelector<HTMLElement>(':scope > .veil');
        const targetOpacity = host.dataset.tone === 'ink' ? 0.52 : 0.28;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sheet,
            start: 'clamp(top bottom)',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          host,
          { y: 0 },
          { y: () => window.innerHeight * 0.16, ease: 'none' },
          0,
        );

        if (veil) {
          tl.fromTo(veil, { opacity: 0 }, { opacity: targetOpacity, ease: 'none' }, 0);
        }
      });

      // Hero centerpiece subtle upward drift & fade as the white intro sheet glides up over it
      const heroSection = document.querySelector<HTMLElement>('.hero-section');
      const heroInner = document.querySelector<HTMLElement>('.hero-scroll-inner');
      if (heroSection && heroInner) {
        gsap.to(heroInner, {
          yPercent: -14,
          opacity: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom 25%',
            scrub: true,
          },
        });
      }
    });

    // Smooth Lenis anchor link scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const dest = document.querySelector<HTMLElement>(href);
      if (!dest) return;
      e.preventDefault();
      scrollToAnchor(dest);
    };

    document.addEventListener('click', handleAnchorClick);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', handleLoad);
      document.removeEventListener('click', handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);
}
