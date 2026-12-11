import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronsRight, Scissors, Sparkles, X } from 'lucide-react';
import { RARITY_CONFIG } from '../data/cards';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import CardVisual from './CardVisual';

const RIP_THRESHOLD = 72;

export default function PackRipModal() {
  const { rippingCard, cancelPackRip, completePackRip } = useCollection();
  const reducedMotion = useReducedMotion();

  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const packRef = useRef(null);
  const topCapRef = useRef(null);
  const revealCardRef = useRef(null);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);
  const rippedRef = useRef(false);

  const [tearPct, setTearPct] = useState(0);
  const [isRipped, setIsRipped] = useState(false);

  const card = rippingCard?.card || null;
  const rarity = card ? RARITY_CONFIG[card.rarity] || RARITY_CONFIG.STANDARD : RARITY_CONFIG.STANDARD;

  const triggerRipSequence = useCallback(() => {
    if (rippedRef.current || !card) return;
    rippedRef.current = true;
    setTearPct(100);
    setIsRipped(true);

    if (reducedMotion || !topCapRef.current || !revealCardRef.current) {
      const rect = revealCardRef.current?.getBoundingClientRect() || null;
      completePackRip(rect);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        const rect = revealCardRef.current?.getBoundingClientRect() || null;
        completePackRip(rect);
      },
    });

    tl.to(topCapRef.current, {
      y: -96,
      x: 24,
      rotate: -14,
      opacity: 0,
      duration: 0.34,
      ease: 'power3.in',
    }).fromTo(
      revealCardRef.current,
      { y: 36, scale: 0.92, opacity: 0.6 },
      { y: -12, scale: 1.03, opacity: 1, duration: 0.38, ease: 'power3.out' },
      '-=0.16'
    );
  }, [card, completePackRip, reducedMotion]);

  useEffect(() => {
    if (!card) {
      setTearPct(0);
      setIsRipped(false);
      rippedRef.current = false;
      draggingRef.current = false;
      return undefined;
    }

    setTearPct(0);
    setIsRipped(false);
    rippedRef.current = false;
    draggingRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      if (!reducedMotion && dialogRef.current && backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
        );
        gsap.fromTo(
          dialogRef.current,
          { y: 24, scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    });

    const focusTimer = setTimeout(() => dialogRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cancelPackRip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      ctx.revert();
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [card, cancelPackRip, reducedMotion]);

  if (!card) return null;

  const updatePctFromClientX = (clientX) => {
    if (!trackRef.current || rippedRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    const usable = Math.max(1, rect.width - 48);
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left - 24) / usable) * 100));
    setTearPct(pct);
    return pct;
  };

  const handlePointerDown = (e) => {
    if (rippedRef.current) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pct = updatePctFromClientX(e.clientX);
    if (pct >= RIP_THRESHOLD) {
      draggingRef.current = false;
      triggerRipSequence();
    }
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || rippedRef.current) return;
    const pct = updatePctFromClientX(e.clientX);
    if (pct >= RIP_THRESHOLD) {
      draggingRef.current = false;
      triggerRipSequence();
    }
  };

  const handlePointerUp = (e) => {
    if (!draggingRef.current || rippedRef.current) return;
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if not captured
    }
    const pct = updatePctFromClientX(e.clientX);
    if (pct >= RIP_THRESHOLD) {
      triggerRipSequence();
    } else {
      setTearPct(0);
    }
  };

  const handleSliderKeyDown = (e) => {
    if (rippedRef.current) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerRipSequence();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = Math.min(100, tearPct + 25);
      setTearPct(next);
      if (next >= RIP_THRESHOLD) {
        triggerRipSequence();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setTearPct((p) => Math.max(0, p - 25));
    }
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060606]/92 p-4 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isRipped) cancelPackRip();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pack-rip-title"
        tabIndex={-1}
        className="relative flex w-full max-w-md flex-col items-center outline-none"
      >
        {/* Top Close Control */}
        <div className="mb-3 flex w-full items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
            Sealed Experience Pack · {card.number} / 14
          </span>
          <button
            type="button"
            onClick={cancelPackRip}
            aria-label="Cancel pack opening"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#303030] bg-[#111111] text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Physical Booster Pack Shell */}
        <div
          ref={packRef}
          className="relative w-full max-w-[336px] select-none"
        >
          {/* Top Removable Crimped Foil Cap */}
          <div
            ref={topCapRef}
            style={{
              transform: !isRipped
                ? `translateY(${(-tearPct * 0.14).toFixed(1)}px) rotate(${(
                    -tearPct * 0.04
                  ).toFixed(2)}deg)`
                : undefined,
            }}
            className="relative z-20 rounded-t-xl border-x-2 border-t-2 border-[#F5C400]/85 bg-gradient-to-b from-[#2A220D] via-[#17130A] to-[#12100A] px-4 pb-3 pt-3 shadow-lg"
          >
            {/* Metallic crimp ridges */}
            <div
              aria-hidden="true"
              className="mb-2 h-2 w-full rounded-sm opacity-45"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #F5C400 0px, #F5C400 2px, transparent 2px, transparent 6px)',
              }}
            />
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFE082]">
              <span>SAXA XIV FOIL</span>
              <span>{rarity.label}</span>
            </div>
          </div>

          {/* Perforated Interactive Slide-to-Rip Tear Track */}
          <div className="relative z-30 -my-1 border-x-2 border-[#F5C400] bg-[#0B0B0B] px-3 py-2.5">
            {/* Glowing tear slit behind track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#F5C400]/30 via-[#FFE082]/40 to-transparent transition-all duration-75"
              style={{ width: `${tearPct}%` }}
            />

            <div
              ref={trackRef}
              role="slider"
              tabIndex={0}
              aria-label={`Slide right to rip open ${card.title} pack`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(tearPct)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleSliderKeyDown}
              className="relative flex h-11 w-full touch-none cursor-grab items-center rounded-full border border-[#F5C400]/70 bg-[#14120B] px-1.5 active:cursor-grabbing"
            >
              {/* Track progress fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 top-1 rounded-full bg-[#F5C400]/20"
                style={{ width: `calc(${tearPct}% )` }}
              />

              <span className="pointer-events-none w-full text-center font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#FFE082]">
                {isRipped ? 'PACK OPENED!' : 'SLIDE TO RIP OPEN →'}
              </span>

              {/* Draggable Golden Tear Handle */}
              <div
                style={{
                  left: `calc(${(tearPct / 100) * 82}% + 4px)`,
                }}
                className="pointer-events-none absolute flex h-8 w-11 items-center justify-center rounded-full border border-[#FFE082] bg-[#F5C400] text-[#080808] shadow-[0_0_18px_rgba(245,196,0,0.45)]"
              >
                <Scissors className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* Lower Booster Pouch & Rising Card Preview */}
          <div
            ref={revealCardRef}
            className="card-chamfer relative z-10 overflow-hidden rounded-b-xl border-x-2 border-b-2 border-[#B89A55] bg-[#141310] p-3 shadow-[0_28px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="card-prism-foil pointer-events-none absolute inset-0 opacity-75" />

            <div className="relative z-10 flex flex-col justify-between border border-[#2C2C2C] bg-[#101010] p-3">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#F5C400]">EXPERIENCE {card.number}/14</span>
                <span className="inline-flex items-center gap-1 text-[#FFE082]">
                  <Sparkles className="h-3 w-3" />
                  {card.category}
                </span>
              </div>

              <div className="aspect-[16/11] w-full overflow-hidden rounded-sm border border-[#2B2B2B] bg-[#080808]">
                <CardVisual card={card} className="h-full w-full" />
              </div>

              <div className="mt-3 text-center">
                <h2
                  id="pack-rip-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]"
                >
                  {card.title}
                </h2>
                <p className="font-serif text-base italic text-[#F5C400]">{card.serifAccent}</p>
                <p className="mt-1.5 text-xs text-[#A0A0A0]">{card.shortDescription}</p>
              </div>

              {/* Lower metallic crimp */}
              <div
                aria-hidden="true"
                className="mt-3 h-2 w-full rounded-sm opacity-35"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #B89A55 0px, #B89A55 2px, transparent 2px, transparent 6px)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Accessible 1-Click Rip Button for Keyboard / Quick Accessibility */}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={triggerRipSequence}
            disabled={isRipped}
            className="inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#F5C400] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#080808] transition hover:bg-[#FFE082] disabled:opacity-60"
          >
            <span>{isRipped ? 'Revealing...' : 'Rip Pack Open'}</span>
            <ChevronsRight className="h-4 w-4" />
          </button>
          <span className="font-mono text-[11px] text-[#A0A0A0]">
            Drag slider or press Enter
          </span>
        </div>
      </div>
    </div>
  );
}
