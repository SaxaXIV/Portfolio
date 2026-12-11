import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useTransition } from '../context/TransitionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function SaxaBaseVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFEEEB] p-6">
      <div className="grid grid-cols-3 gap-3">
        <div className="flex h-32 w-24 -rotate-6 flex-col justify-between border border-black/15 bg-[#FFFFFF] p-2.5 shadow-sm">
          <span className="font-mono text-[8px] text-[#595959]">01 / XIV</span>
          <span className="font-serif text-lg italic text-[#030303]">Dev</span>
        </div>
        <div className="flex h-36 w-28 flex-col justify-between border border-[#C99A00] bg-[#FFFDF5] p-3 shadow-xl">
          <span className="font-mono text-[8px] font-semibold text-[#7A5C00]">SAXA XIV</span>
          <span className="text-center font-serif text-3xl italic text-[#7A5C00]">XIV</span>
          <span className="text-right font-mono text-[8px] text-[#4A4A4A]">COLLECT</span>
        </div>
        <div className="flex h-32 w-24 rotate-6 flex-col justify-between border border-black/15 bg-[#FFFFFF] p-2.5 shadow-sm">
          <span className="font-mono text-[8px] text-[#595959]">14 / XIV</span>
          <span className="font-serif text-lg italic text-[#030303]">Gold</span>
        </div>
      </div>
    </div>
  );
}

function SaxaHoverOverlay() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[4px] border border-[#C99A00] bg-[#0B0A08] p-5 text-[#F5F5F5] shadow-2xl">
      <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5C400]">
        <span>COLLECTIBLE ENGINE</span>
        <span>14 CARDS + XIV</span>
      </div>
      <p className="text-center font-serif text-2xl italic text-[#FFE082]">
        Slide-to-Rip Sealed Archive
      </p>
      <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
        <span>GSAP · LENIS</span>
        <span>LOCALSTORAGE V2</span>
      </div>
    </div>
  );
}

function QaBaseVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101412] p-6 font-mono text-xs text-white">
      <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] tracking-widest text-white/60">
        <span>TECHEDIFY // AUT: SPARKED</span>
        <span className="text-[#F5C400]">QA PIPELINE</span>
      </div>
      <div className="my-auto space-y-2">
        {[
          ['01 MANUAL TESTING', 'ADMIN & STUDENT ACCOUNTS', 'PASS'],
          ['02 REGRESSION', 'CONFIG & FIX STABILITY', 'VERIFIED'],
          ['03 SMOKE & SANITY', 'CORE AVAILABILITY', 'PASS'],
          ['04 TESTRAIL & JIRA', 'DEFECT TRACEABILITY', 'LOGGED'],
          ['05 CHROME DEVTOOLS', 'API & JSON CHECKS', 'TRACE'],
        ].map(([label, sub, status]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 border border-white/10 bg-white/[0.03] px-3 py-1.5"
          >
            <div>
              <p className="text-[10.5px] font-semibold text-white">{label}</p>
              <p className="text-[9px] text-white/55">{sub}</p>
            </div>
            <span className="border border-[#F5C400]/60 px-2 py-0.5 text-[9px] text-[#F5C400]">
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QaHoverOverlay() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[4px] border border-white/20 bg-[#080B09] p-5 font-mono text-xs text-white shadow-2xl">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#F5C400]">
        Workflow · SparkEd Verification
      </p>
      <p className="font-sans text-sm leading-relaxed text-white/90">
        Requirements → Execution → Expected vs. Actual → Jira Reporting → Retesting → Validation
      </p>
      <p className="text-[10px] text-white/60">6 Expandable Testing Modules + Tool Dossier</p>
    </div>
  );
}

function AnimationBaseVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#141310] p-6 font-mono text-white">
      <div className="flex justify-between text-[10px] tracking-widest text-white/55">
        <span>24 FPS // CEL &amp; DIGITAL</span>
        <span className="text-[#F5C400]">STUDIO CREDITS</span>
      </div>
      <div className="my-auto space-y-2.5 border-y border-white/15 py-4">
        <p className="font-serif text-2xl italic text-white sm:text-3xl">
          Star vs. the Forces of Evil · Tom &amp; Jerry · Kronk
        </p>
        <p className="text-[10.5px] tracking-wider text-white/65">
          BEAR BRAND · TANG FRUIT TEAZ · HI-SMART MULTIVITAMINS
        </p>
      </div>
      <div className="flex justify-between text-[10px] text-white/50">
        <span>TRADITIONAL ANIMATION</span>
        <span>INTERNATIONAL PRODUCTION</span>
      </div>
    </div>
  );
}

function AnimationHoverOverlay() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[4px] border border-[#C99A00]/60 bg-[#1B1811] p-5 text-white shadow-2xl">
      <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#F5C400]">
        05 / 10 · PRODUCTION REEL
      </span>
      <p className="font-serif text-xl italic text-white">
        Broadcast timing, motion arcs, &amp; storyboard discipline carried directly into web UI.
      </p>
      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/65">
        3 TV Series · 3 Commercials
      </span>
    </div>
  );
}

