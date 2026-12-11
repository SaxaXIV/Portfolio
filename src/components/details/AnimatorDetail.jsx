import { Briefcase, Clapperboard, Film, Tv } from 'lucide-react';

export default function AnimatorDetail({ card }) {
  const {
    role,
    years,
    description,
    attributionNote,
    tvShows,
    commercials,
    techTranslations = [],
  } = card.detail;

  return (
    <div className="space-y-8">
      <div className="border border-black/15 bg-[#141310] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#F5C400]/60 bg-white/5 text-[#F5C400]">
              <Film className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFE082]">
                Production Role
              </p>
              <h3 className="font-serif text-2xl text-white">{role}</h3>
            </div>
          </div>
          <span className="border border-white/20 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5C400]">
            {years ? `${years} · ` : ''}International Studio Pipeline
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">{description}</p>
        <p className="mt-3 border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white/70">
          {attributionNote}
        </p>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#030303]">
          <Tv className="h-4 w-4 text-[#C99A00]" />
          <span>TV Shows</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {tvShows.map((show, idx) => (
            <div key={show.title} className="border border-black/10 bg-[#F7F6F2] p-4">
              <div className="mb-3 flex justify-between border-b border-black/10 pb-2 font-mono text-[10px] text-[#8A6800]">
                <span>FRAME 0{idx + 1}</span>
                <span>{show.medium}</span>
              </div>
              <h4 className="font-serif text-xl text-[#030303]">{show.title}</h4>
              <p className="mt-1 text-xs text-[#4A4A4A]">{show.format}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#030303]">
          <Clapperboard className="h-4 w-4 text-[#2B5164]" />
          <span>TV Commercials</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {commercials.map((spot, idx) => (
            <div key={spot.title} className="border border-black/10 bg-[#F7F6F2] p-4">
              <div className="mb-3 flex justify-between border-b border-black/10 pb-2 font-mono text-[10px] text-[#717171]">
                <span>SPOT 0{idx + 1}</span>
                <span>{spot.medium}</span>
              </div>
              <h4 className="font-serif text-xl text-[#030303]">{spot.title}</h4>
              <p className="mt-1 text-xs text-[#4A4A4A]">{spot.format}</p>
            </div>
          ))}
        </div>
      </div>

      {techTranslations.length > 0 && (
        <div className="border-t border-black/10 pt-6">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
            <Briefcase className="h-4 w-4" />
            <span>How Production Craft Elevates Software &amp; UI/UX Work</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {techTranslations.map((item) => (
              <div key={item.skill} className="border border-black/10 bg-[#F7F6F2] p-4">
                <h5 className="font-serif text-lg text-[#030303]">{item.skill}</h5>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4A4A]">{item.application}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
