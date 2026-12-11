import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, Layers, Maximize2, X } from 'lucide-react';
import { getMediaAsset } from '../../data/assets';

export default function BiteBalanceDetail({ card }) {
  const { project, type, liveUrl, summary, stack, screenshots = [], sections, noteOnLinks } =
    card.detail;
  const [zoomedShot, setZoomedShot] = useState(null);

  useEffect(() => {
    if (!zoomedShot) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setZoomedShot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedShot]);

  return (
    <div className="space-y-8 text-[#030303]">
      <div className="border border-black/15 bg-[#F7F6F2] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
            {type} // EPIC CASE STUDY
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-black/15 bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#4A4A4A]">
              {stack.join(' · ')}
            </span>
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#030303] bg-[#030303] px-3 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] transition hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#030303]"
              >
                <span>Visit Live Demo</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
        <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#030303] sm:text-4xl">
          {project}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">{summary}</p>
      </div>

      {/* Technology Stack */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
          <Layers className="h-4 w-4" />
          Technology Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="border border-[#B89A55]/45 bg-[#FFFDF5] px-3.5 py-1.5 font-mono text-xs text-[#6B4E00]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Verified Application Screenshots */}
      {screenshots.length > 0 && (
        <div>
          <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
            Application Screenshots
          </h4>
          <div className="grid gap-4 md:grid-cols-2">
            {screenshots.map((shot) => {
              const asset = getMediaAsset(shot.file);
              if (!asset.isReal || !asset.src) return null;
              return (
                <figure
                  key={shot.file}
                  className="overflow-hidden border border-black/15 bg-[#FFFFFF]"
                >
                  <button
                    type="button"
                    onClick={() => setZoomedShot({ ...shot, src: asset.src })}
                    aria-label={`Enlarge ${shot.title}`}
                    className="group relative block w-full overflow-hidden border-b border-black/10 bg-[#EFEEEB]"
                  >
                    <img
                      src={asset.src}
                      alt={shot.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 border border-black/15 bg-[#FFFFFF]/95 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#030303]">
                      <Maximize2 className="h-3 w-3" />
                      Enlarge
                    </span>
                  </button>
                  <figcaption className="p-4">
                    <p className="font-sans text-sm font-semibold text-[#030303]">{shot.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">{shot.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}

      {/* Case Study Sections */}
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <div
            key={section.heading}
            className="border border-black/15 bg-[#FFFFFF] p-5"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <h5 className="font-sans text-base font-semibold text-[#030303]">
                {section.heading}
              </h5>
              <CheckCircle2 className="h-4 w-4 text-[#8A6800]" />
            </div>
            <p className="text-sm leading-relaxed text-[#4A4A4A]">{section.body}</p>
          </div>
        ))}
      </div>

      <p className="border border-black/10 bg-[#F7F6F2] px-4 py-3 font-mono text-xs text-[#4A4A4A]">
        {noteOnLinks}
      </p>

      {/* Enlarged Screenshot Lightbox */}
      {zoomedShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedShot.title}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setZoomedShot(null);
          }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#030303]/95 p-4 backdrop-blur-md"
        >
          <div className="mb-3 flex w-full max-w-5xl items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[#F5C400]">
              {zoomedShot.title}
            </span>
            <button
              type="button"
              onClick={() => setZoomedShot(null)}
              aria-label="Close screenshot preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#111111] text-[#F5F5F5] hover:border-[#F5C400] hover:text-[#F5C400]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <img
            src={zoomedShot.src}
            alt={zoomedShot.title}
            className="max-h-[80vh] w-auto border border-white/15 object-contain"
          />
        </div>
      )}
    </div>
  );
}
