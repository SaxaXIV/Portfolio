import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown, Filter, Grid3X3, Layers, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { DISCIPLINE_FILTERS } from '../data/cards';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ExperienceCard from './ExperienceCard';

gsap.registerPlugin(ScrollTrigger);

const DECK_CHOREOGRAPHY = [
  'max-w-[330px] mr-auto sm:max-w-none lg:max-w-[320px] lg:-rotate-[2deg] lg:translate-y-0 lg:justify-self-start',
  'max-w-[330px] ml-auto sm:max-w-none lg:max-w-[320px] lg:rotate-[1.7deg] lg:translate-y-10 lg:justify-self-center',
  'max-w-[330px] mr-auto sm:max-w-none lg:max-w-[320px] lg:-rotate-[1.3deg] lg:translate-y-4 lg:justify-self-end',
  'max-w-[330px] ml-auto sm:max-w-none lg:max-w-[320px] lg:rotate-[2deg] lg:translate-y-12 lg:justify-self-center',
  'max-w-[330px] mr-auto sm:max-w-none lg:max-w-[320px] lg:-rotate-[1.8deg] lg:translate-y-2 lg:justify-self-start',
  'max-w-[330px] ml-auto sm:max-w-none lg:max-w-[320px] lg:rotate-[1.3deg] lg:translate-y-14 lg:justify-self-end',
];

export default function CardGallery() {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const prevCountRef = useRef(null);
  const [pulseProgress, setPulseProgress] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState(null);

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

  const orderedCards = useMemo(() => {
    if (!shuffledOrder) return cards;
    const byId = new Map(cards.map((c) => [c.id, c]));
    return shuffledOrder.map((id) => byId.get(id)).filter(Boolean);
  }, [cards, shuffledOrder]);

  const filteredCards = useMemo(() => {
    return orderedCards.filter((card) => {
      const matchesDiscipline =
        activeFilter === 'All' || card.disciplines.includes(activeFilter);
      const matchesUncollected = !onlyUncollected || !collectedIds.includes(card.id);
      return matchesDiscipline && matchesUncollected;
    });
  }, [orderedCards, activeFilter, onlyUncollected, collectedIds]);

  const handleShuffle = () => {
    const ids = cards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
  };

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
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        },
      });

      ScrollTrigger.refresh();
    }, cardsContainerRef);

    return () => ctx.revert();
  }, [reducedMotion, viewMode, activeFilter, onlyUncollected, shuffledOrder]);

  const progressPct = Math.round((collectedCount / totalCount) * 100);

  return (
    <section
      id="collection"
      ref={sectionRef}
      data-scroll-theme="theme-collection"
      aria-labelledby="collection-heading"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-20 transition-colors duration-500 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        {/* Exhibition Header & Gold Progress Meter */}
        <div className="mb-10 flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              ( COLLECTIBLE ARCHIVE // XIV CARDS )
            </p>
            <h2
              id="collection-heading"
              className="mt-2 font-serif text-4xl tracking-tight text-[var(--ink-primary)] sm:text-6xl"
            >
              The Experience <span className="italic text-[#8A6800]">Collection</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Each experience arrives inside a sealed foil pack. Slide the gold tear strip on any
              card to rip it open, collect it, and inspect its dossier — or switch to Grid View.
            </p>
          </div>

          <div className="w-full max-w-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Archive Progress
              </span>
              <span className="font-semibold text-[#8A6800]">
                {String(collectedCount).padStart(2, '0')} / {totalCount} Experiences Collected
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={collectedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label="Experiences collected"
              className="relative h-2 w-full overflow-hidden bg-black/10"
            >
              <div
                className="relative h-full overflow-hidden bg-[#C99A00] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              >
                {pulseProgress && (
                  <span
                    aria-hidden="true"
                    className="progress-gold-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filters + Shuffle + View Mode Controls */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter experiences by discipline"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              <Filter className="h-3.5 w-3.5 text-[#C99A00]" />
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
                  className={`border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'border-[#030303] bg-[#030303] font-semibold text-white'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[#030303] hover:text-[#030303]'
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
              className={`border px-3 py-1.5 font-mono text-xs transition ${
                onlyUncollected
                  ? 'border-[#C99A00] bg-[#F5C400] font-semibold text-[#030303]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[#C99A00]'
              }`}
            >
              Uncollected Only
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ink-primary)] transition hover:border-[#C99A00]"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#C99A00]" />
              <span>Shuffle</span>
            </button>

            {shuffledOrder && (
              <button
                type="button"
                onClick={() => setShuffledOrder(null)}
                className="border border-[var(--border-hairline)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] hover:text-[#030303]"
              >
                01–14 Order
              </button>
            )}

            <div
              role="group"
              aria-label="Layout view mode"
              className="inline-flex border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                aria-pressed={viewMode === 'deck'}
                className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs uppercase tracking-wider transition ${
                  viewMode === 'deck'
                    ? 'bg-[#030303] font-semibold text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[#030303]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Deck View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs uppercase tracking-wider transition ${
                  viewMode === 'grid'
                    ? 'bg-[#030303] font-semibold text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[#030303]'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                Grid View
              </button>
            </div>
          </div>
        </div>

        {/* Golden XIV Secret Reward Banner */}
        <div
          className={`mb-12 border p-4 transition-colors duration-300 sm:p-5 ${
            isGoldenUnlocked
              ? 'border-[#C99A00] bg-gradient-to-r from-[#1A1405] via-[#241B07] to-[#111111] text-white'
              : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center border ${
                  isGoldenUnlocked
                    ? 'border-[#F5C400] bg-[#F5C400] text-[#030303]'
                    : 'border-[#C99A00]/60 bg-[#FFF8DC] text-[#8A6800]'
                }`}
              >
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <span
                  className={`font-mono text-[10.5px] uppercase tracking-[0.18em] ${
                    isGoldenUnlocked ? 'text-[#F5C400]' : 'text-[#8A6800]'
                  }`}
                >
                  {isGoldenUnlocked ? 'Legendary Reward Unlocked' : 'Secret Card · XIV / XIV'}
                </span>
                <h3
                  className={`mt-0.5 font-serif text-2xl ${
                    isGoldenUnlocked ? 'text-white' : 'text-[#030303]'
                  }`}
                >
                  {isGoldenUnlocked ? 'THE GOLDEN XIV is Ready' : 'Unlock THE GOLDEN XIV'}
                </h3>
                <p
                  className={`text-xs sm:text-sm ${
                    isGoldenUnlocked ? 'text-white/75' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {isGoldenUnlocked
                    ? 'All 14 experience cards collected. Open your collector edition card to download as a PNG.'
                    : `Rip open all 14 experience packs (${totalCount - collectedCount} remaining) to unlock the metallic Golden XIV reward.`}
                </p>
              </div>
            </div>

            {isGoldenUnlocked && (
              <button
                type="button"
                onClick={openGoldenCard}
                className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#FFE082] bg-[#F5C400] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#030303] transition hover:bg-[#FFE082]"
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
            <div className="border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-16 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
                0 Matching Cards
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#030303]">
                No experiences match the active filter.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
                {onlyUncollected
                  ? 'Every experience in this category has already been collected, or you can reset filters to browse all 14 cards.'
                  : 'Try selecting another discipline or returning to the full collection.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setOnlyUncollected(false);
                }}
                className="mt-6 inline-flex items-center gap-2 border border-[#030303] bg-[#030303] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:opacity-85"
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
