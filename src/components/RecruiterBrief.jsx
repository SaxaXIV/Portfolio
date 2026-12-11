import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';
import { downloadResumePdf } from '../utils/downloadResume';

export default function RecruiterBrief() {
  const { openCard } = useCollection();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDownloadPdf = async () => {
    setDownloading(true);
    await downloadResumePdf();
    setDownloading(false);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const openDirect = (slug) => {
    openCard(slug, null, 'expand', { bypassPack: true });
  };

  return (
    <section
      aria-labelledby="recruiter-brief-heading"
      className="border-b border-[#303030] bg-[#0B0B0B] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 border-b border-[#242424] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5C400]">
              30-Second Recruiter Brief // Direct Access
            </p>
            <h2
              id="recruiter-brief-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl"
            >
              Qualifications at a Glance
            </h2>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-[#A0A0A0] sm:text-sm">
            Targeting <strong className="text-[#F5F5F5]">Junior Web Developer</strong>,{' '}
            <strong className="text-[#F5F5F5]">UI/UX Designer</strong>, and{' '}
            <strong className="text-[#F5F5F5]">QA Tester</strong> roles. Every essential dossier
            opens immediately below — no pack-ripping required.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {/* 1. Technical & QA Stack */}
          <div className="flex flex-col justify-between rounded-xl border border-[#303030] bg-[#111111] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5C400]">
                  <Code2 className="h-4 w-4" />
                  Core Stack
                </span>
                <span className="font-mono text-[10px] text-[#A0A0A0]">BSIT · 3× Dean&apos;s List</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#F5F5F5]">
                Full-Stack &amp; Design Toolkit
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                React.js, JavaScript ES6+, Tailwind CSS, Node.js, Express.js, Django, Supabase,
                Firebase, SQL, REST APIs, C#, Netlify, Vercel, UI/UX Research.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#242424] pt-3">
              <button
                type="button"
                onClick={() => openDirect('the-tech-arsenal')}
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F5C400] hover:underline"
              >
                <span>Tech Arsenal</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <span className="text-[#404040]">·</span>
              <button
                type="button"
                onClick={() => openDirect('the-scholar')}
                className="font-mono text-[11px] uppercase tracking-wider text-[#B89A55] hover:text-[#FFE082]"
              >
                GPA 3.416–3.700
              </button>
            </div>
          </div>

          {/* 2. BiteBalance Capstone */}
          <div className="flex flex-col justify-between rounded-xl border border-[#303030] bg-[#111111] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5C400]">
                  <Layers className="h-4 w-4" />
                  Capstone Project
                </span>
                <span className="font-mono text-[10px] text-[#FFE082]">LIVE ON NETLIFY</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#F5F5F5]">
                BiteBalance — Nutrition Tracker
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                Culturally-aware Filipino nutrition web app calibrated to FNRI standards with
                Gemini insights, 3-step onboarding, React frontend, Node.js, and Supabase.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-3">
              <button
                type="button"
                onClick={() => openDirect('bitebalance')}
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F5C400] hover:underline"
              >
                <span>Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="https://bitebalancever17.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B89A55] hover:text-[#FFE082]"
              >
                <span>Live App</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* 3. Techedify QA Internship + Transferable Craft */}
          <div className="flex flex-col justify-between rounded-xl border border-[#303030] bg-[#111111] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5C400]">
                  <ShieldCheck className="h-4 w-4" />
                  QA Internship
                </span>
                <span className="font-mono text-[10px] text-[#A0A0A0]">AUT: SPARKED</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#F5F5F5]">
                Techedify — Quality Assurance
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                Executed Manual, Regression, Smoke, Sanity, &amp; Exploratory testing across Admin
                and Student flows; documented in TestRail, tracked bugs in Jira, inspected JSON
                APIs in Chrome DevTools.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#242424] pt-3">
              <button
                type="button"
                onClick={() => openDirect('the-qa-tester')}
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F5C400] hover:underline"
              >
                <span>QA Experience</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <span className="text-[#404040]">·</span>
              <button
                type="button"
                onClick={() => openDirect('the-testing-arsenal')}
                className="font-mono text-[11px] uppercase tracking-wider text-[#B89A55] hover:text-[#FFE082]"
              >
                QA Tools
              </button>
            </div>
          </div>

          {/* 4. Résumé & Instant Contact */}
          <div className="flex flex-col justify-between rounded-xl border border-[#F5C400]/50 bg-[#14120B] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5C400]">
                  <FileText className="h-4 w-4" />
                  Résumé &amp; Contact
                </span>
                <span className="font-mono text-[10px] text-[#FFE082]">MANILA, PH</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#F5F5F5]">
                Ready to Interview
              </h3>
              <p className="mt-1.5 font-mono text-[11px] text-[#D4D4D4]">
                {PROFILE.contact.email}
              </p>
              <p className="font-mono text-[11px] text-[#A0A0A0]">
                {PROFILE.contact.phoneDisplay}
              </p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[#A0A0A0]">
                Backed by 6 yrs Starbucks Coffee Master leadership &amp; international studio
                animation deadlines.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#2E2714] pt-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 rounded bg-[#F5C400] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#080808] transition hover:bg-[#FFE082]"
              >
                <Download className="h-3 w-3" />
                <span>{downloaded ? 'PDF Downloaded!' : downloading ? 'Saving...' : 'Download PDF'}</span>
              </button>

              <button
                type="button"
                onClick={() => openDirect('the-credentials')}
                className="rounded border border-[#303030] bg-[#191919] px-2.5 py-1.5 font-mono text-[11px] text-[#F5F5F5] hover:border-[#F5C400]"
              >
                Résumé
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded border border-[#303030] bg-[#191919] px-2.5 py-1.5 font-mono text-[11px] text-[#FFE082] hover:border-[#F5C400]"
              >
                {copiedEmail ? <Check className="h-3 w-3 text-[#F5C400]" /> : <Copy className="h-3 w-3" />}
                <span>{copiedEmail ? 'Copied' : 'Email'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
