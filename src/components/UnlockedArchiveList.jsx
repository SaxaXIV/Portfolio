import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown } from 'lucide-react';
import { useCollection } from '../context/CollectionContext';
import { useTransition } from '../context/TransitionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import CardVisual from './CardVisual';

gsap.registerPlugin(ScrollTrigger);

const UNLOCKED_ARCHIVE_ROWS = [
  { slug: 'the-developer', title: 'The Developer', tags: 'PROFILE / DEBUGGING / SQL / UX RESEARCH' },
  { slug: 'the-scholar', title: 'The Scholar', tags: "DE LA SALLE-CSB / 3× DEAN'S LIST / GPA 3.700" },
  { slug: 'the-tech-arsenal', title: 'The Tech Arsenal', tags: 'REACT / NODE / DJANGO / SUPABASE / C#' },
  { slug: 'coffee-master', title: 'Coffee Master', tags: 'STARBUCKS / 2020–2026 / LEADERSHIP / OPERATIONS' },
  { slug: 'the-testing-arsenal', title: 'The Testing Arsenal', tags: 'TESTRAIL / JIRA / CHROME DEVTOOLS / SPARKED' },
  { slug: 'through-my-lens', title: 'Through My Lens', tags: 'PHOTOGRAPHY / MASONRY / LIGHTBOX' },
  { slug: 'the-credentials', title: 'The Credentials', tags: 'ATS RÉSUMÉ / PDF PREVIEW / VERIFIED HIGHLIGHTS' },
  { slug: 'beyond-the-code', title: 'Beyond the Code', tags: 'GUITAR / RPG ARCHIVE / SPORTS / ANIME & MARVEL' },
  { slug: 'lets-connect', title: "Let's Connect", tags: 'MANILA / EMAIL / LINKEDIN / CONTACT FORM' },
];

export default function UnlockedArchiveList() {
  const { cards, isGoldenUnlocked, openCard } = useCollection();
  const { triggerTransition } = useTransition();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const [entryDirection, setEntryDirection] = useState({}); // { [slug]: boolean }

  const cardsBySlug = useMemo(() => new Map(cards.map((c) => [c.slug, c])), [cards]);

  useEffect(() => {
    if (!isGoldenUnlocked || reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.utils.toArray('[data-unlocked-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: rule,
              start: 'top 94%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isGoldenUnlocked, reducedMotion]);

  // Strict unlock gate: only visible once all 14 cards are collected
  if (!isGoldenUnlocked) {
    return null;
  }

  const recordDirection = (slug, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY - rect.top < rect.height / 2;
    setEntryDirection((prev) => ({ ...prev, [slug]: fromTop }));
  };

  const handleOpenRow = (row, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerTransition({
      label: row.title.toUpperCase(),
      clickEvent: e,
      onMidpoint: () => openCard(row.slug, rect, 'expand', { collectOnOpen: false }),
    });
  };

  return (
    <section
      id="more-experiences"
      ref={sectionRef}
      data-scroll-theme="theme-1"
      aria-labelledby="more-experiences-heading"
      className="bg-[var(--bg-page)] py-20 transition-colors duration-500 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="more-experiences-heading"
            className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]"
          >
            ( MORE EXPERIENCES &amp; CREDENTIALS )
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C99A00]/60 bg-[#FFF8DC] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7A5C00]">
            <Crown className="h-3 w-3 text-[#C99A00]" />
            Unlocked · XIV / XIV Master Index
          </span>
        </div>

        {/* Exact Reference A 3fr / 5fr Directional Hover Rows */}
        <div>
          {UNLOCKED_ARCHIVE_ROWS.map((row) => {
            const cardObj = cardsBySlug.get(row.slug);
            const fromTop = entryDirection[row.slug] ?? true;

            return (
              <div key={row.slug} className="relative">
                <div data-unlocked-rule className="h-[1px] w-full bg-[var(--border-hairline)]" />
                <button
                  type="button"
                  onMouseEnter={(e) => recordDirection(row.slug, e)}
                  onClick={(e) => handleOpenRow(row, e)}
                  className="group relative grid w-full grid-cols-1 items-center gap-2 overflow-visible px-2 py-5 text-left md:grid-cols-8"
                >
                  {/* Directional background wipe tile driven natively by group-hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                  >
                    <span
                      className={`block h-full w-full bg-black/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 ${
                        fromTop ? '-translate-y-full' : 'translate-y-full'
                      }`}
                    />
                  </span>

                  <span className="relative z-10 font-serif text-3xl font-light text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-2 md:col-span-3 sm:text-4xl">
                    {row.title}
                  </span>

                  <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink-primary)] md:col-span-4">
                    {row.tags}
                  </span>

                  <span className="relative z-10 hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7A5C00] opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:col-span-1 md:block md:text-right">
                    Inspect ↗
                  </span>

                  {/* Reference A right-aligned 3:2 floating preview thumbnail on desktop hover */}
                  {cardObj && (
                    <div
                      data-unlocked-preview={row.slug}
                      aria-hidden="true"
                      className={`pointer-events-none invisible absolute right-4 top-1/2 z-30 hidden aspect-[3/2] w-[300px] -translate-y-1/2 scale-90 overflow-hidden rounded-[4px] border border-black/15 bg-[#FFFFFF] opacity-0 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:visible group-hover:scale-100 group-hover:opacity-100 group-hover:[clip-path:inset(0%_0%_0%_0%)] lg:block ${
                        fromTop
                          ? '[clip-path:inset(0%_0%_60%_0%)]'
                          : '[clip-path:inset(60%_0%_0%_0%)]'
                      }`}
                    >
                      <CardVisual card={cardObj} eager className="h-full w-full" />
                    </div>
                  )}
                </button>
              </div>
            );
          })}
          <div data-unlocked-rule className="h-[1px] w-full bg-[var(--border-hairline)]" />
        </div>
      </div>
    </section>
  );
}
