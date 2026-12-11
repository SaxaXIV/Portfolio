import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useTransition } from '../context/TransitionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { downloadResumePdf } from '../utils/downloadResume';

function CrosshairGridCell({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="swiss-cell group grid h-full w-full cursor-pointer grid-cols-2 grid-rows-2 transition-colors hover:bg-[var(--bg-page)]"
    >
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="flex items-center justify-center border-[0.5px] border-[var(--border-soft,var(--border-hairline))]"
        >
          <span
            aria-hidden="true"
            className="star-box-glyph select-none font-mono text-[11px] font-light text-[var(--ink-muted)] opacity-40"
          >
            +
          </span>
        </div>
      ))}
    </div>
  );
}

function PixelAsteriskIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      {/* Stepped pixel 8-point asterisk matching Reference A hero star */}
      <rect x="15" y="3" width="2" height="26" />
      <rect x="3" y="15" width="26" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="19" y="19" width="2" height="2" />
      <rect x="21" y="21" width="2" height="2" />
      <rect x="23" y="23" width="2" height="2" />
      <rect x="23" y="7" width="2" height="2" />
      <rect x="21" y="9" width="2" height="2" />
      <rect x="19" y="11" width="2" height="2" />
      <rect x="11" y="19" width="2" height="2" />
      <rect x="9" y="21" width="2" height="2" />
      <rect x="7" y="23" width="2" height="2" />
    </svg>
  );
}

function PixelStepArrowIcon({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <rect x="23" y="6" width="3" height="3" />
      <rect x="20" y="9" width="3" height="3" />
      <rect x="17" y="12" width="3" height="3" />
      <rect x="14" y="15" width="3" height="3" />
      <rect x="11" y="18" width="3" height="3" />
      <rect x="7" y="11" width="3" height="14" />
      <rect x="7" y="22" width="14" height="3" />
    </svg>
  );
}

