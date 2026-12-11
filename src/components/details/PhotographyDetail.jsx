import { useCallback, useEffect, useMemo, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { getAdditionalMediaAssets, getMediaAsset } from '../../data/assets';

export default function PhotographyDetail({ card }) {
  const { intro, photos } = card.detail;
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const galleryItems = useMemo(() => {
    const core = photos.map((p) => {
      const asset = getMediaAsset(p.filename);
      return {
        ...p,
        src: asset.src,
        isReal: asset.isReal,
      };
    });

    const extra = getAdditionalMediaAssets([
      'profile1.jpg',
      'starbucks.jpg',
      'architecture1.jpg',
      'guitar.jpg',
      'gaming.jpg',
      'sports.jpg',
      'anime-marvel.jpg',
      'resume-preview.png',
      'bitebalance-desktop.png',
      'bitebalance-register.png',
    ]).map((item, i) => ({
      id: `extra-${i}`,
      filename: item.filename,
      title: item.filename.replace(/\.[^.]+$/, ''),
      caption: 'Personal gallery photograph.',
      aspect: 'aspect-[4/3]',
      src: item.src,
      isReal: true,
    }));

    return [...core, ...extra];
  }, [photos]);

  const activePhoto = lightboxIdx !== null ? galleryItems[lightboxIdx] : null;

  const showPrev = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + galleryItems.length) % galleryItems.length
    );
  }, [galleryItems.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % galleryItems.length));
  }, [galleryItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxIdx(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxIdx, showPrev, showNext]);

  return (
    <div className="space-y-6 text-[#030303]">
      <p className="text-sm text-[#4A4A4A]">{intro}</p>

      {/* Responsive Masonry Layout */}
      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
        {galleryItems.map((item, idx) => (
          <figure
            key={item.id}
            className="break-inside-avoid overflow-hidden border border-black/15 bg-[#FFFFFF]"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open ${item.title} in fullscreen lightbox`}
              className="group relative block w-full text-left"
            >
              {item.isReal && item.src ? (
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div
                  className={`flex w-full flex-col items-center justify-center bg-[#F7F6F2] p-6 text-center ${item.aspect}`}
                >
                  <Camera className="mb-3 h-8 w-8 text-[#8A6800]" />
                  <p className="font-mono text-xs text-[#030303]">{item.filename}</p>
                  <p className="mt-1 text-[11px] text-[#4A4A4A]">
                    Original personal photo slot (drop into <code>src/assets/media/</code>)
                  </p>
                </div>
              )}

              <span className="absolute right-3 top-3 inline-flex items-center gap-1 border border-black/15 bg-[#FFFFFF]/95 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#030303] transition group-hover:border-[#030303]">
                <Maximize2 className="h-3 w-3" />
                Inspect
              </span>
            </button>

            <figcaption className="border-t border-black/10 p-3.5">
              <p className="font-sans text-sm font-semibold text-[#030303]">{item.title}</p>
              <p className="mt-1 text-xs text-[#4A4A4A]">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox: ${activePhoto.title}`}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#030303]/95 p-4 backdrop-blur-md sm:p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFE082]">
              {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
              {String(galleryItems.length).padStart(2, '0')} · {activePhoto.title}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#111111] text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photograph"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111111]/90 text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex max-h-[74vh] max-w-4xl items-center justify-center overflow-hidden border border-white/15 bg-[#111111]">
              {activePhoto.isReal && activePhoto.src ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="max-h-[72vh] w-auto object-contain"
                />
              ) : (
                <div className="flex h-80 w-80 flex-col items-center justify-center p-8 text-center sm:h-96 sm:w-[28rem]">
                  <Camera className="mb-4 h-12 w-12 text-[#F5C400]" />
                  <p className="font-serif text-xl text-[#F5F5F5]">{activePhoto.title}</p>
                  <p className="mt-2 font-mono text-xs text-[#FFE082]">{activePhoto.filename}</p>
                  <p className="mt-2 text-xs text-[#A0A0A0]">
                    Add your original <code>{activePhoto.filename}</code> inside{' '}
                    <code>src/assets/media/</code> to display the full-resolution photograph here.
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photograph"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111111]/90 text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-[#F5F5F5]">{activePhoto.caption}</p>
            <p className="mt-1 font-mono text-[11px] text-[#A0A0A0]">
              Use Left / Right arrow keys to navigate · Press Escape to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
