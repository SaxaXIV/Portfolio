import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, Scissors, Sparkles } from 'lucide-react';
import { RARITY_CONFIG } from '../data/cards';
import { useCardTilt } from '../hooks/useCardTilt';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import CardVisual from './CardVisual';

const RIP_THRESHOLD = 68;

// Subtle per-card editorial stock surfaces harmonized with Reference A's palette
const CARD_STOCK_BY_ID = {
  4: 'bg-[#F4EDE2]', // Coffee Master warm latte paper
  5: 'bg-[#191815] text-white', // Animator dark cel plate
  6: 'bg-[#FAF5EB]', // QA Tester cream paper
  8: 'bg-[#FDFBF5]', // BiteBalance paper
  10: 'bg-[#F3F2EE]', // Beyond the Frames stone
};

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
    maxTilt: isCollected ? 8.5 : 5.5,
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
    setNudgeHint(true);
    trackRef.current?.focus();
    setTimeout(() => setNudgeHint(false), 900);
  };

  const isDarkCard = card.id === 5;
  const stockBg = CARD_STOCK_BY_ID[card.id] || 'bg-[#FFFFFF]';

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
        className={`card-slab-3d card-chamfer relative flex min-h-[410px] w-full flex-col overflow-hidden border bg-[#ECEAE4] p-2 text-left transition-colors duration-300 sm:min-h-[480px] ${
          isCollected
            ? 'border-[#C99A00] shadow-[0_20px_42px_rgba(201,154,0,0.18)]'
            : `${rarity.borderClass} shadow-[0_18px_36px_rgba(0,0,0,0.09)] hover:border-[#C99A00]`
        }`}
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

        {/* Inner Double-Bevel Swiss Collector Card */}
        <div
          className={`card-inner-chamfer relative flex w-full flex-1 flex-col justify-between border p-3.5 ${
            isDarkCard ? 'border-white/15' : 'border-black/10'
          } ${stockBg}`}
        >
          {/* OUTSIDE SEALED BOOSTER PACK CAP + INLINE SLIDE-TO-RIP TRACK (Uncollected Only) */}
          {!isCollected && (
            <div className="relative z-30 mb-2.5">
              <div
                ref={topCapRef}
                style={{
                  transform: !isRipping
                    ? `translateY(${(-tearPct * 0.08).toFixed(1)}px) rotate(${(
                        -tearPct * 0.03
                      ).toFixed(2)}deg)`
                    : undefined,
                }}
                className="rounded-t border border-b-0 border-[#C99A00]/80 bg-gradient-to-b from-[#231C0A] to-[#141109] px-2.5 pb-1.5 pt-1.5 pr-16"
              >
                <div
                  aria-hidden="true"
                  className="mb-1 h-1.5 w-full rounded-sm opacity-55"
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

              <div
                className={`relative rounded-b border border-[#C99A00] bg-[#0B0A08] p-1 transition-shadow ${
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
                  className="relative flex h-10 w-full touch-pan-y cursor-grab items-center rounded-full border border-[#F5C400]/65 bg-[#16130B] px-1 active:cursor-grabbing sm:h-8"
                >
                  <span className="pointer-events-none w-full pl-8 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFE082] sm:pl-6 sm:text-[9.5px]">
                    {isRipping
                      ? 'RIPPED OPEN!'
                      : nudgeHint
                      ? 'SLIDE HERE TO RIP →'
                      : 'SLIDE TO RIP →'}
                  </span>

                  <div
                    style={{
                      left: `calc(${(tearPct / 100) * 76}% + 3px)`,
                    }}
                    className="pointer-events-none absolute flex h-8 w-11 items-center justify-center rounded-full border border-[#FFE082] bg-[#F5C400] text-[#030303] shadow-[0_0_12px_rgba(245,196,0,0.45)] sm:h-6 sm:w-9"
                  >
                    <Scissors className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Card Main Body Button */}
          <button
            type="button"
            onClick={handleCardBodyClick}
            aria-label={
              isCollected
                ? `Inspect ${card.title} (${card.number} of 14, ${rarity.label}, Collected)`
                : `${card.title} (${card.number} of 14, Sealed Pack — use the Slide to Rip bar above to collect and open)`
            }
            className="relative z-10 flex flex-1 flex-col justify-between text-left transition-transform duration-150 active:scale-[0.985] focus-visible:outline-none"
          >
            {/* Top Editorial Rail */}
            <div className="mb-2 flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-[0.2em] ${
                      isDarkCard ? 'text-[#F5C400]' : 'text-[#030303]'
                    }`}
                  >
                    SAXA·XIV
                  </span>
                  <span className="opacity-30">/</span>
                  <span
                    className={`font-mono text-[10px] font-medium ${
                      isDarkCard ? 'text-white/80' : 'text-[#4A4A4A]'
                    }`}
                  >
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

              <span
                className={`pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.15em] ${
                  isDarkCard ? 'text-[#FFE082]' : 'text-[#595959]'
                }`}
              >
                {card.tabLabel}
              </span>
            </div>

            {/* Artwork / Photography Frame */}
            <div
              className={`relative flex-1 overflow-hidden border ${
                isDarkCard ? 'border-white/15 bg-[#0E0E0E]' : 'border-black/10 bg-[#F3F2EE]'
              }`}
            >
              <div className="card-artwork-parallax h-full w-full">
                <CardVisual card={card} className="h-full w-full" />
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1.5 top-1.5 h-2 w-2 border-l border-t border-[#C99A00]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 top-1.5 h-2 w-2 border-r border-t border-[#C99A00]/75"
              />
            </div>

            {/* Editorial Serif Title & Short Description */}
            <div className="mt-3 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3
                  className={`font-serif text-2xl leading-tight tracking-tight transition-colors ${
                    isDarkCard
                      ? 'text-white group-hover:text-[#F5C400]'
                      : 'text-[#030303] group-hover:text-[#7D5E00]'
                  }`}
                >
                  {card.title}
                </h3>
                <span
                  className={`shrink-0 font-serif text-base italic ${
                    isDarkCard ? 'text-[#F5C400]' : 'text-[#8A6800]'
                  }`}
                >
                  {card.serifAccent}
                </span>
              </div>
              <p
                className={`line-clamp-2 text-[11.5px] leading-relaxed ${
                  isDarkCard ? 'text-white/75' : 'text-[#4A4A4A]'
                }`}
              >
                {card.shortDescription}
              </p>
            </div>

            {/* Footer Strip */}
            <div
              className={`mt-3 flex items-center justify-between border-t pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] ${
                isDarkCard ? 'border-white/15' : 'border-black/10'
              }`}
            >
              <span className={isDarkCard ? 'text-white/75' : 'text-[#595959]'}>
                ©2026 · {card.number}/14
              </span>

              {isCollected ? (
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    isDarkCard ? 'text-[#F5C400]' : 'text-[#8A6800]'
                  }`}
                >
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Collected</span>
                </span>
              ) : (
                <span className={isDarkCard ? 'text-[#FFE082]' : 'text-[#8A6800]'}>
                  Sealed · Slide Above ↑
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </article>
  );
}
