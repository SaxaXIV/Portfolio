import { Briefcase, Clapperboard, Film, Tv } from 'lucide-react';

export default function AnimatorDetail({ card }) {
  const {
    role,
    description,
    attributionNote,
    tvShows,
    commercials,
    techTranslations = [],
  } = card.detail;

  return (
    <div className="space-y-8">
      {/* Studio Reel Header */}
      <div className="rounded-xl border border-[#303030] bg-[#111111] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#303030] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded border border-[#F5C400]/60 bg-[#191919] text-[#F5C400]">
              <Film className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B89A55]">
                Production Role
              </p>
              <h3 className="font-display text-xl font-bold text-[#F5F5F5]">{role}</h3>
            </div>
          </div>
          <span className="rounded border border-[#303030] bg-[#191919] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFE082]">
            International Studio Pipeline
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#E5E5E5] sm:text-base">{description}</p>
        <p className="mt-3 rounded border border-[#303030] bg-[#161616] px-3.5 py-2.5 text-xs text-[#A0A0A0]">
          {attributionNote}
        </p>
      </div>

      {/* Filmstrip Frame Treatment: TV Shows */}
      <div>
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          <Tv className="h-4 w-4" />
          <span>TV Shows</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {tvShows.map((show, idx) => (
            <div
              key={show.title}
              className="relative overflow-hidden rounded-lg border border-[#303030] bg-[#111111] p-4"
            >
              <div className="mb-3 flex justify-between border-b border-[#303030] pb-2 font-mono text-[10px] text-[#B89A55]">
                <span>FRAME 0{idx + 1}</span>
                <span>{show.medium}</span>
              </div>
              <h4 className="font-display text-base font-bold text-[#F5F5F5]">{show.title}</h4>
              <p className="mt-1 text-xs text-[#A0A0A0]">{show.format}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TV Commercials */}
      <div>
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
          <Clapperboard className="h-4 w-4" />
          <span>TV Commercials</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {commercials.map((spot, idx) => (
            <div
              key={spot.title}
              className="rounded-lg border border-[#303030] bg-[#111111] p-4"
            >
              <div className="mb-3 flex justify-between border-b border-[#303030] pb-2 font-mono text-[10px] text-[#A0A0A0]">
                <span>SPOT 0{idx + 1}</span>
                <span>{spot.medium}</span>
              </div>
              <h4 className="font-display text-base font-bold text-[#F5F5F5]">{spot.title}</h4>
              <p className="mt-1 text-xs text-[#A0A0A0]">{spot.format}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Value for IT / UI/UX / QA */}
      {techTranslations.length > 0 && (
        <div className="border-t border-[#303030] pt-6">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
            <Briefcase className="h-4 w-4" />
            <span>How Production Craft Elevates Software &amp; UI/UX Work</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {techTranslations.map((item) => (
              <div
                key={item.skill}
                className="rounded-lg border border-[#303030] bg-[#111111] p-4"
              >
                <h5 className="font-display text-sm font-bold text-[#FFE082]">{item.skill}</h5>
                <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">{item.application}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
