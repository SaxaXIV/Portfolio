import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, Scissors, Sparkles } from 'lucide-react';
import { RARITY_CONFIG } from '../data/cards';
import { useCardTilt } from '../hooks/useCardTilt';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import CardVisual from './CardVisual';

const RIP_THRESHOLD = 68;

export default function ExperienceCard({
  card,
  isCollected,
  onOpen,
  deckOffsetClass = '',
  className = '',
}) {
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const rarity = RARITY_CONFIG[card.rarity] || RARITY_CONFIG.STANDARD;

  const topCapRef = useRef(null);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);
  const rippedRef = useRef(false);

  const [tearPct, setTearPct] = useState(0);
  const [isRipping, setIsRipping] = useState(false);
  const [nudgeHint, setNudgeHint] = useState(false);

  // Reset inline rip state if collection is reset back to 00 / 14
  useEffect(() => {
    if (!isCollected) {
      setTearPct(0);
      setIsRipping(false);
      rippedRef.current = false;
      draggingRef.current = false;
      if (topCapRef.current) {
        gsap.set(topCapRef.current, { clearProps: 'transform,opacity' });
      }
    }
  }, [isCollected]);

  const enableTilt = finePointer && !reducedMotion && !isRipping;
  const { elementRef: slabRef, handlers } = useCardTilt({
    enabled: enableTilt,
    maxTilt: isCollected ? 9 : 6,
    liftY: -10,
    scale: 1.02,
    damping: 0.14,
  });

  const triggerInlineRip = useCallback(() => {
    if (rippedRef.current || isCollected) return;
    rippedRef.current = true;
    setTearPct(100);
    setIsRipping(true);

    const rect = slabRef.current?.getBoundingClientRect() || null;

    if (reducedMotion || !topCapRef.current) {
      onOpen(card, rect, 'expand', { collectOnOpen: true });
      return;
    }

    gsap.to(topCapRef.current, {
      y: -76,
      x: 18,
      rotate: -12,
      opacity: 0,
      duration: 0.3,
      ease: 'power3.in',
      onComplete: () => {
        onOpen(card, slabRef.current?.getBoundingClientRect() || rect, 'expand', {
          collectOnOpen: true,
        });
      },
    });
  }, [card, isCollected, onOpen, reducedMotion, slabRef]);

  const updatePctFromClientX = (clientX) => {
    if (!trackRef.current || rippedRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    const usable = Math.max(1, rect.width - 42);
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left - 21) / usable) * 100));
    setTearPct(pct);
    return pct;
  };

  const handleSliderPointerDown = (e) => {
    e.stopPropagation();
    if (isCollected || rippedRef.current) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pct = updatePctFromClientX(e.clientX);
    if (pct >= RIP_THRESHOLD) {
      draggingRef.current = false;
      triggerInlineRip();
    }
  };

  const handleSliderPointerMove = (e) => {
    if (!draggingRef.current || rippedRef.current) return;
    e.stopPropagation();
    const pct = updatePctFromClientX(e.clientX);
    if (pct >= RIP_THRESHOLD) {
      draggingRef.current = false;
      triggerInlineRip();
    }
  };

  const handleSliderPointerUp = (e) => {
    if (!draggingRef.current || rippedRef.current) return;
    e.stopPropagation();
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if not captured
    }
    const pct = updatePctFromClientX(e.clientX);
    if (pct >= RIP_THRESHOLD) {
      triggerInlineRip();
    } else {
      setTearPct(0);
    }
  };

  const handleSliderKeyDown = (e) => {
    if (isCollected || rippedRef.current) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      triggerInlineRip();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      const next = Math.min(100, tearPct + 25);
      setTearPct(next);
      if (next >= RIP_THRESHOLD) triggerInlineRip();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopPropagation();
      setTearPct((p) => Math.max(0, p - 25));
    }
  };

  const handleCardBodyClick = () => {
    if (isCollected) {
      const rect = slabRef.current?.getBoundingClientRect() || null;
      onOpen(card, rect, 'expand');
      return;
    }
    // Sealed card body clicked without sliding: gently pulse & focus the top slide-to-rip seal
    setNudgeHint(true);
    trackRef.current?.focus();
    setTimeout(() => setNudgeHint(false), 900);
  };

  return (
    <article
      className={`group relative transition-transform duration-500 ${deckOffsetClass} ${className}`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <div
        ref={slabRef}
        onPointerEnter={(e) => {
          if (!draggingRef.current) handlers.onPointerEnter(e);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) handlers.onPointerMove(e);
        }}
        onPointerLeave={(e) => {
          if (!draggingRef.current) handlers.onPointerLeave(e);
        }}
        className={`card-slab-3d card-chamfer card-stock-texture relative flex min-h-[470px] w-full flex-col overflow-hidden border bg-[#151515] p-2 text-left transition-colors duration-300 sm:min-h-[490px] ${
          isCollected
            ? 'border-[#F5C400]/85'
            : `${rarity.borderClass} hover:border-[#F5C400]`
        } shadow-[0_22px_40px_rgba(0,0,0,0.65)]`}
      >
        {/* Specular pointer light reflection */}
        <div
          aria-hidden="true"
          className="card-foil-sheen pointer-events-none absolute inset-0 z-20"
        />

        {/* Iridescent prism foil sheen for RARE and EPIC physical slabs */}
        {(card.rarity === 'RARE' || card.rarity === 'EPIC') && (
          <div
            aria-hidden="true"
            className="card-prism-foil pointer-events-none absolute inset-0 z-20"
          />
        )}

        {/* Inner Double-Bevel Frame */}
        <div className="card-inner-chamfer relative flex w-full flex-1 flex-col justify-between border border-[#2C2C2C] bg-[#121212] p-3">
          {/* OUTSIDE SEALED BOOSTER PACK CAP + INLINE SLIDE-TO-RIP TRACK (Uncollected Only) */}
          {!isCollected && (
            <div className="relative z-30 mb-2.5">
              {/* Removable Top Foil Crimp Cap */}
              <div
                ref={topCapRef}
                style={{
                  transform: !isRipping
                    ? `translateY(${(-tearPct * 0.08).toFixed(1)}px) rotate(${(
                        -tearPct * 0.03
                      ).toFixed(2)}deg)`
                    : undefined,
                }}
                className="rounded-t border border-b-0 border-[#F5C400]/65 bg-gradient-to-b from-[#2A220D] to-[#17130A] px-2.5 pb-1.5 pt-1.5 pr-16"
              >
                <div
                  aria-hidden="true"
                  className="mb-1 h-1.5 w-full rounded-sm opacity-45"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #F5C400 0px, #F5C400 2px, transparent 2px, transparent 6px)',
                  }}
                />
                <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#FFE082]">
                  <span>SAXA XIV FOIL</span>
                  <span>SEALED {card.number}/14</span>
                </div>
              </div>

              {/* Interactive Tear Slider Directly on Card */}
              <div
                className={`relative rounded-b border border-[#F5C400]/75 bg-[#090806] p-1 transition-shadow ${
                  nudgeHint ? 'shadow-[0_0_20px_rgba(245,196,0,0.55)] ring-1 ring-[#F5C400]' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#F5C400]/30 via-[#FFE082]/35 to-transparent"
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
                  onPointerDown={handleSliderPointerDown}
                  onPointerMove={handleSliderPointerMove}
                  onPointerUp={handleSliderPointerUp}
                  onPointerCancel={handleSliderPointerUp}
                  onKeyDown={handleSliderKeyDown}
                  className="relative flex h-8 w-full touch-none cursor-grab items-center rounded-full border border-[#F5C400]/60 bg-[#14120B] px-1 active:cursor-grabbing"
                >
                  <span className="pointer-events-none w-full pl-6 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#FFE082]">
                    {isRipping
                      ? 'RIPPED OPEN!'
                      : nudgeHint
                      ? 'SLIDE HERE TO RIP →'
                      : 'SLIDE TO RIP →'}
                  </span>

                  <div
                    style={{
                      left: `calc(${(tearPct / 100) * 78}% + 3px)`,
                    }}
                    className="pointer-events-none absolute flex h-6 w-9 items-center justify-center rounded-full border border-[#FFE082] bg-[#F5C400] text-[#080808] shadow-[0_0_12px_rgba(245,196,0,0.45)]"
                  >
                    <Scissors className="h-3 w-3" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Card Main Body Button (Opens immediately when collected; nudges top rip slider when sealed) */}
          <button
            type="button"
            onClick={handleCardBodyClick}
            aria-label={
              isCollected
                ? `Inspect ${card.title} (${card.number} of 14, ${rarity.label}, Collected)`
                : `${card.title} (${card.number} of 14, Sealed Pack — use the Slide to Rip bar above to collect and open)`
            }
            className="relative z-10 flex flex-1 flex-col justify-between text-left focus-visible:outline-none"
          >
            {/* Top Metallic Card Rail */}
            <div className="mb-2 flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#F5C400]">
                    SAXA·XIV
                  </span>
                  <span className="text-[#404040]">/</span>
                  <span className="font-mono text-[10px] font-medium text-[#F5F5F5]">
                    {card.number}
                  </span>
                </div>
                <span
                  className={`mt-1 inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${rarity.badgeClass}`}
                >
                  {card.rarity === 'EPIC' && <Sparkles className="h-2.5 w-2.5" />}
                  {rarity.label}
                </span>
              </div>

              <span className="pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#B89A55]">
                {card.tabLabel}
              </span>
            </div>

            {/* Full-Bleed Artwork / Portrait Stage */}
            <div className="relative flex-1 overflow-hidden rounded-sm border border-[#2B2B2B] bg-[#0B0B0B]">
              <div className="card-artwork-parallax h-full w-full">
                <CardVisual card={card} className="h-full w-full" />
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1.5 top-1.5 h-2 w-2 border-l border-t border-[#F5C400]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 top-1.5 h-2 w-2 border-r border-t border-[#F5C400]/60"
              />
            </div>

            {/* Sculptural Title Plate & Collector Description */}
            <div className="mt-3 space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#FFE082]">
                  {card.title}
                </h3>
                <span className="shrink-0 font-serif text-base italic text-[#F5C400]">
                  {card.serifAccent}
                </span>
              </div>
              <p className="line-clamp-2 text-[11.5px] leading-relaxed text-[#A0A0A0]">
                {card.shortDescription}
              </p>
            </div>

            {/* Physical Collector Footer Strip */}
            <div className="mt-3 flex items-center justify-between border-t border-[#262626] pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em]">
              <span className="text-[#777777]">©2026 · {card.number}/14</span>

              {isCollected ? (
                <span className="inline-flex items-center gap-1 text-[#F5C400]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Collected</span>
                </span>
              ) : (
                <span className="text-[#FFE082]">Sealed · Slide Above ↑</span>
              )}
            </div>
          </button>
        </div>
      </div>
    </article>
  );
}
