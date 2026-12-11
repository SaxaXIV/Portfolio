import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import { downloadResumePdf } from '../utils/downloadResume';
import MagneticButton from './MagneticButton';

const HERO_FAN_CARDS = [
  {
    slug: 'coffee-master',
    number: '04',
    title: 'Coffee Master',
    serif: 'Leadership',
    tab: '(EXPERIENCE)',
    filename: 'starbucks.jpg',
    position: 'object-top',
    depth: 0.65,
    restClass:
      '-rotate-12 -translate-x-16 translate-y-6 hover:-translate-y-2 hover:-rotate-6 hover:z-30',
  },
  {
    slug: 'beyond-the-code',
    number: '13',
    title: 'Beyond the Code',
    serif: 'Passions',
    tab: '(LORE)',
    filename: 'guitar.jpg',
    position: 'object-center',
    depth: 0.95,
    restClass:
      'rotate-12 translate-x-16 translate-y-8 hover:-translate-y-2 hover:rotate-6 hover:z-30',
  },
  {
    slug: 'the-developer',
    number: '01',
    title: 'The Developer',
    serif: 'Identity',
    tab: '(PROFILE)',
    filename: 'profile1.jpg',
    position: 'object-top',
    depth: 1.35,
    restClass: 'z-20 rotate-0 translate-y-0 hover:-translate-y-3 hover:scale-[1.03] hover:z-30',
  },
];

