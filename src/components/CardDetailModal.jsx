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
  const { activeCard, closeDetail, openCard, transitionMeta, collectedCount, totalCount } =
    useCollection();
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

  // Reset scroll & run FLIP expansion (on initial open) or directional slide (on Next/Prev)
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

        const origin = transitionMeta?.originRect;
        const target = dialogRef.current.getBoundingClientRect();

        if (origin && target.width > 0 && target.height > 0) {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060606]/92 p-2 backdrop-blur-md sm:p-5"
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
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#0B0B0B] shadow-[0_30px_90px_rgba(0,0,0,0.9)] outline-none"
      >
        {/* Top Docked Physical Mini-Card Chrome */}
        <div className="relative border-b border-[#303030] bg-gradient-to-r from-[#16130B] via-[#111111] to-[#111111] px-4 py-4 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-4">
              {/* Docked Tilted Miniature Physical Card Replica */}
              <div className="relative hidden shrink-0 sm:block">
                <div
                  ref={miniCardRef}
                  className="card-chamfer h-16 w-12 -rotate-6 overflow-hidden border border-[#F5C400] bg-[#191919] p-1 shadow-lg"
                >
                  {miniAsset.isReal && miniAsset.src ? (
                    <img
                      src={miniAsset.src}
                      alt=""
                      className={`h-full w-full rounded-[2px] object-cover ${
                        activeCard.mediaPosition || 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[#101010] p-1">
                      <span className="font-mono text-[8px] font-bold text-[#F5C400]">
                        {activeCard.number}
                      </span>
                      <span className="font-display text-[9px] font-bold text-[#F5F5F5]">XIV</span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close card detail dialog"
                  className="absolute -bottom-1.5 -right-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#F5C400] bg-[#080808] text-[#F5C400] shadow transition hover:bg-[#F5C400] hover:text-[#080808]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                  <span className="font-semibold text-[#F5C400]">{activeCard.number} / 14</span>
                  <span className="text-[#505050]">·</span>
                  <span className="text-[#A0A0A0]">{activeCard.category}</span>
                  <span className={`rounded border px-1.5 py-0.5 text-[9.5px] ${rarity.badgeClass}`}>
                    {rarity.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#F5C400]">
                    <CheckCircle2 className="h-3 w-3" />
                    Collected ({collectedCount}/{totalCount})
                  </span>
                </div>
                <h2
                  id="detail-modal-title"
                  className="mt-1 truncate font-display text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl"
                >
                  {activeCard.title}{' '}
                  <span className="font-serif font-normal italic text-[#F5C400]">
                    — {activeCard.serifAccent}
                  </span>
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                aria-label="Copy shareable link to this card"
                className="inline-flex items-center gap-1.5 rounded border border-[#303030] bg-[#191919] px-3 py-1.5 font-mono text-[11px] text-[#A0A0A0] transition hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                {linkCopied ? (
                  <Check className="h-3.5 w-3.5 text-[#F5C400]" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{linkCopied ? 'Link Copied' : 'Share URL'}</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close card detail dialog"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#303030] bg-[#191919] text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Card Dossier Content */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          {DetailView && <DetailView card={activeCard} />}
        </div>

        {/* Bottom Prev / Next Card Bar */}
        <div className="flex items-center justify-between gap-3 border-t border-[#303030] bg-[#111111] px-4 py-3 sm:px-7">
          {prevCard && (
            <button
              type="button"
              onClick={() => openCard(prevCard, null, 'prev')}
              className="inline-flex min-w-0 items-center gap-2 rounded border border-[#303030] bg-[#191919] px-3.5 py-2 text-left font-mono text-xs text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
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
              className="inline-flex min-w-0 items-center gap-2 rounded border border-[#F5C400]/70 bg-[#181408] px-3.5 py-2 text-right font-mono text-xs text-[#FFE082] transition hover:bg-[#F5C400] hover:text-[#080808]"
            >
              <span className="truncate">
                Next Card: {nextCard.number} · {nextCard.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
