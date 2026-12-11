import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Link2, X } from 'lucide-react';
import { EXPERIENCE_CARDS, RARITY_CONFIG } from '../data/cards';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import DeveloperDetail from './details/DeveloperDetail';
import ScholarDetail from './details/ScholarDetail';
import TechArsenalDetail from './details/TechArsenalDetail';
import CoffeeMasterDetail from './details/CoffeeMasterDetail';
import AnimatorDetail from './details/AnimatorDetail';
import QaTesterDetail from './details/QaTesterDetail';
import TestingArsenalDetail from './details/TestingArsenalDetail';
import BiteBalanceDetail from './details/BiteBalanceDetail';
import SaxaPortfolioDetail from './details/SaxaPortfolioDetail';
import BeyondFramesDetail from './details/BeyondFramesDetail';
import PhotographyDetail from './details/PhotographyDetail';
import ResumeDetail from './details/ResumeDetail';
import HobbiesDetail from './details/HobbiesDetail';
import ContactDetail from './details/ContactDetail';

const DETAIL_COMPONENT_BY_ID = {
  1: DeveloperDetail,
  2: ScholarDetail,
  3: TechArsenalDetail,
  4: CoffeeMasterDetail,
  5: AnimatorDetail,
  6: QaTesterDetail,
  7: TestingArsenalDetail,
  8: BiteBalanceDetail,
  9: SaxaPortfolioDetail,
  10: BeyondFramesDetail,
  11: PhotographyDetail,
  12: ResumeDetail,
  13: HobbiesDetail,
  14: ContactDetail,
};

