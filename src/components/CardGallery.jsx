import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown, Filter, Grid3X3, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { DISCIPLINE_FILTERS } from '../data/cards';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ExperienceCard from './ExperienceCard';

gsap.registerPlugin(ScrollTrigger);

// Asymmetric spatial choreography inspired by curated collector exhibitions
const DECK_CHOREOGRAPHY = [
  'max-w-[330px] mr-auto sm:max-w-none lg:max-w-[320px] lg:-rotate-[2.2deg] lg:translate-y-0 lg:justify-self-start',
  'max-w-[330px] ml-auto sm:max-w-none lg:max-w-[320px] lg:rotate-[1.8deg] lg:translate-y-10 lg:justify-self-center',
  'max-w-[330px] mr-auto sm:max-w-none lg:max-w-[320px] lg:-rotate-[1.4deg] lg:translate-y-4 lg:justify-self-end',
  'max-w-[330px] ml-auto sm:max-w-none lg:max-w-[320px] lg:rotate-[2.1deg] lg:translate-y-12 lg:justify-self-center',
  'max-w-[330px] mr-auto sm:max-w-none lg:max-w-[320px] lg:-rotate-[1.9deg] lg:translate-y-2 lg:justify-self-start',
  'max-w-[330px] ml-auto sm:max-w-none lg:max-w-[320px] lg:rotate-[1.4deg] lg:translate-y-14 lg:justify-self-end',
];

