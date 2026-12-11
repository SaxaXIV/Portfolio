import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_CAPABILITIES = [
  'UI/UX DESIGN',
  'LOCALIZED UX RESEARCH',
  'HTML5 & CSS3',
  'REACT.JS',
  'TAILWIND CSS',
  'TRADITIONAL ANIMATION',
  'DIGITAL ANIMATION',
];

const ENGINEERING_CAPABILITIES = [
  'JAVASCRIPT ES6+',
  'NODE.JS & EXPRESS',
  'DJANGO & REST APIS',
  'SQL & SUPABASE',
  'TESTRAIL & JIRA',
  'CHROME DEVTOOLS',
  'MANUAL & REGRESSION QA',
];

export default function EditorialStory() {
  const storyRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { openCard } = useCollection();

  const starbucksImg = getMediaAsset('starbucks.jpg');
  const guitarImg = getMediaAsset('guitar.jpg');

  useEffect(() => {
    if (reducedMotion || !storyRef.current) return undefined;
    const ctx = gsap.context(() => {
      // Reference A photo clip-path reveal
      gsap.utils.toArray('[data-photo-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, storyRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={storyRef}>
      {/* ( ABOUT ME ) Spread — Theme 1 */}
      <section
        id="about"
        data-scroll-theme="theme-1"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-20 sm:py-28 lg:px-10"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                ( ABOUT ME )
              </p>
            </div>

            <div className="space-y-10 lg:col-span-9">
              <p className="font-sans text-xl leading-relaxed text-[var(--ink-primary)] sm:text-3xl sm:leading-[1.38]">
                Adaptable and detail-oriented IT professional uniting{' '}
                <span className="font-serif italic">clean frontend engineering</span>, localized
                UI/UX research, and software quality assurance. Backed by{' '}
                <span className="font-serif italic">6+ years</span> at Starbucks Coffee Company as a
                Certified Coffee Master and production deadlines for international animation
                studios.
              </p>

              {/* Layered Photography Composition (Starbucks + Guitar) */}
              <div className="grid gap-6 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-7">
                  <button
                    type="button"
                    onClick={() => openCard('coffee-master', null, 'expand')}
                    className="group block w-full text-left"
                  >
                    <div
                      data-photo-reveal
                      className="aspect-[4/5] max-h-[460px] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                    >
                      {starbucksImg.isReal && starbucksImg.src && (
                        <img
                          src={starbucksImg.src}
                          alt="Joshua Kyle C. Dimayuga — Starbucks Certified Coffee Master"
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      <span>Starbucks Coffee Master · 2020–2026</span>
                      <span className="text-[var(--ink-primary)] group-hover:underline">
                        Open Experience ↗
                      </span>
                    </div>
                  </button>
                </div>

                <div className="sm:col-span-5">
                  <button
                    type="button"
                    onClick={() => openCard('beyond-the-code', null, 'expand')}
                    className="group block w-full text-left"
                  >
                    <div
                      data-photo-reveal
                      className="aspect-square w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                    >
                      {guitarImg.isReal && guitarImg.src && (
                        <img
                          src={guitarImg.src}
                          alt="Joshua Kyle playing electric guitar"
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      <span>Beyond the Code · Music &amp; RPGs</span>
                      <span className="text-[var(--ink-primary)] group-hover:underline">
                        Inspect ↗
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Theme 2 Band: Design & Creative Craft (#EFEEEB / #2B5164) */}
      <section
        id="experience"
        data-scroll-theme="theme-2"
        className="border-b border-[var(--border-hairline)] py-20 transition-colors duration-500 sm:py-28 lg:px-10"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              ( DESIGN &amp; CREATIVE )
            </p>
            <h2 className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-[1.06] text-[var(--ink-primary)] sm:text-6xl lg:text-7xl">
              Solving problems through{' '}
              <span className="mx-2 inline-flex h-11 w-11 rotate-45 items-center justify-center bg-[var(--bg-surface)] align-middle shadow-sm">
                <span className="-rotate-45 font-mono text-xl text-[var(--ink-primary)]">*</span>
              </span>{' '}
              <span className="italic">intuitive</span> and{' '}
              <span className="italic">delightful</span> interfaces.
            </h2>
          </div>

          {/* Reference A Square Hairline Capability Grid */}
          <div className="swiss-grid-container mt-14 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
            {DESIGN_CAPABILITIES.map((skill) => (
              <div
                key={skill}
                className="swiss-cell flex aspect-square items-center justify-center bg-[var(--bg-surface)]/70 p-4 text-center transition hover:bg-[var(--bg-surface)]"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Driven Theme 3 Band: Engineering, QA & Transferable Leadership (#F2EBDE / #90211D) */}
      <section
        data-scroll-theme="theme-3"
        className="border-b border-[var(--border-hairline)] py-20 transition-colors duration-500 sm:py-28 lg:px-10"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              ( ENGINEERING &amp; QA )
            </p>
            <h2 className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-[1.06] text-[var(--ink-primary)] sm:text-6xl lg:text-7xl">
              Complemented with <span className="italic">clean code</span> and end-to-end{' '}
              <span className="italic">verification.</span>
            </h2>
          </div>

          <div className="swiss-grid-container mt-14 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
            {ENGINEERING_CAPABILITIES.map((skill) => (
              <div
                key={skill}
                className="swiss-cell flex aspect-square items-center justify-center bg-[var(--bg-surface)]/70 p-4 text-center transition hover:bg-[var(--bg-surface)]"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  {skill}
                </span>
              </div>
            ))}
          </div>

          {/* Transferable Experience Storytelling for Hiring Managers */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Starbucks Coffee Company · 2020–2026
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[var(--ink-primary)]">
                Coffee Master Operational Leadership
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Peak-hour triage, customer conflict resolution, inventory accuracy, and strict
                quality standards translate directly into calm incident handling, clear bug reports,
                and dependable team collaboration.
              </p>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                International Studio &amp; Commercials
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[var(--ink-primary)]">
                Animation Pipeline Precision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Meeting strict studio deadlines on <em>Star vs. the Forces of Evil</em>,{' '}
                <em>Tom and Jerry</em>, and <em>Kronk</em> sharpened frame-accurate defect spotting,
                UI motion timing, and visual consistency under pressure.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
