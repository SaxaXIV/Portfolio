import { useRef } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { RARITY_CONFIG } from '../data/cards';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import CardVisual from './CardVisual';

export default function ExperienceCard({
  card,
  isCollected,
  onOpen,
  deckOffsetClass = '',
  className = '',
}) {
  const cardRef = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const rarity = RARITY_CONFIG[card.rarity] || RARITY_CONFIG.STANDARD;

  const enableTilt = finePointer && !reducedMotion;

  const handlePointerMove = (e) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rotateY = ((px - 50) / 50) * 6.5;
    const rotateX = ((50 - py) / 50) * 6.5;

    cardRef.current.style.setProperty('--px', `${px.toFixed(1)}%`);
    cardRef.current.style.setProperty('--py', `${py.toFixed(1)}%`);
    cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  return (
    <article
      className={`group relative transition-transform duration-300 ${deckOffsetClass} ${className}`}
    >
      <div
        ref={cardRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className={`card-chamfer relative flex h-full flex-col justify-between border bg-[#191919] p-4 transition-all duration-300 sm:p-5 ${
          isCollected
            ? 'border-[#F5C400]/70'
            : `${rarity.borderClass} hover:border-[#F5C400]/80`
        } ${rarity.glowClass}`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Specular pointer light reflection */}
        <div
          aria-hidden="true"
          className="card-foil-sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Subtle holographic highlight layer for RARE & EPIC cards */}
        {(card.rarity === 'RARE' || card.rarity === 'EPIC') && (
          <div
            aria-hidden="true"
            className="card-holo-lines pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-90"
          />
        )}

        {/* Top header bar */}
        <div className="relative z-10 mb-3 flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#F5C400]">
                {card.number} / 14
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${rarity.badgeClass}`}
              >
                {card.rarity === 'EPIC' && <Sparkles className="h-2.5 w-2.5" />}
                {rarity.label}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0]">
              {card.category}
            </p>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#B89A55]">
            {card.tabLabel}
          </span>
        </div>

        {/* Visual frame */}
        <div className="relative z-10 mb-4 aspect-[16/10] w-full overflow-hidden rounded border border-[#303030] bg-[#0F0F0F]">
          <CardVisual card={card} className="h-full w-full" />
        </div>

        {/* Title & short summary */}
        <div className="relative z-10 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#FFE082] sm:text-xl">
              {card.title}
            </h3>
            <span className="font-serif text-sm italic text-[#B89A55]">{card.serifAccent}</span>
          </div>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#A0A0A0] sm:text-sm">
            {card.shortDescription}
          </p>
        </div>

        {/* Card footer & accessible action */}
        <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#303030] pt-3">
          {isCollected ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5C400]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Collected
            </span>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A0A0A0]">
              Uncollected
            </span>
          )}

          <button
            type="button"
            onClick={() => onOpen(card)}
            aria-label={`Open ${card.title} (${card.number} of 14) experience details`}
            className="inline-flex items-center gap-1.5 rounded border border-[#303030] bg-[#111111] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#080808]"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