const DIGIT_TARGETS = [2, 0, 2, 6];

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const odometerRefs = useRef([]);
  const hasPlayedRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const { openCard, collectedCount, totalCount } = useCollection();
  const { triggerTransition, triggerBgPulse } = useTransition();
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const portrait = getMediaAsset('profile1.jpg');

  const rollOdometer = useCallback(
    (fast = false) => {
      if (reducedMotion) return;
      DIGIT_TARGETS.forEach((digit, idx) => {
        const strip = odometerRefs.current[idx];
        if (!strip) return;
        const targetPercent = -digit * 10;
        gsap.fromTo(
          strip,
          { yPercent: fast ? 0 : -90 },
          {
            yPercent: targetPercent,
            duration: fast ? 0.65 + idx * 0.08 : 1.35 + idx * 0.22,
            delay: fast ? idx * 0.04 : 0.35 + idx * 0.08,
            ease: 'power3.out',
          }
        );
      });
    },
    [reducedMotion]
  );

  // Reference A entrance choreography synced with Preloader lift (`ready === true`)
  useEffect(() => {
    if (!ready || hasPlayedRef.current || !heroRef.current) return undefined;
    hasPlayedRef.current = true;

    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-mask]', {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-hero-pop]', {
        scale: 0.45,
        autoAlpha: 0,
        duration: 0.95,
        stagger: { amount: 0.42, from: 'random' },
        ease: 'elastic.out(1, 0.78)',
        delay: 0.22,
        clearProps: 'transform,opacity,visibility',
      });

      gsap.from('[data-hero-cell]', {
        opacity: 0,
        duration: 0.55,
        stagger: 0.025,
        ease: 'power2.out',
        delay: 0.12,
        clearProps: 'opacity',
      });

      gsap.from('[data-mobile-hero-reveal]', {
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Reference A social/portrait color entrance flash -> settle grayscale
      gsap.fromTo(
        '[data-hero-color-flash]',
        { filter: 'grayscale(0)', scale: 1.08, rotate: -3, opacity: 1 },
        {
          filter: 'grayscale(1)',
          scale: 1,
          rotate: 0,
          opacity: 0.82,
          duration: 1.15,
          delay: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,filter,opacity',
        }
      );
    }, heroRef);

    rollOdometer(false);

    return () => ctx.revert();
  }, [ready, reducedMotion, rollOdometer]);

  const scrollToSection = (id, label, e) => {
    triggerTransition({
      label,
      clickEvent: e,
      onMidpoint: () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      },
    });
  };

  const handleOpenCardTransition = (slug, label, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerTransition({
      label,
      clickEvent: e,
      onMidpoint: () => openCard(slug, rect, 'expand', { collectOnOpen: false }),
    });
  };

  const handleDownloadPdf = async (e) => {
    triggerBgPulse(e);
    await downloadResumePdf();
    setPdfDownloaded(true);
    setTimeout(() => setPdfDownloaded(false), 2600);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      data-scroll-theme="theme-1"
      className="relative bg-[var(--bg-page)] pb-12 pt-2 sm:pb-16 lg:px-10 lg:pb-20 lg:pt-0"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        {/* ==================== DESKTOP (lg+): EXACT 8x4 OPEN-AIR SWISS GRID (Reference A) ==================== */}
        <div className="relative hidden lg:block">
          <div className="swiss-grid-container grid grid-cols-8">
            {/* ROW 1 */}
            {/* [1/1] SAXA XIV Monogram */}
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell flex aspect-square cursor-pointer flex-col justify-between p-3.5 transition-colors hover:bg-[var(--bg-page)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                SAXA
              </span>
              <span className="font-serif text-3xl italic text-[var(--ink-primary)]">XIV</span>
            </div>

            {/* [1/2] Collector Reticle Interactive Tile (inspired by Reference A type-snake) */}
            <button
              type="button"
              data-hero-pop
              onClick={(e) => scrollToSection('collection', 'THE ARCHIVE · 14 CARDS', e)}
              aria-label="Jump to interactive 14-card collectible archive"
              className="swiss-cell group relative flex aspect-square flex-col items-center justify-center p-3 transition-colors hover:bg-[var(--bg-page)]"
            >
              <span className="relative flex h-12 w-12 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-[var(--ink-muted)] transition-colors group-hover:border-[#C99A00]" />
                <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-b-2 border-r-2 border-[var(--ink-muted)] transition-colors group-hover:border-[#C99A00]" />
                <span className="font-serif text-xl italic text-[var(--ink-primary)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  XIV
                </span>
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--ink-muted)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {String(collectedCount).padStart(2, '0')}/{totalCount} PACKS
              </span>
            </button>

            {/* [1/3] Portrait Tile (profile1.jpg) with Color Flash & Grayscale Hover */}
            <button
              type="button"
              data-hero-pop
              onClick={(e) => handleOpenCardTransition('the-developer', '01 · THE DEVELOPER', e)}
              aria-label="Open Card 01 The Developer profile"
              className="swiss-cell group relative aspect-square overflow-hidden p-2.5 transition-colors hover:bg-[var(--bg-page)]"
            >
              <div
                data-hero-color-flash
                className="relative h-full w-full overflow-hidden grayscale transition-all duration-500 group-hover:rotate-[-3deg] group-hover:scale-105 group-hover:grayscale-0"
              >
                {portrait.isReal && portrait.src ? (
                  <img
                    src={portrait.src}
                    alt="Joshua Kyle C. Dimayuga portrait"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#EFEEEB] font-serif text-2xl">
                    JKD
                  </div>
                )}
              </div>
              <span className="absolute bottom-2 right-2 border border-black/15 bg-[#FFFFFF]/95 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-[#030303]">
                PROFILE
              </span>
            </button>

            {/* [1/4] 2x2 Crosshair Cell */}
            <div data-hero-cell className="aspect-square">
              <CrosshairGridCell onClick={triggerBgPulse} />
            </div>

            {/* [1/5] & [1/6] Clean Spacer Cells */}
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />

            {/* [1/7] 2x2 Vertical Rolling Odometer 2026 */}
            <div
              data-hero-pop
              onMouseEnter={() => rollOdometer(true)}
              onClick={triggerBgPulse}
              aria-label="Portfolio year 2026"
              className="swiss-cell grid aspect-square cursor-pointer grid-cols-2 grid-rows-2 transition-colors hover:bg-[var(--bg-page)]"
            >
              {DIGIT_TARGETS.map((_, idx) => (
                <div
                  key={idx}
                  className="relative overflow-hidden border-[0.5px] border-[var(--border-soft,var(--border-hairline))]"
                >
                  <div
                    ref={(el) => {
                      odometerRefs.current[idx] = el;
                    }}
                    className="flex h-[1000%] flex-col"
                    style={{ transform: reducedMotion ? `translateY(-${DIGIT_TARGETS[idx] * 10}%)` : undefined }}
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                      <span
                        key={num}
                        className="flex h-[10%] items-center justify-center font-mono text-base font-medium text-[var(--ink-muted)]"
                      >
                        {num}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* [1/8] Vertical Rotated Discipline Tag */}
            <div
              data-hero-pop
              onClick={triggerBgPulse}
              className="swiss-cell flex aspect-square cursor-pointer items-center justify-center p-2 transition-colors hover:bg-[var(--bg-page)]"
            >
              <span
                className="whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--ink-secondary)]"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                WEB · UI/UX · QA
              </span>
            </div>

            {/* ROW 2 (Hero Name sits cleanly over Row 2) */}
            {/* [2/1] LinkedIn Icon Cell */}
            <a
              href={PROFILE.contact.socials[1]?.url || 'https://www.linkedin.com/in/kyledimayuga/'}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-pop
              aria-label="LinkedIn profile"
              className="swiss-cell group flex aspect-square items-center justify-center transition-colors hover:bg-[var(--bg-page)]"
            >
              <span
                data-hero-color-flash
                className="flex h-10 w-10 items-center justify-center rounded-[4px] border-2 border-[#0A66C2] bg-[#0A66C2] font-sans text-sm font-bold text-white grayscale transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:grayscale-0"
              >
                in
              </span>
            </a>

            {/* [2/2]..[2/7] */}
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={`r2-${idx}`}
                data-hero-cell
                onClick={triggerBgPulse}
                className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
              />
            ))}

            {/* [2/8] 2x2 Crosshair Cell */}
            <div data-hero-cell className="aspect-square">
              <CrosshairGridCell onClick={triggerBgPulse} />
            </div>

            {/* ROW 3 */}
            {/* [3/1] 2x2 Crosshair Cell */}
            <div data-hero-cell className="aspect-square">
              <CrosshairGridCell onClick={triggerBgPulse} />
            </div>

            {/* [3/2]..[3/4] */}
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={`r3-${idx}`}
                data-hero-cell
                onClick={triggerBgPulse}
                className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
              />
            ))}

            {/* [3/5] Direct Email Tile */}
            <button
              type="button"
              data-hero-pop
              onClick={(e) => handleOpenCardTransition('lets-connect', '14 · LET’S CONNECT', e)}
              aria-label="Open Contact dossier"
              className="swiss-cell group flex aspect-square items-center justify-center transition-colors hover:bg-[var(--bg-page)]"
            >
              <span
                data-hero-color-flash
                className="flex h-10 w-12 items-center justify-center rounded-[4px] border-2 border-[#030303] bg-[#FFF8DC] font-mono text-xs font-bold text-[#030303] grayscale transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:grayscale-0"
              >
                @
              </span>
            </button>

            {/* [3/6] & [3/7] Cells behind Hero Bio */}
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />

            {/* [3/8] Bold Pixel Down-Left Arrow Tile -> Scrolls to #projects */}
            <button
              type="button"
              data-hero-pop
              onClick={(e) => scrollToSection('projects', 'SELECTED WORK', e)}
              aria-label="Scroll down to selected projects"
              className="swiss-cell group flex aspect-square items-center justify-center transition-colors hover:bg-[var(--bg-page)]"
            >
              <PixelStepArrowIcon className="h-11 w-11 text-[var(--ink-primary)] transition-transform duration-300 group-hover:-translate-x-1 group-hover:translate-y-1" />
            </button>

            {/* ROW 4 */}
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />

            {/* [4/2] Continuously Spinning Pixel Asterisk */}
            <div
              data-hero-pop
              onClick={triggerBgPulse}
              className="swiss-cell flex aspect-square cursor-pointer items-center justify-center transition-colors hover:bg-[var(--bg-page)]"
            >
              <PixelAsteriskIcon className="spin-slow h-11 w-11 text-[var(--ink-muted)]" />
            </div>

            {/* [4/3] GitHub Tile */}
            <a
              href={PROFILE.contact.socials[0]?.url || 'https://github.com/SaxaXIV'}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-pop
              aria-label="GitHub profile"
              className="swiss-cell group flex aspect-square items-center justify-center transition-colors hover:bg-[var(--bg-page)]"
            >
              <span
                data-hero-color-flash
                className="flex h-10 w-10 items-center justify-center rounded-[4px] border-2 border-[#030303] bg-[#030303] font-mono text-xs font-bold text-[#F5C400] grayscale transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:grayscale-0"
              >
                &lt;/&gt;
              </span>
            </a>

            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />

            {/* [4/5] 2x2 Crosshair Cell */}
            <div data-hero-cell className="aspect-square">
              <CrosshairGridCell onClick={triggerBgPulse} />
            </div>

            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />
            <div
              data-hero-cell
              onClick={triggerBgPulse}
              className="swiss-cell aspect-square cursor-pointer transition-colors hover:bg-[var(--bg-page)]"
            />
          </div>

          {/* ===== OVERLAY ROW 2: Monumental Single-Line Editorial Display Name (Reference A placement) ===== */}
          <div className="pointer-events-none absolute inset-x-0 top-[25%] flex h-[25%] items-center justify-center px-6">
            <h1 className="overflow-hidden text-center font-serif text-[clamp(3.3rem,6.4vw,6.1rem)] font-extralight leading-none tracking-[-0.03em] text-[var(--ink-primary)]">
              <span data-hero-mask className="block whitespace-nowrap">
                J<span className="italic">o</span>sh<span className="italic">ua</span> K
                <span className="italic">yl</span>e{' '}
                <span className="mx-1">
                  C. D<span className="italic">ima</span>y<span className="italic">ug</span>a
                </span>
              </span>
            </h1>
          </div>

          {/* ===== OVERLAY ROW 3 RIGHT (Cols 6-7): Editorial Hero Bio ===== */}
          <div className="pointer-events-auto absolute left-[63.5%] top-[53%] max-w-[320px] pr-2">
            <div className="overflow-hidden">
              <p data-hero-mask className="font-sans text-[15px] leading-[1.42] text-[var(--ink-primary)]">
                <span className="font-medium">{PROFILE.primaryHeadline}</span> {PROFILE.secondaryHeadline}
              </p>
            </div>
            <div className="mt-2 overflow-hidden">
              <p
                data-hero-mask
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
              >
                {PROFILE.stats.map((s) => `${s.value} ${s.label}`).join(' · ')}
              </p>
            </div>
          </div>

          {/* ===== OVERLAY ROW 3 LEFT (Cols 2-4): Recruiter Instant Actions ===== */}
          <div className="pointer-events-auto absolute left-[13.5%] top-[54%] flex max-w-[440px] flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={(e) => scrollToSection('projects', 'SELECTED WORK', e)}
              className="group inline-flex items-center gap-1.5 bg-[#030303] px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#FFFFFF] transition hover:bg-[#C99A00] hover:text-[#030303]"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={(e) => handleOpenCardTransition('the-credentials', '12 · THE CREDENTIALS', e)}
              className="inline-flex items-center gap-1 border-b border-black/25 pb-0.5 font-serif text-lg italic text-[var(--ink-primary)] transition hover:border-[#C99A00] hover:text-[#7A5C00]"
            >
              View Résumé
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1 border-b border-black/25 pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] transition hover:border-[#030303] hover:text-[var(--ink-primary)]"
            >
              <Download className="h-3 w-3 text-[#C99A00]" />
              <span>{pdfDownloaded ? 'Downloaded!' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => scrollToSection('collection', 'THE EXPERIENCE COLLECTION', e)}
              className="inline-flex items-center gap-1 border-b border-[#C99A00]/60 pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7A5C00] transition hover:text-[#030303]"
            >
              Explore 14 Cards ↗
            </button>
          </div>
        </div>

        {/* ==================== MOBILE & TABLET (< lg): INTENTIONAL 3-COLUMN SWISS COMPOSITION ==================== */}
        <div className="lg:hidden">
          <div className="swiss-grid-container grid grid-cols-3">
            <div data-mobile-hero-reveal className="swiss-cell flex aspect-square flex-col justify-between p-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                SAXA
              </span>
              <span className="font-serif text-3xl italic text-[var(--ink-primary)]">XIV</span>
            </div>

            <button
              type="button"
              data-mobile-hero-reveal
              onClick={(e) => handleOpenCardTransition('the-developer', '01 · THE DEVELOPER', e)}
              aria-label="Open Card 01 The Developer profile"
              className="swiss-cell relative aspect-square overflow-hidden p-2 transition-transform active:scale-95"
            >
              {portrait.isReal && portrait.src ? (
                <img
                  src={portrait.src}
                  alt="Joshua Kyle C. Dimayuga portrait"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-serif text-2xl">
                  JKD
                </div>
              )}
              <span className="absolute bottom-1.5 right-1.5 border border-black/15 bg-[#FFFFFF]/95 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-[#030303]">
                PROFILE
              </span>
            </button>

            <div data-mobile-hero-reveal className="swiss-cell flex aspect-square min-h-[118px] items-center justify-center p-1">
              <span
                className="whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                WEB · UI/UX · QA
              </span>
            </div>

            <div className="swiss-cell col-span-3 px-4 py-7 sm:px-6">
              <p data-mobile-hero-reveal className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                {PROFILE.brand} — {PROFILE.contact.location} // 2026
              </p>
              <h1 data-mobile-hero-reveal className="font-serif text-[clamp(2.8rem,10.5vw,4.5rem)] leading-[0.94] tracking-[-0.03em] text-[var(--ink-primary)]">
                J<span className="italic">o</span>sh<span className="italic">ua</span> K
                <span className="italic">yl</span>e
                <br />
                C. D<span className="italic">ima</span>y<span className="italic">ug</span>a
              </h1>
              <p data-mobile-hero-reveal className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                <strong className="font-medium text-[var(--ink-primary)]">
                  {PROFILE.primaryHeadline}
                </strong>{' '}
                {PROFILE.secondaryHeadline}
              </p>

              <div data-mobile-hero-reveal className="mt-4 flex flex-wrap gap-2">
                {PROFILE.stats.map((stat) => (
                  <span
                    key={stat.label}
                    className="border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  >
                    {stat.value} {stat.label}
                  </span>
                ))}
              </div>

              <div data-mobile-hero-reveal className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={(e) => scrollToSection('projects', 'SELECTED WORK', e)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#030303] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] transition-transform active:scale-95"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => handleOpenCardTransition('the-credentials', '12 · THE CREDENTIALS', e)}
                  className="min-h-[44px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-transform active:scale-95"
                >
                  View Résumé
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-transform active:scale-95"
                >
                  <Download className="h-3.5 w-3.5 text-[#C99A00]" />
                  <span>{pdfDownloaded ? 'Downloaded!' : 'Download PDF'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
