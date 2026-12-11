import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useTransition } from '../context/TransitionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_SKILLS = [
  'UI/UX DESIGN',
  'LOCALIZED UX',
  'HTML5 & CSS3',
  'REACT.JS',
  'TAILWIND CSS',
  'DIGITAL ANIMATION',
  'TRADITIONAL ANIMATION',
  'STARBUCKS LEADERSHIP',
];

const DEV_SKILLS = [
  'NODE.JS & EXPRESS',
  'DJANGO & REST APIs',
  'SUPABASE & SQL',
  'MANUAL & REGRESSION',
  'TESTRAIL & JIRA',
  'CHROME DEVTOOLS',
  'SPARKED AUT',
  'C# / DEPLOYMENT',
];

function PixelStarGlyph({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <rect x="15" y="3" width="2" height="26" />
      <rect x="3" y="15" width="26" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="19" y="19" width="2" height="2" />
      <rect x="21" y="21" width="2" height="2" />
      <rect x="23" y="23" width="2" height="2" />
      <rect x="23" y="7" width="2" height="2" />
      <rect x="21" y="9" width="2" height="2" />
      <rect x="19" y="11" width="2" height="2" />
      <rect x="11" y="19" width="2" height="2" />
      <rect x="9" y="21" width="2" height="2" />
      <rect x="7" y="23" width="2" height="2" />
    </svg>
  );
}

