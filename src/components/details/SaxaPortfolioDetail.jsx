import { ExternalLink } from 'lucide-react';
import { DESIGN_TOKENS } from '../../data/profile';

export default function SaxaPortfolioDetail({ card }) {
  const { project, liveUrl, ojtUrl, summary, technologies, caseStudySections } = card.detail;

  return (
    <div className="space-y-8 text-[#030303]">
      <div className="border border-black/15 bg-[#F7F6F2] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
            Live Case Study // Self-Referential Build
          </p>
          <div className="flex flex-wrap gap-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#030303] bg-[#030303] px-3 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] transition hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#030303]"
              >
                <span>Live V2 Portfolio</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {ojtUrl && (
              <a
                href={ojtUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-black/20 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] text-[#030303] transition hover:border-[#030303]"
              >
                <span>OJT Web Design Project</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
        <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#030303] sm:text-4xl">
          {project}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">{summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="border border-black/15 bg-[#FFFFFF] px-3 py-1 font-mono text-xs text-[#030303]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Live Color System Swatches */}
      <div>
        <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
          Color Palette Tokens
        </h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {DESIGN_TOKENS.map((token) => (
            <div
              key={token.hex + token.name}
              className="flex items-center gap-3 border border-black/15 bg-[#FFFFFF] p-3"
            >
              <span
                className="h-9 w-9 shrink-0 border border-black/20"
                style={{ backgroundColor: token.hex }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate font-sans text-xs font-semibold text-[#030303]">
                  {token.name}
                </p>
                <p className="font-mono text-[11px] text-[#6B4E00]">{token.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Typography Specimen */}
      <div className="border border-black/15 bg-[#F7F6F2] p-5">
        <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
          Typography Hierarchy
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border-b border-black/10 pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
              Editorial Display · Instrument Serif
            </p>
            <p className="mt-1 font-serif text-3xl tracking-tight text-[#030303]">
              Building <span className="italic">Experiences.</span>
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
              Body &amp; UI · DM Sans
            </p>
            <p className="mt-1 font-sans text-sm text-[#333333]">
              Clean code, structured legibility, and intentional negative space across light editorial surfaces.
            </p>
          </div>
          <div className="border-t border-black/10 pt-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
              Collector Accent · Foil Gold
            </p>
            <p className="mt-1 font-serif text-2xl italic text-[#8A6800]">
              A collection of experiences.
            </p>
          </div>
          <div className="border-t border-black/10 pt-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
              Technical Labels · IBM Plex Mono
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-[#6B4E00]">
              09 / 14 · COLLECTOR ARCHIVE
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Architecture Sections */}
      <div className="grid gap-4 sm:grid-cols-2">
        {caseStudySections.map((item) => (
          <div key={item.title} className="border border-black/15 bg-[#FFFFFF] p-5">
            <h5 className="font-sans text-base font-semibold text-[#030303]">{item.title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
