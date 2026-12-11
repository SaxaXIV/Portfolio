import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Download, Eye, Maximize2, X } from 'lucide-react';
import { getMediaAsset, RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../../data/assets';

export default function ResumeDetail({ card }) {
  const { name, professionalTitle, highlights } = card.detail;
  const previewAsset = getMediaAsset('resume-preview.png');
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const sheetRef = useRef(null);

  useEffect(() => {
    if (!fullscreenOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setFullscreenOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [fullscreenOpen]);

  const scrollToSheet = () => {
    sheetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-8">
      {/* Header & Direct Actions */}
      <div className="flex flex-col gap-5 rounded-xl border border-[#F5C400]/60 bg-[#111111] p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
            Verified Credentials // PDF &amp; Interactive View
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">{name}</h3>
          <p className="mt-1 font-serif text-lg italic text-[#FFE082]">{professionalTitle}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={scrollToSheet}
            className="inline-flex items-center gap-2 rounded border border-[#303030] bg-[#191919] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
          >
            <Eye className="h-4 w-4 text-[#F5C400]" />
            View Résumé
          </button>

          <button
            type="button"
            onClick={() => setFullscreenOpen(true)}
            className="inline-flex items-center gap-2 rounded border border-[#303030] bg-[#191919] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
          >
            <Maximize2 className="h-4 w-4 text-[#F5C400]" />
            Fullscreen Preview
          </button>

          <a
            href={RESUME_PDF_PATH}
            download={RESUME_DOWNLOAD_FILENAME}
            className="inline-flex items-center gap-2 rounded border border-[#F5C400] bg-[#F5C400] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#080808] transition hover:bg-[#FFE082]"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Highlights */}
      <div className="grid gap-3 sm:grid-cols-2">
        {highlights.map((item) => (
          <div
            key={item}
            className="flex items-start gap-2.5 rounded-lg border border-[#303030] bg-[#111111] p-4 text-sm text-[#E5E5E5]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C400]" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      {/* Preview Sheet */}
      <div ref={sheetRef} className="overflow-hidden rounded-xl border border-[#303030] bg-[#111111]">
        <div className="flex items-center justify-between border-b border-[#303030] bg-[#161616] px-5 py-3 font-mono text-xs">
          <span className="uppercase tracking-[0.16em] text-[#B89A55]">
            {previewAsset.isReal ? 'resume-preview.png' : 'Résumé Document Preview'}
          </span>
          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5C400] underline-offset-4 hover:underline"
          >
            Open PDF in New Tab
          </a>
        </div>

        {previewAsset.isReal && previewAsset.src ? (
          <div className="p-4">
            <img
              src={previewAsset.src}
              alt="Résumé preview of Joshua Kyle C. Dimayuga"
              className="mx-auto h-auto max-w-full rounded border border-[#303030]"
            />
          </div>
        ) : (
          <div className="p-5 sm:p-6">
            <div className="rounded-lg border border-[#303030] bg-[#0B0B0B] p-6">
              <div className="border-b border-[#303030] pb-4">
                <h4 className="font-display text-xl font-bold text-[#F5F5F5]">{name}</h4>
                <p className="text-sm text-[#F5C400]">{professionalTitle}</p>
                <p className="mt-1 font-mono text-xs text-[#A0A0A0]">
                  Mandaluyong City, Philippines · kyle.dimayuga18@gmail.com · +63 977 019 1183
                </p>
              </div>
              <div className="mt-4 grid gap-4 text-xs text-[#D4D4D4] sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 font-mono uppercase tracking-wider text-[#B89A55]">
                    Education
                  </p>
                  <p className="font-semibold text-[#F5F5F5]">
                    De La Salle-College of Saint Benilde
                  </p>
                  <p>BS Information Technology (2018–2026)</p>
                  <p>Dean&apos;s Lister × 3 Consecutive Semesters (GPA 3.416–3.700)</p>
                </div>
                <div>
                  <p className="mb-1.5 font-mono uppercase tracking-wider text-[#B89A55]">
                    Recent Experience
                  </p>
                  <p className="font-semibold text-[#F5F5F5]">
                    Techedify — Quality Assurance Intern (SparkEd)
                  </p>
                  <p>Starbucks Coffee Company — Coffee Master (2020–2026)</p>
                  <p>Animation Credits — TV Series &amp; Commercials</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Résumé Preview Modal */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen résumé preview"
          className="fixed inset-0 z-[80] flex flex-col bg-[#080808]/95 p-4 backdrop-blur-md sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5C400]">
              Fullscreen Résumé Preview · {RESUME_DOWNLOAD_FILENAME}
            </span>
            <div className="flex items-center gap-2">
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#F5C400] px-3 py-1.5 font-mono text-xs font-semibold text-[#080808]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label="Close fullscreen résumé preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#303030] bg-[#111111] text-[#F5F5F5] hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden rounded-lg border border-[#303030] bg-[#111111]">
            <iframe
              title="Joshua Kyle C. Dimayuga Résumé PDF"
              src={RESUME_PDF_PATH}
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
