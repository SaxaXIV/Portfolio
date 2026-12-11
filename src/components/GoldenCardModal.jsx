import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Crown, Download, ExternalLink, Sparkles, X } from 'lucide-react';
import { GOLDEN_XIV_CARD } from '../data/cards';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';
import { useCardTilt } from '../hooks/useCardTilt';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import { downloadGoldenCardPng } from '../utils/goldenCardPng';

const PARTICLES = [
  { left: '10%', top: '18%', dur: '2.8s', delay: '0.1s' },
  { left: '84%', top: '14%', dur: '3.4s', delay: '0.4s' },
  { left: '18%', top: '78%', dur: '3.1s', delay: '0.7s' },
  { left: '88%', top: '72%', dur: '2.9s', delay: '0.2s' },
  { left: '50%', top: '8%', dur: '3.5s', delay: '0.5s' },
];

export default function GoldenCardModal() {
  const { isGoldenOpen, isGoldenUnlocked, completedAt, closeDetail } = useCollection();
  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const [downloaded, setDownloaded] = useState(false);
  const isClosingRef = useRef(false);

  const { elementRef: cardRef, handlers } = useCardTilt({
    enabled: finePointer && !reducedMotion && isGoldenOpen,
    maxTilt: 10,
    liftY: -4,
    scale: 1.015,
    damping: 0.14,
  });

  const linkedin = PROFILE.contact.socials.find((s) => s.label === 'LinkedIn');

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    if (reducedMotion || !dialogRef.current || !backdropRef.current) {
      closeDetail();
      return;
    }
    isClosingRef.current = true;
    gsap.to(dialogRef.current, {
      scale: 0.94,
      y: 14,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        isClosingRef.current = false;
        closeDetail();
      },
    });
  }, [closeDetail, reducedMotion]);

  useEffect(() => {
    if (!isGoldenOpen || !isGoldenUnlocked) return undefined;
    isClosingRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      if (!reducedMotion && dialogRef.current && backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'opacity' }
        );
        gsap.fromTo(
          dialogRef.current,
          { opacity: 0, scale: 0.9, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    });

    const focusTimer = setTimeout(() => dialogRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      ctx.revert();
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isGoldenOpen, isGoldenUnlocked, handleClose, reducedMotion]);

  if (!isGoldenOpen || !isGoldenUnlocked) return null;

  const formattedDate = completedAt
    ? new Date(completedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });

  const handleDownload = () => {
    const ok = downloadGoldenCardPng(completedAt);
    if (ok) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2600);
    }
  };

  return (
    <div
      ref={backdropRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain bg-[#040404]/92 p-3 py-6 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {/* Subtle celebratory gold particles (CSS-only, paused under reduced-motion) */}
      {!reducedMotion &&
        PARTICLES.map((p, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="golden-particle pointer-events-none fixed h-1.5 w-1.5 rounded-full bg-[#F5C400]"
            style={{
              left: p.left,
              top: p.top,
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          />
        ))}

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="golden-card-title"
        tabIndex={-1}
        className="relative w-full max-w-lg rounded-2xl border border-[#F5C400]/70 bg-[#0D0B06] p-5 text-white shadow-[0_0_70px_rgba(245,196,0,0.28)] outline-none sm:p-7"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
            <Crown className="h-4 w-4" />
            Legendary Unlock
          </span>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close The Golden XIV dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#191919] text-white transition hover:border-[#F5C400] hover:text-[#F5C400]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Metallic Gold Collector Card with Inertial 3D Tilt */}
        <div
          ref={cardRef}
          {...handlers}
          className="card-slab-3d card-chamfer relative overflow-hidden border-2 border-[#F5C400] bg-gradient-to-br from-[#292009] via-[#15120B] to-[#231B07] p-6 text-center sm:p-8"
        >
          <div
            aria-hidden="true"
            className="golden-sweep-line pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFE082]/25 to-transparent"
          />
          <div aria-hidden="true" className="card-prism-foil pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="card-foil-sheen pointer-events-none absolute inset-0" />

          <div className="relative z-10">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFE082]">
              <span>{GOLDEN_XIV_CARD.editionLabel}</span>
              <span className="bg-[#F5C400] px-2 py-0.5 font-bold text-[#030303]">
                {GOLDEN_XIV_CARD.rarity}
              </span>
            </div>

            <div className="mx-auto my-6 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#F5C400] bg-[#110E06] shadow-[0_0_30px_rgba(245,196,0,0.3)]">
              <span className="font-mono text-[10px] tracking-[0.26em] text-[#FFE082]">SAXA</span>
              <span className="font-serif text-4xl italic text-[#F5C400]">XIV</span>
            </div>

            <h2
              id="golden-card-title"
              className="font-serif text-3xl tracking-wide text-[#FFE082] sm:text-4xl"
            >
              {GOLDEN_XIV_CARD.title}
            </h2>
            <p className="mt-1 font-serif text-lg italic text-[#F5C400]">
              {GOLDEN_XIV_CARD.subtitle}
            </p>

            <div className="mx-auto my-5 h-[1px] w-32 bg-[#F5C400]/50" />

            <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#F5F5F5]">
              “{GOLDEN_XIV_CARD.message}”
            </p>
            <p className="mt-4 font-serif text-lg text-[#FFE082]">{GOLDEN_XIV_CARD.owner}</p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#F5C400]/30 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D8B45A]">
              <span>{GOLDEN_XIV_CARD.number} COLLECTED</span>
              <span>COMPLETED {formattedDate.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-[#F5C400] bg-[#F5C400] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#030303] transition hover:bg-[#FFE082]"
          >
            {downloaded ? <Sparkles className="h-4 w-4" /> : <Download className="h-4 w-4" />}
            <span>{downloaded ? 'PNG Downloaded!' : 'Download Card PNG'}</span>
          </button>

          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 border border-white/25 bg-[#191919] px-4 py-3 font-mono text-xs uppercase tracking-wider text-white transition hover:border-[#F5C400] hover:text-[#F5C400]"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
