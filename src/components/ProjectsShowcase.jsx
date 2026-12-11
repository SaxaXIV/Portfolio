import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function SaxaShowcaseVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFEEEB] p-6">
      <div className="grid grid-cols-3 gap-3">
        <div className="flex h-36 w-24 -rotate-6 flex-col justify-between border border-black/15 bg-[#FFFFFF] p-2.5 shadow-sm">
          <span className="font-mono text-[8px] text-[#595959]">01 / XIV</span>
          <span className="font-serif text-lg italic text-[#030303]">Dev</span>
        </div>
        <div className="flex h-40 w-28 flex-col justify-between border border-[#C99A00] bg-[#FFFDF5] p-3 shadow-xl">
          <span className="font-mono text-[8px] font-semibold text-[#7A5C00]">SAXA XIV</span>
          <span className="text-center font-serif text-3xl italic text-[#7A5C00]">XIV</span>
          <span className="text-right font-mono text-[8px] text-[#4A4A4A]">COLLECT</span>
        </div>
        <div className="flex h-36 w-24 rotate-6 flex-col justify-between border border-black/15 bg-[#FFFFFF] p-2.5 shadow-sm">
          <span className="font-mono text-[8px] text-[#595959]">14 / XIV</span>
          <span className="font-serif text-lg italic text-[#030303]">Gold</span>
        </div>
      </div>
    </div>
  );
}

function QaShowcaseVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101412] p-6 font-mono text-xs text-white">
      <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] tracking-widest text-white/60">
        <span>TECHEDIFY // AUT: SPARKED</span>
        <span className="text-[#F5C400]">QA PIPELINE</span>
      </div>
      <div className="my-auto space-y-2.5">
        {[
          ['01 MANUAL TESTING', 'ADMIN & STUDENT ACCOUNTS', 'PASS'],
          ['02 REGRESSION TESTING', 'CONFIG & FIX STABILITY', 'VERIFIED'],
          ['03 SMOKE & SANITY', 'CORE AVAILABILITY CHECKS', 'PASS'],
          ['04 TESTRAIL & JIRA', 'TRACEABILITY & DEFECTS', 'LOGGED'],
          ['05 CHROME DEVTOOLS', 'NETWORK & JSON VALIDATION', 'TRACE'],
        ].map(([label, sub, status]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <div>
              <p className="text-[11px] font-semibold text-white">{label}</p>
              <p className="text-[9.5px] text-white/55">{sub}</p>
            </div>
            <span className="border border-[#F5C400]/60 px-2 py-0.5 text-[9.5px] text-[#F5C400]">
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnimationShowcaseVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#141310] p-6 font-mono text-white">
      <div className="flex justify-between text-[10px] tracking-widest text-white/55">
        <span>24 FPS // CEL &amp; DIGITAL</span>
        <span className="text-[#F5C400]">STUDIO REEL</span>
      </div>
      <div className="my-auto space-y-3 border-y border-white/15 py-5">
        <p className="font-serif text-2xl italic text-white sm:text-3xl">
          Star vs. the Forces of Evil · Tom and Jerry · Kronk
        </p>
        <p className="text-[11px] tracking-wider text-white/65">
          BEAR BRAND — GENERATION · TANG FRUIT TEAZ · HI-SMART MULTIVITAMINS
        </p>
      </div>
      <div className="flex justify-between text-[10px] text-white/50">
        <span>TRADITIONAL ANIMATION</span>
        <span>INTERNATIONAL PRODUCTION</span>
      </div>
    </div>
  );
}

const MORE_EXPERIENCE_ROWS = [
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

export default function ProjectsShowcase() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { openCard } = useCollection();

  const biteMain = getMediaAsset('bitebalance-desktop.png');
  const biteHover = getMediaAsset('bitebalance-register.png');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-parallax-media]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      data-scroll-theme="theme-1"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-16 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        {/* Section Eyebrow */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              ( SELECTED PROJECTS &amp; EXPERIENCE )
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-serif text-4xl tracking-tight text-[var(--ink-primary)] sm:text-5xl"
            >
              Featured <span className="italic">Work</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm text-[var(--ink-secondary)]">
            Opening any featured project reveals its complete case study and collects the
            corresponding experience card.
          </p>
        </div>

        {/* Asymmetric 2-Column Staggered Editorial Grid (5/7 & 7/5 mirroring Reference A) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12">
          {/* Row 1 Left (5 cols): BiteBalance */}
          <article className="md:col-span-5">
            <button
              type="button"
              onClick={(e) =>
                openCard('bitebalance', e.currentTarget.getBoundingClientRect(), 'expand', {
                  collectOnOpen: true,
                })
              }
              className="group block w-full text-left"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden border border-[var(--border-hairline)] bg-[#F1F0EC]">
                {biteMain.isReal && biteMain.src && (
                  <img
                    data-parallax-media
                    src={biteMain.src}
                    alt="BiteBalance Filipino Nutrition Tracker desktop interface"
                    loading="lazy"
                    className="h-full w-full scale-105 object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                {/* Reference A hover UI preview overlay */}
                {biteHover.isReal && biteHover.src && (
                  <div className="pointer-events-none absolute inset-6 flex items-center justify-center opacity-0 shadow-2xl transition-all duration-500 group-hover:inset-4 group-hover:opacity-100">
                    <img
                      src={biteHover.src}
                      alt=""
                      className="h-full w-full border border-black/15 object-cover object-top shadow-2xl"
                    />
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-3xl text-[var(--ink-primary)] transition group-hover:italic sm:text-4xl">
                  BiteBalance
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#7A5C00]">
                  Capstone · Card 08
                </span>
              </div>
              <div className="my-3 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>REACT / NODE.JS / SUPABASE / NETLIFY</span>
                <span className="inline-flex items-center gap-1 text-[var(--ink-primary)]">
                  Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs text-[var(--ink-secondary)]">
                Culturally-aware nutrition tracking calibrated to FNRI standards.
              </p>
              <a
                href="https://bitebalancever17.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-primary)] underline underline-offset-4 hover:text-[#7A5C00]"
              >
                Live <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>

          {/* Row 1 Right (7 cols): SAXA XIV Portfolio */}
          <article className="md:col-span-7">
            <button
              type="button"
              onClick={(e) =>
                openCard('saxa-xiv-portfolio', e.currentTarget.getBoundingClientRect(), 'expand', {
                  collectOnOpen: true,
                })
              }
              className="group block w-full text-left"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden border border-[var(--border-hairline)] bg-[#111111]">
                <div data-parallax-media className="h-full w-full scale-105 transition-transform duration-700 group-hover:scale-110">
                  <SaxaShowcaseVisual />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-3xl text-[var(--ink-primary)] transition group-hover:italic sm:text-4xl">
                  SAXA XIV Portfolio
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#7A5C00]">
                  Interactive Web · Card 09
                </span>
              </div>
              <div className="my-3 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>REACT / VITE / TAILWIND / GSAP / LENIS / UI-UX</span>
                <span className="inline-flex items-center gap-1 text-[var(--ink-primary)]">
                  Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
            <p className="mt-2 text-xs text-[var(--ink-secondary)]">
              Swiss editorial typography paired with an interactive 14-card collectible archive.
            </p>
          </article>

          {/* Row 2 Left (7 cols): Techedify QA Internship */}
          <article className="md:col-span-7">
            <button
              type="button"
              onClick={(e) =>
                openCard('the-qa-tester', e.currentTarget.getBoundingClientRect(), 'expand', {
                  collectOnOpen: true,
                })
              }
              className="group block w-full text-left"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden border border-[var(--border-hairline)] bg-[#101412]">
                <div data-parallax-media className="h-full w-full scale-105 transition-transform duration-700 group-hover:scale-110">
                  <QaShowcaseVisual />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-3xl text-[var(--ink-primary)] transition group-hover:italic sm:text-4xl">
                  Quality Assurance — Techedify
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#7A5C00]">
                  Internship · Card 06
                </span>
              </div>
              <div className="my-3 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>MANUAL / REGRESSION / SMOKE / SANITY / TESTRAIL / JIRA / DEVTOOLS</span>
                <span className="inline-flex items-center gap-1 text-[var(--ink-primary)]">
                  QA Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
            <p className="mt-2 text-xs text-[var(--ink-secondary)]">
              End-to-end verification of SparkEd across administrator and student workflows.
            </p>
          </article>

          {/* Row 2 Right (5 cols): Professional Animation */}
          <article className="md:col-span-5">
            <button
              type="button"
              onClick={(e) =>
                openCard('beyond-the-frames', e.currentTarget.getBoundingClientRect(), 'expand', {
                  collectOnOpen: true,
                })
              }
              className="group block w-full text-left"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden border border-[var(--border-hairline)] bg-[#141310]">
                <div data-parallax-media className="h-full w-full scale-105 transition-transform duration-700 group-hover:scale-110">
                  <AnimationShowcaseVisual />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-3xl text-[var(--ink-primary)] transition group-hover:italic sm:text-4xl">
                  Professional Animation
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#7A5C00]">
                  Media Credits · Card 10
                </span>
              </div>
              <div className="my-3 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>TRADITIONAL / DIGITAL / INTERNATIONAL PRODUCTION</span>
                <span className="inline-flex items-center gap-1 text-[var(--ink-primary)]">
                  Credits <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
            <p className="mt-2 text-xs text-[var(--ink-secondary)]">
              Star vs. the Forces of Evil, Tom and Jerry, Kronk, and national TV commercials.
            </p>
          </article>
        </div>

        {/* Reference A "( MORE PROJECTS )" Hairline Directory for Instant Recruiter Access */}
        <div className="mt-24">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            ( MORE EXPERIENCES &amp; CREDENTIALS )
          </p>
          <div className="border-t border-[var(--border-hairline)]">
            {MORE_EXPERIENCE_ROWS.map((row) => (
              <button
                key={row.slug}
                type="button"
                onClick={() => openCard(row.slug, null, 'expand')}
                className="group flex w-full flex-col justify-between gap-2 border-b border-[var(--border-hairline)] py-4 text-left transition hover:bg-[var(--bg-subtle)] sm:flex-row sm:items-center sm:px-3"
              >
                <span className="font-serif text-2xl text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-2 group-hover:italic sm:text-3xl">
                  {row.title}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
                  <span>{row.tags}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