function ServiceGridMatrix({ label, skills, accentTheme }) {
  return (
    <div className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-0">
      {/* Desktop 8x3 Architectural Matrix */}
      <div className="swiss-grid-container relative hidden overflow-hidden lg:block">
        <div className="grid grid-cols-8">
          {Array.from({ length: 24 }).map((_, idx) => {
            const resolvedLabel =
              idx >= 2 && idx <= 5
                ? skills[idx - 2]
                : idx >= 18 && idx <= 21
                ? skills[idx - 14]
                : null;

            return (
              <div
                key={idx}
                data-service-cell
                className="swiss-cell flex aspect-square items-center justify-center p-3 text-center transition-colors duration-300 hover:bg-[var(--bg-page)]"
              >
                {resolvedLabel && (
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      accentTheme === 'teal' ? 'text-[#2B5164]' : 'text-[#90211D]'
                    }`}
                  >
                    {resolvedLabel}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Centered monumental serif wordmark spanning across grid (Reference A Services Grid) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          <h3 className="font-serif text-[clamp(3.2rem,9.5vw,9.5rem)] font-extralight leading-none tracking-[-0.03em] text-[var(--ink-primary)]">
            {label}
          </h3>
        </div>
      </div>

      {/* Mobile & Tablet (< lg) Compact 2x4 Architectural Grid + Wordmark */}
      <div className="swiss-grid-container overflow-hidden lg:hidden">
        <div className="swiss-cell flex items-center justify-center py-8">
          <h3 className="font-serif text-5xl font-light tracking-[-0.03em] text-[var(--ink-primary)] sm:text-6xl">
            {label}
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              data-mobile-service-cell
              className="swiss-cell flex aspect-[4/3] items-center justify-center p-3 text-center transition-transform duration-150 active:scale-[0.97]"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                  accentTheme === 'teal' ? 'text-[#2B5164]' : 'text-[#90211D]'
                }`}
              >
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EditorialStory() {
  const aboutRef = useRef(null);
  const horizontalWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const rotatingBoxRef = useRef(null);

  const reducedMotion = useReducedMotion();
  const { openCard } = useCollection();
  const { triggerTransition } = useTransition();

  const coffeePhoto = getMediaAsset('starbucks.jpg');
  const guitarPhoto = getMediaAsset('guitar.jpg');

  // About section text masks & photo reveals (Reference A + authentic photos)
  useEffect(() => {
    if (reducedMotion || !aboutRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-split-reveal]').forEach((el) => {
        gsap.from(el, {
          yPercent: 40,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('[data-about-photo]').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: frame,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, aboutRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Reference A Pinned 4-Panel Horizontal Scroll (Desktop lg+, graceful theme triggers on < lg)
  useEffect(() => {
    if (!horizontalWrapperRef.current) return undefined;

    const mm = gsap.matchMedia();

    if (!reducedMotion) {
      mm.add('(min-width: 1024px)', () => {
        const wrapper = horizontalWrapperRef.current;
        const track = trackRef.current;
        if (!wrapper || !track) return undefined;

        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: () => `+=${Math.max(2400, track.scrollWidth - window.innerWidth)}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onEnter: () => document.documentElement.setAttribute('data-theme', 'theme-2'),
            onEnterBack: () => document.documentElement.setAttribute('data-theme', 'theme-3'),
            onLeave: () => document.documentElement.setAttribute('data-theme', 'theme-collection'),
            onLeaveBack: () => document.documentElement.setAttribute('data-theme', 'theme-1'),
            onUpdate: (self) => {
              const nextTheme = self.progress < 0.48 ? 'theme-2' : 'theme-3';
              if (document.documentElement.getAttribute('data-theme') !== nextTheme) {
                document.documentElement.setAttribute('data-theme', nextTheme);
              }
              if (rotatingBoxRef.current) {
                gsap.set(rotatingBoxRef.current, {
                  rotation: self.progress * 540,
                });
              }
            },
          },
        });

        return () => {
          tween.kill();
        };
      });
      mm.add('(max-width: 1023px)', () => {
        const mobileCells = gsap.utils.toArray('[data-mobile-service-cell]');
        if (mobileCells.length === 0) return undefined;
        gsap.set(mobileCells, { opacity: 0, y: 16 });
        const triggers = ScrollTrigger.batch(mobileCells, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          },
        });
        return () => triggers.forEach((t) => t.kill());
      });
    }

    return () => mm.revert();
  }, [reducedMotion]);

  const handleOpenCardTransition = (slug, label, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerTransition({
      label,
      clickEvent: e,
      onMidpoint: () => openCard(slug, rect, 'expand', { collectOnOpen: false }),
    });
  };

  return (
    <div>
      {/* ==================== ( ABOUT ME ) — REFERENCE A EDITORIAL SPREAD ==================== */}
      <section
        id="about"
        ref={aboutRef}
        data-scroll-theme="theme-1"
        className="bg-[var(--bg-page)] py-20 transition-colors duration-500 sm:py-32 lg:px-10"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-8">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                ( ABOUT ME )
              </p>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <p
                data-split-reveal
                className="font-sans text-2xl font-normal leading-[1.38] tracking-[-0.015em] text-[var(--ink-primary)] sm:text-[32px]"
              >
                {PROFILE.professionalSummary} Bridging international 24fps animation production,{' '}
                <strong className="font-medium">Starbucks Coffee Master</strong> hospitality
                leadership, full-stack web development, and clinical QA engineering into thoughtful
                digital experiences.
              </p>

              {/* Personal Photographs with Reference A Clip-Path Mask Reveals */}
              <div className="grid gap-6 pt-4 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-7">
                  <button
                    type="button"
                    onClick={(e) => handleOpenCardTransition('coffee-master', '04 · COFFEE MASTER', e)}
                    data-about-photo
                    className="group relative block w-full overflow-hidden rounded-[4px] bg-[var(--bg-subtle)] text-left"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      {coffeePhoto.isReal && coffeePhoto.src && (
                        <img
                          src={coffeePhoto.src}
                          alt="Joshua Kyle C. Dimayuga as Starbucks Certified Coffee Master"
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                  </button>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    <span>STARBUCKS COFFEE MASTER · 2020–2026</span>
                    <button
                      type="button"
                      onClick={(e) => handleOpenCardTransition('coffee-master', '04 · COFFEE MASTER', e)}
                      className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-[#7A5C00]"
                    >
                      Card 04 ↗
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-5">
                  <button
                    type="button"
                    onClick={(e) => handleOpenCardTransition('beyond-the-code', '13 · BEYOND THE CODE', e)}
                    data-about-photo
                    className="group relative block w-full overflow-hidden rounded-[4px] bg-[var(--bg-subtle)] text-left"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      {guitarPhoto.isReal && guitarPhoto.src && (
                        <img
                          src={guitarPhoto.src}
                          alt="Joshua Kyle playing electric guitar"
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                  </button>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    <span>MUSIC &amp; ANIMATION DISCIPLINE</span>
                    <button
                      type="button"
                      onClick={(e) => handleOpenCardTransition('the-animator', '05 · THE ANIMATOR', e)}
                      className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-[#7A5C00]"
                    >
                      Card 05 ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== DESKTOP (lg+): REFERENCE A PINNED HORIZONTAL SERVICES TRACK ==================== */}
      <div
        ref={horizontalWrapperRef}
        className="hidden overflow-hidden bg-[var(--bg-page)] transition-colors duration-500 lg:block"
      >
        <div ref={trackRef} className="flex h-screen w-[400vw] items-center">
          {/* Panel 1: ( DESIGN ) Statement */}
          <div className="flex h-full w-screen shrink-0 flex-col items-center justify-center px-10 text-center">
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.22em] text-[#385A6B]">
              ( DESIGN &amp; CREATIVE )
            </p>
            <h2 className="max-w-5xl font-serif text-[clamp(3.2rem,6.8vw,6.8rem)] font-extralight leading-[1.03] tracking-[-0.03em] text-[#2B5164]">
              Solving problems
              <br />
              through{' '}
              <span
                ref={rotatingBoxRef}
                className="mx-3 inline-flex h-[1.05em] w-[1.05em] items-center justify-center bg-[#FFFFFF] align-middle text-[#2B5164] shadow-sm"
              >
                <PixelStarGlyph className="h-[58%] w-[58%]" />
              </span>{' '}
              <span className="italic">intuitive</span> and
              <br />
              <span className="italic">delightful</span> interfaces.
            </h2>
          </div>

          {/* Panel 2: Design 8x3 Architectural Matrix */}
          <div className="flex h-full w-screen shrink-0 flex-col items-center justify-center px-10">
            <ServiceGridMatrix label="Design" skills={DESIGN_SKILLS} accentTheme="teal" />
          </div>

          {/* Panel 3: ( DEVELOPMENT & QA ) Statement */}
          <div className="flex h-full w-screen shrink-0 flex-col items-center justify-center px-10 text-center">
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.22em] text-[#6E3330]">
              ( DEVELOPMENT &amp; QUALITY ASSURANCE )
            </p>
            <h2 className="max-w-5xl font-serif text-[clamp(3.2rem,6.8vw,6.8rem)] font-extralight leading-[1.03] tracking-[-0.03em] text-[#90211D]">
              Engineering{' '}
              <span className="mx-3 inline-flex h-[1.05em] w-[1.05em] items-center justify-center bg-[#FFFFFF] align-middle font-mono text-[0.38em] font-semibold text-[#90211D] shadow-sm">
                &lt;/&gt;
              </span>{' '}
              <span className="italic">reliable</span> systems
              <br />
              and <span className="italic">verified</span> software.
            </h2>
          </div>

          {/* Panel 4: Engineering 8x3 Architectural Matrix */}
          <div className="flex h-full w-screen shrink-0 flex-col items-center justify-center px-10">
            <ServiceGridMatrix label="Engineering" skills={DEV_SKILLS} accentTheme="crimson" />
          </div>
        </div>
      </div>

      {/* ==================== MOBILE / TABLET (< lg): STACKED THEME-2 & THEME-3 SECTIONS ==================== */}
      <div className="lg:hidden">
        <section
          data-scroll-theme="theme-2"
          className="bg-[var(--bg-page)] px-4 py-20 transition-colors duration-500 sm:px-6"
        >
          <div className="mx-auto max-w-[1360px] space-y-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#385A6B]">
              ( DESIGN &amp; CREATIVE )
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#2B5164] sm:text-6xl">
              Solving problems through <span className="italic">intuitive</span> and{' '}
              <span className="italic">delightful</span> interfaces.
            </h2>
            <ServiceGridMatrix label="Design" skills={DESIGN_SKILLS} accentTheme="teal" />
          </div>
        </section>

        <section
          data-scroll-theme="theme-3"
          className="bg-[var(--bg-page)] px-4 py-20 transition-colors duration-500 sm:px-6"
        >
          <div className="mx-auto max-w-[1360px] space-y-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6E3330]">
              ( DEVELOPMENT &amp; QUALITY ASSURANCE )
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#90211D] sm:text-6xl">
              Engineering <span className="italic">reliable</span> systems and{' '}
              <span className="italic">verified</span> software.
            </h2>
            <ServiceGridMatrix label="Engineering" skills={DEV_SKILLS} accentTheme="crimson" />
          </div>
        </section>
      </div>
    </div>
  );
}
