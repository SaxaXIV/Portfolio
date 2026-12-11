import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';
import { downloadResumePdf } from '../utils/downloadResume';

export default function QuickSections() {
  const { openCard } = useCollection();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const openDirect = (slug) => openCard(slug, null, 'expand', { bypassPack: true });

  const handleDownloadPdf = async () => {
    await downloadResumePdf();
    setPdfDownloaded(true);
    setTimeout(() => setPdfDownloaded(false), 2600);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="bg-[#0B0B0B]">
      {/* Direct Recruiter Path: Projects */}
      <section id="projects" className="border-b border-[#303030] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B89A55]">
                Direct Recruiter View // Featured Work
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                Selected Projects
              </h2>
            </div>
            <span className="font-mono text-xs text-[#A0A0A0]">
              Open any dossier directly — no collection required
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                slug: 'bitebalance',
                tag: 'CAPSTONE · EPIC',
                title: 'BiteBalance',
                desc: 'Culturally-aware nutrition tracking application with responsive React UI and real-time Supabase synchronization.',
                stack: 'React · Node.js · Supabase · Netlify',
              },
              {
                slug: 'saxa-xiv-portfolio',
                tag: 'WEB DESIGN · EPIC',
                title: 'SAXA XIV Portfolio',
                desc: 'Black-and-gold collectible-card portfolio engineered with React, Vite, Tailwind CSS, GSAP, and accessible UX.',
                stack: 'React · Vite · Tailwind · GSAP',
              },
              {
                slug: 'beyond-the-frames',
                tag: 'ANIMATION · RARE',
                title: 'Beyond the Frames',
                desc: 'Production credits across Star vs. the Forces of Evil, Tom and Jerry, Kronk, and national TV commercials.',
                stack: 'Traditional & Digital Animation',
              },
            ].map((proj) => (
              <div
                key={proj.slug}
                className="flex flex-col justify-between rounded-xl border border-[#303030] bg-[#111111] p-6 transition hover:border-[#F5C400]/70"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5C400]">
                    {proj.tag}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F5F5F5]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{proj.desc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#262626] pt-4">
                  <span className="font-mono text-[11px] text-[#B89A55]">{proj.stack}</span>
                  <button
                    type="button"
                    onClick={() => openDirect(proj.slug)}
                    className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#F5C400] hover:underline"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & About */}
      <section id="experience" className="border-b border-[#303030] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* About Summary */}
            <div id="about" className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B89A55]">
                About // {PROFILE.owner.fullName}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                Craft, Precision &amp; Adaptability
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                Adaptable and detail-oriented IT professional bridging web engineering, UI/UX
                design, software quality assurance, animation discipline, and certified customer
                leadership.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openDirect('the-developer')}
                  className="rounded border border-[#303030] bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
                >
                  Open Profile (01)
                </button>
                <button
                  type="button"
                  onClick={() => openDirect('the-scholar')}
                  className="rounded border border-[#303030] bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
                >
                  Education &amp; Honors (02)
                </button>
              </div>
            </div>

            {/* Experience Highlights */}
            <div className="space-y-4 lg:col-span-7">
              {[
                {
                  slug: 'the-qa-tester',
                  period: 'INTERNSHIP',
                  role: 'Quality Assurance Intern — Techedify (SparkEd)',
                  summary:
                    'Executed manual, regression, smoke, sanity, and exploratory testing; documented results in TestRail, tracked defects in Jira, and verified API payloads via Chrome DevTools.',
                },
                {
                  slug: 'coffee-master',
                  period: '2020–2026 · TRANSFERABLE LEADERSHIP',
                  role: 'Coffee Master / Barista — Starbucks Coffee Company',
                  summary:
                    '6 years of high-volume operations, quality consistency, and conflict resolution—translating directly into calm incident triage, stakeholder communication, and spec-driven QA discipline.',
                },
                {
                  slug: 'the-animator',
                  period: 'PRODUCTION · VISUAL PRECISION',
                  role: 'Animator / Technical Artist — International Studio & Commercials',
                  summary:
                    'Contributed frame-accurate detail under tight deadlines for Star vs. the Forces of Evil, Tom and Jerry, Kronk, and national commercials—sharpening UI motion timing and visual defect detection.',
                },
              ].map((exp) => (
                <div
                  key={exp.slug}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-[#303030] bg-[#111111] p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C400]">
                      {exp.period}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#F5F5F5]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A0A0A0]">{exp.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDirect(exp.slug)}
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded border border-[#303030] bg-[#191919] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#FFE082] transition hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#080808] sm:self-center"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Résumé & Contact Band */}
      <section id="resume" className="border-b border-[#303030] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Direct Résumé Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#F5C400]/50 bg-[#111111] p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
                  Credentials // Card 12
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                  Curriculum Vitae &amp; Résumé
                </h2>
                <p className="mt-2 text-sm text-[#A0A0A0]">
                  BS Information Technology (De La Salle-College of Saint Benilde, 3× consecutive
                  Dean&apos;s List, GPA 3.416–3.700), Techedify QA Internship, Starbucks Coffee
                  Master, and Animation Credits.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openDirect('the-credentials')}
                  className="inline-flex items-center gap-2 rounded border border-[#303030] bg-[#191919] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
                >
                  <FileText className="h-4 w-4 text-[#F5C400]" />
                  <span>View Résumé</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 rounded border border-[#F5C400] bg-[#F5C400] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#080808] transition hover:bg-[#FFE082]"
                >
                  <Download className="h-4 w-4" />
                  <span>{pdfDownloaded ? 'PDF Downloaded!' : 'Download PDF'}</span>
                </button>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div
              id="contact"
              className="flex flex-col justify-between rounded-xl border border-[#303030] bg-[#111111] p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
                  Connect // Card 14
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                  {PROFILE.contact.headline}
                </h2>
                <p className="mt-2 text-sm text-[#A0A0A0]">{PROFILE.contact.description}</p>

                <div className="mt-4 space-y-2 font-mono text-xs text-[#E5E5E5]">
                  <div className="flex flex-wrap items-center gap-2">
                    <Mail className="h-4 w-4 text-[#F5C400]" />
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="hover:text-[#F5C400]"
                    >
                      {PROFILE.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 rounded border border-[#303030] bg-[#191919] px-2 py-0.5 text-[11px] text-[#FFE082] hover:border-[#F5C400]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[#F5C400]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#F5C400]" />
                    <a href={PROFILE.contact.phoneHref} className="hover:text-[#F5C400]">
                      {PROFILE.contact.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#F5C400]" />
                    <span>{PROFILE.contact.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] pt-4">
                <div className="flex flex-wrap gap-3">
                  {PROFILE.contact.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#B89A55] hover:text-[#F5C400]"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openDirect('lets-connect')}
                  className="inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#F5C400]/10 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F5C400] transition hover:bg-[#F5C400] hover:text-[#080808]"
                >
                  <span>Open Contact Form</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080808] pb-24 pt-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center font-mono text-xs text-[#A0A0A0] sm:flex-row sm:px-6 lg:px-8">
          <span>{PROFILE.copyright}</span>
          <span>
            {PROFILE.headlines.tagline} · {PROFILE.portfolioLabel}
          </span>
        </div>
      </footer>
    </div>
  );
}
