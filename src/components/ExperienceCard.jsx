import { CheckCircle2, Scissors, Sparkles } from 'lucide-react';
import { RARITY_CONFIG } from '../data/cards';
import { useCardTilt } from '../hooks/useCardTilt';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import CardVisual from './CardVisual';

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

  const enableTilt = finePointer && !reducedMotion;
  const { elementRef: slabRef, handlers } = useCardTilt({
    enabled: enableTilt,
    maxTilt: 9,
    liftY: -10,
    scale: 1.02,
    damping: 0.14,
  });

  const handleClick = () => {
    const rect = slabRef.current?.getBoundingClientRect() || null;
    onOpen(card, rect, 'expand');
  };

  return (
    <article
      className={`group relative transition-transform duration-500 ${deckOffsetClass} ${className}`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <button
        ref={slabRef}
        type="button"
        onClick={handleClick}
        {...handlers}
        aria-label={
          isCollected
            ? `Inspect ${card.title} (${card.number} of 14, ${rarity.label}, Collected)`
            : `Rip sealed pack for ${card.title} (${card.number} of 14, ${rarity.label})`
        }
        className={`card-slab-3d card-chamfer card-stock-texture relative flex min-h-[452px] w-full flex-col overflow-hidden border bg-[#151515] p-2 text-left transition-colors duration-300 sm:min-h-[480px] ${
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
        <div className="card-inner-chamfer relative flex flex-1 w-full flex-col justify-between border border-[#2C2C2C] bg-[#121212] p-3">
          {/* Sealed Pack Micro Strip for Uncollected Cards (safely inside inner frame away from chamfer notch) */}
          {!isCollected && (
            <div
              aria-hidden="true"
              className="relative z-10 mb-2 flex items-center justify-between border-b border-dashed border-[#F5C400]/40 bg-[#1B1609]/85 px-2 py-1 pr-16 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#FFE082]"
            >
              <span className="inline-flex items-center gap-1">
                <Scissors className="h-2.5 w-2.5 text-[#F5C400]" />
                Sealed Pack · Slide to Rip
              </span>
            </div>
          )}
          {/* Top Metallic Card Rail */}
          <div className="relative z-10 mb-2 flex items-start justify-between gap-2">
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

          {/* Full-Bleed Artwork / Portrait Stage with subtle recessed depth */}
          <div className="relative z-10 flex-1 overflow-hidden rounded-sm border border-[#2B2B2B] bg-[#0B0B0B]">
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
          <div className="relative z-10 mt-3 space-y-1.5">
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
          <div className="relative z-10 mt-3 flex items-center justify-between border-t border-[#262626] pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em]">
            <span className="text-[#777777]">©2026 · {card.number}/14</span>

            {isCollected ? (
              <span className="inline-flex items-center gap-1 text-[#F5C400]">
                <CheckCircle2 className="h-3 w-3" />
                <span>Collected</span>
              </span>
            ) : (
              <span className="text-[#FFE082] transition-colors group-hover:text-[#F5C400]">
                Rip Pack →
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