export default function CardDetailModal() {
  const {
    activeCard,
    collectedIds,
    closeDetail,
    openCard,
    transitionMeta,
    collectedCount,
    totalCount,
  } = useCollection();
  const reducedMotion = useReducedMotion();
  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const miniCardRef = useRef(null);
  const prevCardIdRef = useRef(null);
  const isClosingRef = useRef(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const currentIdx = activeCard
    ? EXPERIENCE_CARDS.findIndex((c) => c.id === activeCard.id)
    : -1;
  const prevCard =
    currentIdx >= 0
      ? EXPERIENCE_CARDS[(currentIdx - 1 + EXPERIENCE_CARDS.length) % EXPERIENCE_CARDS.length]
      : null;
  const nextCard =
    currentIdx >= 0 ? EXPERIENCE_CARDS[(currentIdx + 1) % EXPERIENCE_CARDS.length] : null;

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    if (reducedMotion || !dialogRef.current || !backdropRef.current) {
      closeDetail();
      return;
    }
    isClosingRef.current = true;
    gsap.to(dialogRef.current, {
      scale: 0.96,
      y: 12,
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        isClosingRef.current = false;
        closeDetail();
      },
    });
  }, [closeDetail, reducedMotion]);

  useLayoutEffect(() => {
    if (!activeCard) {
      prevCardIdRef.current = null;
      return undefined;
    }

    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    setLinkCopied(false);

    const isInitialOpen = prevCardIdRef.current === null;
    const isCardSwitch = prevCardIdRef.current !== null && prevCardIdRef.current !== activeCard.id;
    prevCardIdRef.current = activeCard.id;

    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (isInitialOpen && dialogRef.current && backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: 'power2.out', clearProps: 'opacity' }
        );

        const isMobileSheet = typeof window !== 'undefined' && window.innerWidth < 640;
        const origin = transitionMeta?.originRect;
        const target = dialogRef.current.getBoundingClientRect();

        if (!isMobileSheet && origin && target.width > 0 && target.height > 0) {
          const originCx = origin.left + origin.width / 2;
          const originCy = origin.top + origin.height / 2;
          const targetCx = target.left + target.width / 2;
          const targetCy = target.top + target.height / 2;
          const dx = originCx - targetCx;
          const dy = originCy - targetCy;
          const sx = Math.max(0.28, Math.min(0.85, origin.width / target.width));
          const sy = Math.max(0.32, Math.min(0.85, origin.height / target.height));

          gsap.fromTo(
            dialogRef.current,
            { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.45 },
            {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              duration: 0.36,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        } else {
          gsap.fromTo(
            dialogRef.current,
            { y: 18, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.32,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }

        if (bodyRef.current) {
          gsap.fromTo(
            bodyRef.current,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.28,
              delay: 0.08,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }

        if (miniCardRef.current) {
          gsap.fromTo(
            miniCardRef.current,
            { rotate: -14, scale: 0.82, opacity: 0 },
            {
              rotate: -6,
              scale: 1,
              opacity: 1,
              duration: 0.36,
              delay: 0.08,
              ease: 'power3.out',
              clearProps: 'scale,opacity',
            }
          );
        }
      } else if (isCardSwitch && bodyRef.current) {
        const dir = transitionMeta?.direction === 'prev' ? -1 : 1;
        gsap.fromTo(
          bodyRef.current,
          { x: dir * 26, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.24,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
        if (miniCardRef.current) {
          gsap.fromTo(
            miniCardRef.current,
            { rotate: dir === -1 ? -14 : 4, scale: 0.92 },
            {
              rotate: -6,
              scale: 1,
              duration: 0.28,
              ease: 'power2.out',
              clearProps: 'scale',
            }
          );
        }
      }
    });

    return () => ctx.revert();
  }, [activeCard, reducedMotion, transitionMeta]);

  useEffect(() => {
    if (!activeCard) return undefined;
    isClosingRef.current = false;
    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      dialogRef.current?.focus();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [activeCard, handleClose]);

  if (!activeCard) return null;

  const DetailView = DETAIL_COMPONENT_BY_ID[activeCard.id];
  const rarity = RARITY_CONFIG[activeCard.rarity] || RARITY_CONFIG.STANDARD;
  const miniAsset = getMediaAsset(activeCard.mediaKey);
  const isThisCollected = collectedIds.includes(activeCard.id);

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      setLinkCopied(false);
    }
  };

  return (
    <div
      ref={backdropRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#030303]/70 p-0 backdrop-blur-md sm:items-center sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-black/15 bg-[#FFFFFF] text-[#030303] shadow-[0_32px_90px_rgba(0,0,0,0.32)] outline-none sm:max-h-[94vh] sm:rounded-none"
      >
        {/* Top Docked Physical Mini-Card Chrome (Reference B detail header in Reference A palette) */}
        <div className="relative border-b border-black/10 bg-[#F7F6F2] px-4 py-4 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative hidden shrink-0 sm:block">
                <div
                  ref={miniCardRef}
                  className="card-chamfer h-16 w-12 -rotate-6 overflow-hidden border border-[#C99A00] bg-white p-1 shadow-md"
                >
                  {miniAsset.isReal && miniAsset.src ? (
                    <img
                      src={miniAsset.src}
                      alt=""
                      className={`h-full w-full object-cover ${
                        activeCard.mediaPosition || 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[#141414] p-1">
                      <span className="font-mono text-[8px] font-bold text-[#F5C400]">
                        {activeCard.number}
                      </span>
                      <span className="font-serif text-[9px] italic text-white">XIV</span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close card detail dialog"
                  className="absolute -bottom-1.5 -right-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#030303] bg-white text-[#030303] shadow transition hover:bg-[#030303] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                  <span className="font-semibold text-[#8A6800]">{activeCard.number} / 14</span>
                  <span className="text-black/25">·</span>
                  <span className="text-[#4A4A4A]">{activeCard.category}</span>
                  <span className={`rounded-sm border px-1.5 py-0.5 text-[9.5px] ${rarity.badgeClass}`}>
                    {rarity.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#717171]">
                    <CheckCircle2
                      className={`h-3 w-3 ${isThisCollected ? 'text-[#C99A00]' : 'text-black/25'}`}
                    />
                    {isThisCollected ? 'Collected' : 'Direct Preview'} ({collectedCount}/{totalCount})
                  </span>
                </div>
                <h2
                  id="detail-modal-title"
                  className="mt-1 line-clamp-2 font-serif text-2xl leading-tight tracking-tight text-[#030303] sm:truncate sm:text-4xl"
                >
                  {activeCard.title}{' '}
                  <span className="italic text-[#8A6800]">— {activeCard.serifAccent}</span>
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                aria-label="Copy shareable link to this card"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-black/15 bg-white px-3 py-1.5 font-mono text-[11px] text-[#4A4A4A] transition hover:border-[#030303] hover:text-[#030303] active:scale-95 sm:min-h-0 sm:min-w-0"
              >
                {linkCopied ? (
                  <Check className="h-3.5 w-3.5 text-[#C99A00]" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{linkCopied ? 'Link Copied' : 'Share URL'}</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close card detail dialog"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 bg-white text-[#030303] transition hover:bg-[#030303] hover:text-white active:scale-95 sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Card Dossier Content */}
        <div
          ref={bodyRef}
          data-lenis-prevent
          tabIndex={0}
          aria-label="Experience card dossier details"
          className="flex-1 overflow-y-auto overscroll-contain bg-[#FFFFFF] px-4 py-6 focus:outline-none sm:px-8 sm:py-8"
        >
          {DetailView && <DetailView card={activeCard} />}
        </div>

        {/* Bottom Prev / Next Card Bar */}
        <div
          className="flex items-center justify-between gap-2 border-t border-black/10 bg-[#F7F6F2] px-3 py-3 sm:gap-3 sm:px-7"
          style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          {prevCard && (
            <button
              type="button"
              onClick={() => openCard(prevCard, null, 'prev')}
              className="inline-flex min-h-[44px] min-w-0 flex-1 items-center gap-2 border border-black/15 bg-white px-3 py-2 text-left font-mono text-xs text-[#030303] transition hover:border-[#030303] active:scale-[0.98] sm:flex-initial sm:px-3.5"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {prevCard.number} · {prevCard.title}
              </span>
            </button>
          )}

          {nextCard && (
            <button
              type="button"
              onClick={() => openCard(nextCard, null, 'next')}
              className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-end gap-2 border border-[#030303] bg-[#030303] px-3 py-2 text-right font-mono text-xs text-white transition hover:opacity-85 active:scale-[0.98] sm:flex-initial sm:px-3.5"
            >
              <span className="truncate">
                Next: {nextCard.number} · {nextCard.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
