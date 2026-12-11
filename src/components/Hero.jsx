import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, FileText, Layers } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getMediaAsset } from '../data/assets';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { downloadResumePdf } from '../utils/downloadResume';

function CrosshairGridCell() {
  return (
    <div className="swiss-cell grid grid-cols-2 grid-rows-2">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-center justify-center border-[0.5px] border-[var(--border-hairline)]"
        >
          <span
            aria-hidden="true"
            className="star-box-glyph font-mono text-xs text-[var(--ink-primary)] opacity-35"
          >
            +
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { openCard, collectedCount, totalCount } = useCollection();
  const portrait = getMediaAsset('profile1.jpg');

  const [digits, setDigits] = useState(['2', '0', '2', '6']);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  // Reference A's signature 2x2 year digit scramble reveal on load
  useEffect(() => {
    if (reducedMotion) {
      setDigits(['2', '0', '2', '6']);
      return undefined;
    }
    const target = ['2', '0', '2', '6'];
    let frame = 0;
    const timer = setInterval(() => {
      frame += 1;
      if (frame >= 9) {
        setDigits(target);
        clearInterval(timer);
      } else {
        setDigits(target.map(() => String(Math.floor(Math.random() * 10))));
      }
    }, 55);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  // Entrance stagger matching Reference A crisp editorial timing
  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-mask]', {
        yPercent: 100,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('[data-hero-cell]', {
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDownloadPdf = async () => {
    await downloadResumePdf();
    setPdfDownloaded(true);
    setTimeout(() => setPdfDownloaded(false), 2600);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      data-scroll-theme="theme-1"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-page)] pb-12 pt-6 sm:pb-16 sm:pt-8 lg:px-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        {/* 8-Column Swiss Hairline Grid (Reference A architecture) */}
        <div className="swiss-grid-container grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8">
          {/* ROW 1: Monogram, Crosshair Grid, Empty Breather, Portrait Cell, Year 2026, Vertical Discipline Label */}
          <div
            data-hero-cell
            className="swiss-cell flex aspect-square flex-col justify-between p-3 sm:p-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              SAXA
            </span>
            <span className="font-serif text-3xl italic text-[var(--ink-primary)] sm:text-4xl">
              XIV
            </span>
          </div>

          <div data-hero-cell className="swiss-cell hidden aspect-square sm:block">
            <CrosshairGridCell />
          </div>

          <div
            data-hero-cell
            className="swiss-cell hidden aspect-square flex-col justify-end p-3 lg:flex"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {String(collectedCount).padStart(2, '0')} / {totalCount}
              <br />
              Collected
            </span>
          </div>

          <div data-hero-cell className="swiss-cell hidden aspect-square lg:block" />

          {/* Kyle's Actual Portrait Cell */}
          <div
            data-hero-cell
            className="swiss-cell group relative aspect-square overflow-hidden bg-[var(--bg-subtle)] p-2"
          >
            {portrait.isReal && portrait.src ? (
              <img
                src={portrait.src}
                alt="Joshua Kyle C. Dimayuga portrait"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-serif text-2xl">
                JKD
              </div>
            )}
            <span className="absolute bottom-1.5 right-2 border border-black/15 bg-[#FFFFFF]/95 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-[#030303]">
              PROFILE
            </span>
          </div>

          {/* 2x2 Scrambling 2026 Cell (Reference A) */}
          <div
            data-hero-cell
            aria-label="Portfolio year 2026"
            className="swiss-cell hidden aspect-square grid-cols-2 grid-rows-2 sm:grid"
          >
            {digits.map((d, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center border-[0.5px] border-[var(--border-hairline)] font-mono text-sm text-[var(--ink-muted)]"
              >
                {d}
              </div>
            ))}
          </div>

          <div data-hero-cell className="swiss-cell hidden aspect-square lg:block">
            <CrosshairGridCell />
          </div>

          {/* Vertical Rotated Role Cell (Reference A top-right cell) */}
          <div
            data-hero-cell
            className="swiss-cell flex aspect-square min-h-[118px] items-center justify-center p-1 sm:min-h-0 sm:p-2"
          >
            <span
              className="whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] sm:text-[9.5px] sm:tracking-[0.2em]"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              WEB · UI/UX · QA
            </span>
          </div>

          {/* ROW 2: Monumental Mixed Upright/Italic Name H1 spanning full grid width */}
          <div className="swiss-cell col-span-3 px-4 py-7 sm:col-span-6 sm:px-8 sm:py-10 lg:col-span-8 lg:px-10 lg:py-12">
            <div className="overflow-hidden">
              <p
                data-hero-mask
                className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]"
              >
                {PROFILE.brand} — {PROFILE.concept} // {PROFILE.contact.location}
              </p>
            </div>
            <h1 className="font-serif text-[clamp(2.85rem,7.8vw,6.9rem)] leading-[0.94] tracking-[-0.02em] text-[var(--ink-primary)]">
              <span className="block overflow-hidden">
                <span data-hero-mask className="block">
                  J<span className="italic">o</span>sh<span className="italic">ua</span> K
                  <span className="italic">yl</span>e
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-mask className="block">
                  C. D<span className="italic">ima</span>y<span className="italic">ug</span>a
                </span>
              </span>
            </h1>
          </div>

          {/* ROW 3: Editorial Statement + Actions (6 cols on lg) + Pixel Asterisk + Pixel Scroll Down */}
          <div
            data-hero-cell
            className="swiss-cell col-span-3 flex flex-col justify-between p-5 sm:col-span-6 sm:p-7 lg:col-span-6"
          >
            <div className="max-w-2xl space-y-2">
              <h2 className="font-serif text-3xl leading-tight text-[var(--ink-primary)] sm:text-4xl">
                {PROFILE.headlines.primary}{' '}
                <span className="italic text-[var(--ink-secondary)]">
                  {PROFILE.headlines.secondary}
                </span>
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                “{PROFILE.headlines.tagline}”
              </p>
            </div>

            {/* Required Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--bg-page)] transition hover:opacity-85"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => openCard('the-credentials', null, 'expand')}
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View Résumé</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-primary)] transition hover:border-[#C99A00]"
              >
                <Download className="h-3.5 w-3.5 text-[#C99A00]" />
                <span>{pdfDownloaded ? 'PDF Downloaded!' : 'Download Résumé'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('collection')}
                className="inline-flex items-center gap-2 border border-[#C99A00] bg-[#F5C400]/15 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#7D5E00] transition hover:bg-[#F5C400] hover:text-[#030303]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Explore Collection</span>
              </button>
            </div>
          </div>

          {/* Pixel Asterisk Cell (Reference A motif) */}
          <div
            data-hero-cell
            className="swiss-cell hidden items-center justify-center p-4 lg:flex"
          >
            <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--ink-muted)]" aria-hidden="true">
              <path
                d="M30 8h4v48h-4zM8 30h48v4H8zM15 15l3 0 31 31-3 3-31-31zM46 15l3 3-31 31-3-3z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Reference A Pixel Diagonal Scroll Down Cell */}
          <button
            data-hero-cell
            type="button"
            onClick={() => scrollToSection('projects')}
            aria-label="Scroll Down to Projects"
            className="swiss-cell group col-span-3 flex items-center justify-between gap-2 p-4 text-left transition hover:bg-[var(--bg-subtle)] sm:col-span-6 lg:col-span-1 lg:flex-col lg:justify-center"
          >
            <svg
              viewBox="0 0 48 48"
              className="h-10 w-10 text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            >
              <path
                d="M34 10h4v4h-4v-4zm-4 4h4v4h-4v-4zm-4 4h4v4h-4v-4zm-4 4h4v4h-4v-4zm-4 4h4v4h-4v-4zm-4 4h4v4h-4v-4zM10 18h4v20h20v-4H14V18h-4z"
                fill="currentColor"
              />
            </svg>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
              Scroll Down
            </span>
          </button>

          {/* ROW 4: Statistics & 30-Second Recruiter Fast-Access Strip */}
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              data-hero-cell
              className="swiss-cell flex flex-col justify-center p-4 sm:col-span-2 lg:col-span-1"
            >
              <div className="font-serif text-3xl text-[var(--ink-primary)] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {stat.label}
              </div>
            </div>
          ))}

          <div
            data-hero-cell
            className="swiss-cell col-span-3 flex flex-col justify-center gap-2.5 p-4 sm:col-span-6 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              {PROFILE.identities.map((id, i) => (
                <span key={id} className="inline-flex items-center gap-2">
                  <span>{id}</span>
                  {i < PROFILE.identities.length - 1 && (
                    <span aria-hidden="true" className="opacity-35">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Quick Open:
              </span>
              {[
                { label: 'Tech Stack', slug: 'the-tech-arsenal' },
                { label: 'BiteBalance', slug: 'bitebalance' },
                { label: 'Techedify QA', slug: 'the-qa-tester' },
                { label: 'Contact', slug: 'lets-connect' },
              ].map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => openCard(item.slug, null, 'expand')}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)] hover:bg-[var(--bg-page)]"
                >
                  {item.label} ↗
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
