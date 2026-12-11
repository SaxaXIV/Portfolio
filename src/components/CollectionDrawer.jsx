import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, Circle, Crown, RotateCcw, X } from 'lucide-react';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function CollectionDrawer() {
  const {
    cards,
    collectedIds,
    collectedCount,
    totalCount,
    isGoldenUnlocked,
    isDrawerOpen,
    setIsDrawerOpen,
    openCard,
    openGoldenCard,
    resetCollection,
  } = useCollection();

  const reducedMotion = useReducedMotion();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const backdropRef = useRef(null);
  const drawerRef = useRef(null);
  const backCardLeftRef = useRef(null);
  const backCardFrontRef = useRef(null);
  const isClosingRef = useRef(false);

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    if (reducedMotion || !drawerRef.current || !backdropRef.current) {
      setIsDrawerOpen(false);
      return;
    }
    isClosingRef.current = true;
    gsap.to(drawerRef.current, {
      y: 14,
      scale: 0.97,
      opacity: 0,
      duration: 0.17,
      ease: 'power2.in',
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.17,
      ease: 'power2.in',
      onComplete: () => {
        isClosingRef.current = false;
        setIsDrawerOpen(false);
      },
    });
  }, [reducedMotion, setIsDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) {
      setConfirmingReset(false);
      return undefined;
    }
    isClosingRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      if (!reducedMotion && drawerRef.current && backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
        );
        gsap.fromTo(
          drawerRef.current,
          { y: 20, scale: 0.97, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
        if (backCardLeftRef.current) {
          gsap.fromTo(
            backCardLeftRef.current,
            { rotate: -4, x: -10, opacity: 0 },
            { rotate: -12, x: -28, opacity: 1, duration: 0.42, delay: 0.08, ease: 'power3.out', clearProps: 'opacity' }
          );
        }
        if (backCardFrontRef.current) {
          gsap.fromTo(
            backCardFrontRef.current,
            { rotate: 0, y: 12, opacity: 0 },
            { rotate: 6, y: 0, opacity: 1, duration: 0.42, delay: 0.12, ease: 'power3.out', clearProps: 'opacity' }
          );
        }
      }
    });

    const focusTimer = setTimeout(() => drawerRef.current?.focus(), 10);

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
  }, [isDrawerOpen, handleClose, reducedMotion]);

  if (!isDrawerOpen) return null;

  const handleConfirmReset = () => {
    resetCollection();
    setConfirmingReset(false);
  };

  return (
    <div
      ref={backdropRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#030303]/72 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
        data-lenis-prevent
        className="grid max-h-[92dvh] w-full max-w-5xl overflow-y-auto overflow-x-hidden overscroll-contain rounded-t-2xl border border-black/20 bg-white shadow-2xl outline-none sm:rounded-none md:max-h-[92vh] md:grid-cols-12 md:overflow-hidden"
      >
        {/* Left Dark Fanned Card-Back Panel (Reference B Aside aesthetic) */}
        <div className="relative flex min-w-0 flex-col justify-between overflow-hidden border-b border-black/10 bg-[#111111] p-6 text-white md:col-span-5 md:border-b-0 md:border-r">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#FFE082]">
            <span>SAXA XIV // ARCHIVE</span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close collection drawer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#191919] text-white hover:border-[#F5C400] hover:text-[#F5C400] active:scale-95 md:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative my-8 flex h-44 items-center justify-center sm:h-52">
            <div
              ref={backCardLeftRef}
              className="absolute h-40 w-28 -translate-x-7 -rotate-12 border border-white/20 bg-[#181818] p-3"
            >
              <span className="font-mono text-[10px] text-white/40">XIV</span>
            </div>
            <div
              ref={backCardFrontRef}
              className="relative z-10 flex h-44 w-32 rotate-6 flex-col justify-between border border-[#F5C400] bg-[#191919] p-3.5 shadow-xl"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5C400]">
                SAXA
              </span>
              <div className="text-center font-serif text-3xl italic text-[#F5C400]">XIV</div>
              <span className="text-right font-mono text-[10px] text-[#FFE082]">
                {String(collectedCount).padStart(2, '0')}/{totalCount}
              </span>
            </div>
          </div>

          <div>
            <h2 id="drawer-title" className="font-serif text-3xl text-white">
              {String(collectedCount).padStart(2, '0')} / {totalCount} Collected
            </h2>
            <p className="mt-1.5 font-serif text-base italic text-white/70">
              Rip open all 14 experience packs to unlock THE GOLDEN XIV.
            </p>

            <div className="mt-4 border border-white/15 bg-white/[0.04] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown
                    className={`h-4 w-4 ${isGoldenUnlocked ? 'text-[#F5C400]' : 'text-white/40'}`}
                  />
                  <span className="font-mono text-xs uppercase tracking-wider text-white">
                    THE GOLDEN XIV
                  </span>
                </div>
                {isGoldenUnlocked ? (
                  <button
                    type="button"
                    onClick={openGoldenCard}
                    className="bg-[#F5C400] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#030303] hover:bg-[#FFE082]"
                  >
                    Open Reward
                  </button>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                    Locked
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Paper Checklist & Reset Controls */}
        <div className="flex min-w-0 flex-col bg-white text-[#030303] md:col-span-7 md:max-h-[92vh]">
          <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#717171]">
              All 14 Experience Cards
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close collection drawer"
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white text-[#030303] hover:bg-[#030303] hover:text-white md:flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="flex-1 space-y-2 overflow-y-auto overscroll-contain p-5"
          >
            {cards.map((card) => {
              const collected = collectedIds.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => openCard(card, null, 'expand')}
                  className={`flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition ${
                    collected
                      ? 'border-[#C99A00] bg-[#FFFDF4] hover:bg-[#FFF8DC]'
                      : 'border-black/10 bg-[#FAFAFA] hover:border-black/30'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {collected ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C99A00]" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-black/25" />
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-serif text-lg text-[#030303]">
                        <span className="mr-2 font-mono text-xs text-[#8A6800]">{card.number}</span>
                        {card.title}
                      </p>
                      <p className="truncate font-mono text-[10px] uppercase tracking-wider text-[#717171]">
                        {card.category} · {card.rarity}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#8A6800]">
                    {collected ? 'Collected' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="border-t border-black/10 bg-[#F7F6F2] px-5 py-4"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            {!confirmingReset ? (
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[#4A4A4A]">
                  Progress is saved locally in your browser.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  disabled={collectedCount === 0}
                  className="inline-flex items-center gap-1.5 border border-black/20 bg-white px-3 py-1.5 font-mono text-xs text-[#030303] transition hover:border-[#030303] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Collection</span>
                </button>
              </div>
            ) : (
              <div
                role="alertdialog"
                aria-label="Confirm resetting collection progress"
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-xs font-medium text-[#90211D]">
                  Reset all {collectedCount} collected cards back to 00 / 14?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="border border-black/20 bg-white px-3 py-1.5 font-mono text-xs text-[#030303] hover:border-[#030303]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="border border-[#030303] bg-[#030303] px-3 py-1.5 font-mono text-xs font-semibold text-white hover:opacity-85"
                  >
                    Confirm Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
