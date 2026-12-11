import { AlertCircle, CheckCircle2, ExternalLink, Layers } from 'lucide-react';

export default function BiteBalanceDetail({ card }) {
  const { project, type, liveUrl, summary, stack, sections, noteOnLinks } = card.detail;

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#F5C400]/60 bg-gradient-to-br from-[#19160A] to-[#111111] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
            {type} // EPIC CASE STUDY
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-[#303030] bg-[#191919] px-2.5 py-1 font-mono text-[11px] text-[#FFE082]">
              {stack.join(' · ')}
            </span>
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#F5C400] px-3 py-1 font-mono text-[11px] font-semibold text-[#080808] transition hover:bg-[#FFE082]"
              >
                <span>Visit Live Demo</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
          {project}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#E5E5E5] sm:text-base">{summary}</p>
      </div>

      {/* Technology Stack */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          <Layers className="h-4 w-4" />
          Technology Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#B89A55]/60 bg-[#111111] px-3.5 py-1.5 font-mono text-xs text-[#FFE082]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Case Study Sections */}
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <div
            key={section.heading}
            className={`rounded-lg border p-5 ${
              section.isPlaceholder
                ? 'border-dashed border-[#B89A55]/50 bg-[#12100B]'
                : 'border-[#303030] bg-[#111111]'
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <h5 className="font-display text-base font-bold text-[#F5F5F5]">
                {section.heading}
              </h5>
              {section.isPlaceholder ? (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#B89A55]">
                  <AlertCircle className="h-3 w-3" />
                  Placeholder
                </span>
              ) : (
                <CheckCircle2 className="h-4 w-4 text-[#F5C400]" />
              )}
            </div>
            <p className="text-sm leading-relaxed text-[#A0A0A0]">{section.body}</p>
          </div>
        ))}
      </div>

      <p className="rounded border border-[#303030] bg-[#111111] px-4 py-3 font-mono text-xs text-[#A0A0A0]">
        {noteOnLinks}
      </p>
    </div>
  );
}
