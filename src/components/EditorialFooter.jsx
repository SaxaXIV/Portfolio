import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { downloadResumePdf } from '../utils/downloadResume';

gsap.registerPlugin(ScrollTrigger);

function getManilaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '00:00:00';
  }
}

export default function EditorialFooter() {
  const footerRef = useRef(null);
  const fillWordmarkRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { openCard } = useCollection();

  const [copied, setCopied] = useState(false);
  const [pdfDone, setPdfDone] = useState(false);
  const [phtTime, setPhtTime] = useState(getManilaTime);

  useEffect(() => {
    const id = setInterval(() => setPhtTime(getManilaTime()), 1000);
    return () => clearInterval(id);
  }, []);

  // Reference A scroll-driven bottom-up outline-to-solid fill on giant footer wordmark
  useEffect(() => {
    if (reducedMotion || !footerRef.current || !fillWordmarkRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fillWordmarkRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 75%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPdf = async () => {
    await downloadResumePdf();
    setPdfDone(true);
    setTimeout(() => setPdfDone(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      data-scroll-theme="theme-1"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] pb-24 pt-16 sm:pt-24 lg:px-10 lg:pb-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-0">
        {/* Top Row: Reference A "Let's work together" + Résumé & Contact Controls */}
        <div className="grid gap-10 pb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              ( CONTACT &amp; RÉSUMÉ )
            </p>
            <h2 className="font-serif text-5xl leading-[0.95] text-[var(--ink-primary)] sm:text-7xl">
              Let&apos;s work <span className="italic">together</span>
            </h2>
          </div>

          <div id="resume" className="space-y-4 md:col-span-6">
            <p className="max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {PROFILE.contact.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openCard('lets-connect', null, 'expand')}
              className="group inline-flex items-center gap-2 rounded-[4px] bg-[var(--ink-primary)] px-5 py-2.5 font-serif text-lg italic text-[var(--bg-page)] transition hover:opacity-85"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span>Contact me</span>
            </button>

            <button
              type="button"
              onClick={() => openCard('the-credentials', null, 'expand')}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View Résumé</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C99A00] bg-[#FFFDF5] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7A5C00] transition hover:bg-[#F5C400] hover:text-[#030303]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{pdfDone ? 'PDF Downloaded!' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-hairline)] px-3 py-2.5 font-mono text-xs text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#C99A00]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Email Copied!' : PROFILE.contact.email}</span>
            </button>
            </div>
          </div>
        </div>

        {/* Middle: Reference A Monumental 8x3 Grid behind Outline-to-Solid Wordmark */}
        <div className="swiss-grid-container relative overflow-hidden">
          <div aria-hidden="true" className="grid grid-cols-4 sm:grid-cols-8">
            {Array.from({ length: 24 }).map((_, idx) => (
              <div key={idx} className="swiss-cell aspect-square" />
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center">
            <div className="relative select-none font-serif text-[clamp(2.2rem,8.5vw,7.4rem)] leading-none tracking-tight">
              {/* Hollow outline base */}
              <span
                aria-hidden="true"
                className="block"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(3, 3, 3, 0.25)',
                }}
              >
                J<span className="italic">o</span>sh<span className="italic">ua</span> K
                <span className="italic">yl</span>e D<span className="italic">ima</span>y
                <span className="italic">ug</span>a
              </span>

              {/* Scroll-filled solid ink overlay */}
              <span
                ref={fillWordmarkRef}
                className="absolute inset-0 block text-[var(--ink-primary)]"
              >
                J<span className="italic">o</span>sh<span className="italic">ua</span> K
                <span className="italic">yl</span>e D<span className="italic">ima</span>y
                <span className="italic">ug</span>a
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Reference A Mono Utility Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <span>{PROFILE.copyright}</span>

          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${PROFILE.contact.email}`} className="hover:text-[var(--ink-primary)]">
              EMAIL
            </a>
            <a href={PROFILE.contact.phoneHref} className="hover:text-[var(--ink-primary)]">
              {PROFILE.contact.phoneDisplay}
            </a>
            {PROFILE.contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink-primary)]"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[var(--ink-primary)] hover:underline"
            >
              TO TOP ↑
            </button>
            <span>PHT - {phtTime}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
