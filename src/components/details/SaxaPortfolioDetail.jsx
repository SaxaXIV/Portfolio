import { DESIGN_TOKENS } from '../../data/profile';

export default function SaxaPortfolioDetail({ card }) {
  const { project, summary, technologies, caseStudySections } = card.detail;

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#F5C400]/60 bg-[#111111] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          Live Case Study // Self-Referential Build
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
          {project}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">{summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#303030] bg-[#191919] px-3 py-1 font-mono text-xs text-[#FFE082]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Live Color System Swatches */}
      <div>
        <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          Color Palette Tokens
        </h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {DESIGN_TOKENS.map((token) => (
            <div
              key={token.hex + token.name}
              className="flex items-center gap-3 rounded-lg border border-[#303030] bg-[#111111] p-3"
            >
              <span
                className="h-9 w-9 shrink-0 rounded border border-[#444444]"
                style={{ backgroundColor: token.hex }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-semibold text-[#F5F5F5]">
                  {token.name}
                </p>
                <p className="font-mono text-[11px] text-[#B89A55]">{token.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Typography Specimen */}
      <div className="rounded-lg border border-[#303030] bg-[#111111] p-5">
        <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          Typography Hierarchy
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border-b border-[#262626] pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
              Headings · Space Grotesk
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
              Building Experiences.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
              Editorial Accents · Instrument Serif
            </p>
            <p className="mt-1 font-serif text-2xl italic text-[#F5C400]">
              A collection of experiences.
            </p>
          </div>
          <div className="border-t border-[#262626] pt-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
              Body · Inter
            </p>
            <p className="mt-1 text-sm text-[#D4D4D4]">
              Clean code, structured legibility, and intentional negative space.
            </p>
          </div>
          <div className="border-t border-[#262626] pt-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
              Technical Labels · IBM Plex Mono
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
              09 / 14 · COLLECTOR ARCHIVE
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Architecture Sections */}
      <div className="grid gap-4 sm:grid-cols-2">
        {caseStudySections.map((item) => (
          <div key={item.title} className="rounded-lg border border-[#303030] bg-[#111111] p-5">
            <h5 className="font-display text-base font-bold text-[#FFE082]">{item.title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