export default function Hero() {
  const heroRef = useRef(null);
  const fanContainerRef = useRef(null);
  const cardSlotRefs = useRef([]);
  const fanRafRef = useRef(null);
  const fanStateRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const { openCard, collectedCount, totalCount } = useCollection();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        opacity: 0,
        duration: 0.55,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'opacity',
      });
      gsap.from('[data-hero-fan-card]', {
        opacity: 0,
        y: 26,
        scale: 0.94,
        duration: 0.65,
        stagger: 0.09,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      if (fanRafRef.current) cancelAnimationFrame(fanRafRef.current);
    };
  }, []);

  const runFanParallax = () => {
    if (fanRafRef.current) return;
    const tick = () => {
      const s = fanStateRef.current;
      s.x += (s.tx - s.x) * 0.12;
      s.y += (s.ty - s.y) * 0.12;

      cardSlotRefs.current.forEach((wrapper, idx) => {
        if (!wrapper) return;
        const depth = HERO_FAN_CARDS[idx]?.depth || 1;
        wrapper.style.transform = `translate3d(${(s.x * depth).toFixed(2)}px, ${(
          s.y * depth
        ).toFixed(2)}px, 0)`;
      });

      if (Math.abs(s.tx - s.x) < 0.05 && Math.abs(s.ty - s.y) < 0.05) {
        s.x = s.tx;
        s.y = s.ty;
        fanRafRef.current = null;
        return;
      }
      fanRafRef.current = requestAnimationFrame(tick);
    };
    fanRafRef.current = requestAnimationFrame(tick);
  };

  const handleFanMove = (e) => {
    if (!finePointer || reducedMotion || !fanContainerRef.current) return;
    const rect = fanContainerRef.current.getBoundingClientRect();
    fanStateRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    fanStateRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    runFanParallax();
  };

  const handleFanLeave = () => {
    fanStateRef.current.tx = 0;
    fanStateRef.current.ty = 0;
    if (finePointer && !reducedMotion) {
      runFanParallax();
    }
  };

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
      {/* Subtle gold radial ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[480px] w-[480px] rounded-full bg-[#F5C400]/[0.07] blur-3xl"
      />

      {/* Giant typographic background anchor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 select-none overflow-hidden text-center font-display text-[21vw] font-bold leading-none tracking-tighter text-white/[0.024]"
      >
        SAXA XIV
      </div>

      {/* Crisp Editorial HUD Metadata Rail */}
      <div className="relative border-b border-[#222222] bg-[#0A0A0A]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#A0A0A0] sm:px-6 lg:px-8">
          <span className="text-[#F5C400]">
            {String(collectedCount).padStart(2, '0')} / {totalCount} · EXPERIENCES COLLECTED
          </span>
          <span className="hidden sm:inline">
            {PROFILE.brand} // {PROFILE.concept}
          </span>
          <span>{PROFILE.contact.location}</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Monumental Editorial Display */}
          <div className="lg:col-span-7">
            <div data-hero-reveal className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#F5C400]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B89A55]">
                {PROFILE.portfolioLabel} · Edition XIV
              </span>
            </div>

            <h1
              data-hero-reveal
              className="font-display text-5xl font-bold leading-[0.94] tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-[5.2rem]"
            >
              {PROFILE.owner.firstName}
              <span className="block font-serif font-normal italic tracking-normal text-[#F5C400]">
                {PROFILE.owner.lastName}
              </span>
            </h1>

            <div data-hero-reveal className="mt-6 max-w-xl space-y-2.5">
              <p className="font-display text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-2xl">
                {PROFILE.headlines.primary}
              </p>
              <p className="text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                {PROFILE.headlines.secondary}
              </p>
              <p className="font-serif text-lg italic text-[#FFE082]">
                “{PROFILE.headlines.tagline}”
              </p>
            </div>

            {/* Primary Actions */}
            <div data-hero-reveal className="mt-7 flex flex-wrap items-center gap-3">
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
                onClick={() => openCard('the-credentials', null, 'expand', { bypassPack: true })}
                className="inline-flex items-center gap-2 rounded border border-[#303030] bg-[#111111] px-5 py-3 font-display text-sm font-medium text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                <FileText className="h-4 w-4 text-[#F5C400]" />
                <span>View Résumé</span>
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex items-center gap-2 rounded border border-[#303030] bg-transparent px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#B89A55] transition hover:border-[#B89A55] hover:text-[#FFE082]"
              >
                <Download className="h-4 w-4" />
                <span>Download Résumé</span>
              </MagneticButton>
            </div>

            {/* Architectural Ledger: Stats + Minimal Disciplines */}
            <div data-hero-reveal className="mt-9 border-t border-[#262626] pt-6">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {PROFILE.stats.map((stat) => (
                  <div key={stat.label} className="border-l border-[#303030] pl-3">
                    <div className="font-display text-xl font-bold text-[#F5C400] sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#A0A0A0]">
                {PROFILE.identities.map((role, idx) => (
                  <span key={role} className="inline-flex items-center gap-2">
                    <span className="text-[#D4D4D4]">{role}</span>
                    {idx < PROFILE.identities.length - 1 && (
                      <span aria-hidden="true" className="text-[#F5C400]/60">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Interactive Fanned Collector Card Hand with Multi-Depth Parallax */}
          <div
            ref={fanContainerRef}
            className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center"
            onMouseMove={handleFanMove}
            onMouseLeave={handleFanLeave}
          >
            <div className="relative flex h-[390px] w-full max-w-[380px] items-center justify-center">
              {HERO_FAN_CARDS.map((item, idx) => {
                const asset = getMediaAsset(item.filename);
                return (
                  <div
                    key={item.slug}
                    ref={(el) => {
                      cardSlotRefs.current[idx] = el;
                    }}
                    data-hero-fan-card
                    className="absolute flex items-center justify-center"
                  >
                    <button
                      type="button"
                      onClick={(e) =>
                        openCard(item.slug, e.currentTarget.getBoundingClientRect(), 'expand', {
                          bypassPack: true,
                        })
                      }
                      aria-label={`Open ${item.title} experience card`}
                      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                      className={`card-chamfer group h-[320px] w-[224px] cursor-pointer overflow-hidden border border-[#B89A55]/75 bg-[#151515] p-1.5 text-left shadow-[0_24px_48px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-[#F5C400] ${item.restClass}`}
                    >
                      <div className="card-inner-chamfer flex h-full w-full flex-col justify-between border border-[#2B2B2B] bg-[#101010] p-2.5">
                        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
                          <span className="text-[#F5C400]">SAXA · {item.number}</span>
                          <span className="text-[#B89A55]">{item.tab}</span>
                        </div>
                        <div className="my-2 flex-1 overflow-hidden rounded-sm border border-[#2A2A2A] bg-[#080808]">
                          {asset.isReal && asset.src && (
                            <img
                              src={asset.src}
                              alt={item.title}
                              className={`h-full w-full object-cover ${item.position} transition duration-500 group-hover:scale-105`}
                            />
                          )}
                        </div>
                        <div className="flex items-baseline justify-between gap-1">
                          <span className="font-display text-sm font-bold text-[#F5F5F5]">
                            {item.title}
                          </span>
                          <span className="font-serif text-xs italic text-[#F5C400]">
                            {item.serif}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
              Interactive Hand · Select any card to inspect
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