export default function CardGallery() {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const prevCountRef = useRef(null);
  const [pulseProgress, setPulseProgress] = useState(false);

  const {
    cards,
    collectedIds,
    collectedCount,
    totalCount,
    isGoldenUnlocked,
    viewMode,
    setViewMode,
    activeFilter,
    setActiveFilter,
    onlyUncollected,
    setOnlyUncollected,
    openCard,
    openGoldenCard,
  } = useCollection();

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesDiscipline =
        activeFilter === 'All' || card.disciplines.includes(activeFilter);
      const matchesUncollected = !onlyUncollected || !collectedIds.includes(card.id);
      return matchesDiscipline && matchesUncollected;
    });
  }, [cards, activeFilter, onlyUncollected, collectedIds]);

  // Brief shimmer pulse when collection count increments
  useEffect(() => {
    if (prevCountRef.current !== null && collectedCount > prevCountRef.current && !reducedMotion) {
      setPulseProgress(true);
      const timer = setTimeout(() => setPulseProgress(false), 1200);
      prevCountRef.current = collectedCount;
      return () => clearTimeout(timer);
    }
    prevCountRef.current = collectedCount;
    return undefined;
  }, [collectedCount, reducedMotion]);

  // Choreographed ScrollTrigger.batch wave entrances on scroll
  useEffect(() => {
    if (reducedMotion || !cardsContainerRef.current) return undefined;
    const ctx = gsap.context(() => {
      const slots = gsap.utils.toArray('[data-card-slot]');
      if (slots.length === 0) return;

      gsap.set(slots, { opacity: 0, y: 24 });

      ScrollTrigger.batch(slots, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        },
      });

      // Fallback safety: ensure any card already above the fold is visible immediately
      ScrollTrigger.refresh();
    }, cardsContainerRef);

    return () => ctx.revert();
  }, [reducedMotion, viewMode, activeFilter, onlyUncollected]);

  const progressPct = Math.round((collectedCount / totalCount) * 100);

  return (
    <section
      id="collection"
      ref={sectionRef}
      aria-labelledby="collection-heading"
      className="relative overflow-hidden border-b border-[#303030] bg-[#080808] py-16 sm:py-24"
    >
      {/* Subtle architectural watermark behind gallery stream */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-28 select-none text-center font-display text-[22vw] font-bold leading-none tracking-tighter text-white/[0.018]"
      >
        COLLECTION
      </div>

      <div className="relative z-10 mx-auto -mt-[14vw] max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Collection Header & Progress HUD */}
        <div className="mb-8 flex flex-col gap-6 border-b border-[#303030] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B89A55]">
              Collector Exhibition // XIV Cards
            </p>
            <h2
              id="collection-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl"
            >
              The Experience{' '}
              <span className="font-serif font-normal italic text-[#F5C400]">Collection</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#A0A0A0]">
              Each uncollected experience arrives sealed inside a foil pack. Slide the gold tear
              strip right on any sealed card to rip it open, collect it, and inspect its dossier.
            </p>
          </div>

          {/* Progress Counter */}
          <div className="w-full max-w-sm rounded-lg border border-[#303030] bg-[#111111]/95 p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="uppercase tracking-[0.16em] text-[#A0A0A0]">
                Collection Progress
              </span>
              <span className="font-semibold text-[#F5C400]">
                {String(collectedCount).padStart(2, '0')} / {totalCount} Experiences Collected
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={collectedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label="Experiences collected"
              className="relative h-2 w-full overflow-hidden rounded-full bg-[#191919]"
            >
              <div
                className="relative h-full overflow-hidden rounded-full bg-[#F5C400] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              >
                {pulseProgress && (
                  <span
                    aria-hidden="true"
                    className="progress-gold-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls Bar: Filters + View Mode Switch */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter experiences by discipline"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0]">
              <Filter className="h-3.5 w-3.5 text-[#F5C400]" />
              Filter:
            </span>
            {DISCIPLINE_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={active}
                  className={`rounded border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'border-[#F5C400] bg-[#F5C400] font-semibold text-[#080808]'
                      : 'border-[#303030] bg-[#111111] text-[#A0A0A0] hover:border-[#B89A55] hover:text-[#F5F5F5]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setOnlyUncollected((prev) => !prev)}
              aria-pressed={onlyUncollected}
              className={`rounded border px-3 py-1.5 font-mono text-xs transition ${
                onlyUncollected
                  ? 'border-[#FFE082] bg-[#FFE082]/15 text-[#FFE082]'
                  : 'border-[#303030] bg-[#111111] text-[#A0A0A0] hover:border-[#B89A55] hover:text-[#F5F5F5]'
              }`}
            >
              Uncollected Only
            </button>
          </div>

          <div
            role="group"
            aria-label="Layout view mode"
            className="inline-flex self-start rounded border border-[#303030] bg-[#111111] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              aria-pressed={viewMode === 'deck'}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                viewMode === 'deck'
                  ? 'bg-[#F5C400] font-semibold text-[#080808]'
                  : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Deck View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                viewMode === 'grid'
                  ? 'bg-[#F5C400] font-semibold text-[#080808]'
                  : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              Grid View
            </button>
          </div>
        </div>

        {/* Golden XIV Secret Banner */}
        <div
          className={`mb-12 rounded-lg border p-4 transition-colors duration-300 sm:p-5 ${
            isGoldenUnlocked
              ? 'border-[#F5C400] bg-gradient-to-r from-[#1A1506] via-[#221A07] to-[#111111]'
              : 'border-[#303030] bg-[#111111]'
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border transition-colors ${
                  isGoldenUnlocked
                    ? 'border-[#F5C400] bg-[#F5C400] text-[#080808]'
                    : 'border-[#303030] bg-[#191919] text-[#B89A55]'
                }`}
              >
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className={isGoldenUnlocked ? 'text-[#F5C400]' : 'text-[#B89A55]'}>
                    {isGoldenUnlocked ? 'Legendary Reward Unlocked' : 'Secret Card · XIV / XIV'}
                  </span>
                </div>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[#F5F5F5]">
                  {isGoldenUnlocked ? 'THE GOLDEN XIV is Ready' : 'Unlock THE GOLDEN XIV'}
                </h3>
                <p className="text-xs text-[#A0A0A0] sm:text-sm">
                  {isGoldenUnlocked
                    ? 'You have collected all 14 experience cards. Open your collector edition card to download it as a PNG.'
                    : `Collect all 14 experience cards (${totalCount - collectedCount} remaining) to reveal the downloadable Legendary Collector Edition card.`}
                </p>
              </div>
            </div>

            {isGoldenUnlocked && (
              <button
                type="button"
                onClick={openGoldenCard}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded border border-[#FFE082] bg-[#F5C400] px-4 py-2.5 font-display text-sm font-semibold text-[#080808] transition hover:bg-[#FFE082]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Open Golden XIV</span>
              </button>
            )}
          </div>
        </div>

        {/* Cards Display or Filtered Empty State */}
        <div ref={cardsContainerRef}>
          {filteredCards.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#303030] bg-[#111111] px-6 py-16 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
                0 Matching Cards
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">
                No experiences match the active filter.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#A0A0A0]">
                {onlyUncollected
                  ? 'You may have already collected every card in this category, or try clearing the filters to view the full XIV collection.'
                  : 'Try selecting another discipline or returning to the full collection.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setOnlyUncollected(false);
                }}
                className="mt-6 inline-flex items-center gap-2 rounded border border-[#F5C400] bg-[#F5C400] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] transition hover:bg-[#FFE082]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'deck' ? (
            <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20 lg:pb-12">
              {filteredCards.map((card, index) => (
                <div
                  key={`${viewMode}-${card.id}`}
                  data-card-slot
                  className={`w-full ${DECK_CHOREOGRAPHY[index % DECK_CHOREOGRAPHY.length]}`}
                >
                  <ExperienceCard
                    card={card}
                    isCollected={collectedIds.includes(card.id)}
                    onOpen={openCard}
                    deckOffsetClass="hover:z-30 lg:hover:rotate-0 lg:hover:translate-y-0"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCards.map((card) => (
                <div key={`${viewMode}-${card.id}`} data-card-slot>
                  <ExperienceCard
                    card={card}
                    isCollected={collectedIds.includes(card.id)}
                    onOpen={openCard}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