export default function ProjectsShowcase() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { openCard } = useCollection();
  const { triggerTransition } = useTransition();

  const biteDesktop = getMediaAsset('bitebalance-desktop.png');
  const biteRegister = getMediaAsset('bitebalance-register.png');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-case-thumb]').forEach((thumb) => {
        gsap.fromTo(
          thumb,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: thumb,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray('[data-case-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleOpenProject = (slug, label, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerTransition({
      label,
      clickEvent: e,
      onMidpoint: () => openCard(slug, rect, 'expand', { collectOnOpen: true }),
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-scroll-theme="theme-1"
      className="bg-[var(--bg-page)] py-16 transition-colors duration-500 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        {/* Reference A Staggered 8-Column Asymmetric Project Showcase */}
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-8 lg:items-end lg:gap-x-8 lg:gap-y-28">
          {/* Row 1 Left (col-span-3, clean 3:2) */}
          <article className="lg:col-span-3">
            <button
              type="button"
              onClick={(e) => handleOpenProject('bitebalance', '08 · BITEBALANCE', e)}
              className="group block w-full text-left transition-transform duration-150 active:scale-[0.985]"
            >
              <div
                data-case-thumb
                className="relative aspect-[3/2] w-full overflow-hidden rounded-[4px] bg-[#111111]"
              >
                {biteDesktop.isReal && biteDesktop.src ? (
                  <img
                    src={biteDesktop.src}
                    alt="BiteBalance nutrition web application interface"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-white">BiteBalance</div>
                )}

                {biteRegister.isReal && biteRegister.src && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <img
                      src={biteRegister.src}
                      alt=""
                      aria-hidden="true"
                      className="w-[78%] translate-y-6 scale-95 rounded-[4px] border border-white/25 object-cover shadow-2xl transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100"
                    />
                  </div>
                )}
              </div>

              <h3 className="mt-4 font-serif text-3xl font-light text-[var(--ink-primary)] sm:text-4xl">
                BiteBalance
              </h3>
              <div data-case-rule className="my-2.5 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>REACT / NODE.JS / SUPABASE / NETLIFY</span>
                <span className="text-[#7A5C00]">CARD 08 ↗</span>
              </div>
            </button>
            <div className="mt-1.5 flex items-center justify-end">
              <a
                href="https://bitebalancever17.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] underline underline-offset-4 hover:text-[#7A5C00]"
              >
                Live Demo <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>

          {/* Row 1 Right (col-span-4 aligned to grid end) */}
          <article className="lg:col-span-4 lg:col-start-5">
            <button
              type="button"
              onClick={(e) => handleOpenProject('saxa-xiv-portfolio', '09 · SAXA XIV PORTFOLIO', e)}
              className="group block w-full text-left transition-transform duration-150 active:scale-[0.985]"
            >
              <div
                data-case-thumb
                className="relative aspect-[3/2] w-full overflow-hidden rounded-[4px] bg-[#EFEEEB]"
              >
                <SaxaBaseVisual />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="h-[78%] w-[82%] translate-y-6 scale-95 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100">
                    <SaxaHoverOverlay />
                  </div>
                </div>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-light text-[var(--ink-primary)] sm:text-4xl">
                SAXA XIV Portfolio
              </h3>
              <div data-case-rule className="my-2.5 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>REACT / VITE / TAILWIND / GSAP / LENIS / UI-UX</span>
                <span className="text-[#7A5C00]">CARD 09 ↗</span>
              </div>
            </button>
          </article>

          {/* Row 2 Left (col-span-4) */}
          <article className="lg:col-span-4">
            <button
              type="button"
              onClick={(e) => handleOpenProject('the-qa-tester', '06 · TECHEDIFY QA', e)}
              className="group block w-full text-left transition-transform duration-150 active:scale-[0.985]"
            >
              <div
                data-case-thumb
                className="relative aspect-[3/2] w-full overflow-hidden rounded-[4px] bg-[#101412]"
              >
                <QaBaseVisual />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="h-[74%] w-[82%] translate-y-6 scale-95 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100">
                    <QaHoverOverlay />
                  </div>
                </div>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-light text-[var(--ink-primary)] sm:text-4xl">
                Quality Assurance — Techedify
              </h3>
              <div data-case-rule className="my-2.5 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>MANUAL / REGRESSION / SMOKE / SANITY / TESTRAIL / JIRA</span>
                <span className="text-[#7A5C00]">CARD 06 ↗</span>
              </div>
            </button>
          </article>

          {/* Row 2 Right (col-span-3 aligned to grid end) */}
          <article className="lg:col-span-3 lg:col-start-6">
            <button
              type="button"
              onClick={(e) => handleOpenProject('beyond-the-frames', '10 · BEYOND THE FRAMES', e)}
              className="group block w-full text-left transition-transform duration-150 active:scale-[0.985]"
            >
              <div
                data-case-thumb
                className="relative aspect-[3/2] w-full overflow-hidden rounded-[4px] bg-[#141310]"
              >
                <AnimationBaseVisual />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="h-[78%] w-[84%] translate-y-6 scale-95 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100">
                    <AnimationHoverOverlay />
                  </div>
                </div>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-light text-[var(--ink-primary)] sm:text-4xl">
                Professional Animation
              </h3>
              <div data-case-rule className="my-2.5 h-[1px] w-full bg-[var(--border-hairline)]" />
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>TRADITIONAL / DIGITAL / INTERNATIONAL STUDIO</span>
                <span className="text-[#7A5C00]">CARD 10 ↗</span>
              </div>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
