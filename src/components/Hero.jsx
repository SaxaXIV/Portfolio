import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { openCard } = useCollection();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#303030] bg-[#080808] bg-architectural-grid"
    >
      {/* Subtle restrained gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#F5C400]/[0.06] blur-3xl"
      />
      {/* Giant background watermark inspired by editorial trading-card showcases */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 select-none overflow-hidden text-center font-display text-[20vw] font-bold leading-none tracking-tighter text-white/[0.025]"
      >
        SAXA XIV
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left editorial display */}
          <div className="lg:col-span-8">
            <div
              data-hero-reveal
              className="mb-5 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#303030] bg-[#111111] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em]"
            >
              <span className="h-2 w-2 rounded-full bg-[#F5C400]" />
              <span className="text-[#F5C400]">{PROFILE.brand}</span>
              <span className="text-[#606060]">/</span>
              <span className="text-[#A0A0A0]">{PROFILE.concept}</span>
            </div>

            <div data-hero-reveal className="mb-4">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B89A55]">
                Portfolio Owner
              </p>
              <h1 className="mt-1 font-display text-4xl font-bold leading-[0.98] tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl">
                {PROFILE.owner.firstName}{' '}
                <span className="block font-serif font-normal italic text-[#F5C400]">
                  {PROFILE.owner.lastName}
                </span>
              </h1>
            </div>

            <div data-hero-reveal className="mt-6 max-w-2xl space-y-3">
              <p className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                {PROFILE.headlines.primary}
              </p>
              <p className="text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
                {PROFILE.headlines.secondary}
              </p>
              <p className="font-serif text-lg italic text-[#FFE082]">
                “{PROFILE.headlines.tagline}”
              </p>
            </div>

            {/* Primary Actions */}
            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton
                type="button"
                onClick={scrollToCollection}
                className="inline-flex items-center gap-2 rounded border border-[#F5C400] bg-[#F5C400] px-5 py-3 font-display text-sm font-semibold tracking-wide text-[#080808] transition hover:bg-[#FFE082]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => openCard('the-credentials')}
                className="inline-flex items-center gap-2 rounded border border-[#303030] bg-[#111111] px-5 py-3 font-display text-sm font-medium text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                <FileText className="h-4 w-4 text-[#F5C400]" />
                <span>View Résumé</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex items-center gap-2 rounded border border-[#303030] bg-transparent px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#B89A55] transition hover:border-[#B89A55] hover:text-[#FFE082]"
              >
                <Download className="h-4 w-4" />
                <span>Download Résumé</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right dossier summary + statistics */}
          <div className="lg:col-span-4">
            <div
              data-hero-reveal
              className="rounded-lg border border-[#303030] bg-[#111111]/95 p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#303030] pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
                <span>Disciplines</span>
                <span className="text-[#F5C400]">XIV // 06 ROLES</span>
              </div>

              <ul className="mb-6 flex flex-wrap gap-2">
                {PROFILE.identities.map((role) => (
                  <li
                    key={role}
                    className="rounded border border-[#303030] bg-[#191919] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F5]"
                  >
                    {role}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-2 border-t border-[#303030] pt-4">
                {PROFILE.stats.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <div className="font-display text-lg font-bold text-[#F5C400] sm:text-xl">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A0A0A0]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
