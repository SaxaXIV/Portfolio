import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Download, Eye, Loader2, Maximize2, X } from 'lucide-react';
import { getMediaAsset, RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../../data/assets';
import { downloadResumePdf } from '../../utils/downloadResume';

export default function ResumeDetail({ card }) {
  const { name, professionalTitle, highlights } = card.detail;
  const previewAsset = getMediaAsset('resume-preview.png');
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [downloadState, setDownloadState] = useState('idle'); // idle | downloading | done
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

  const handleDownloadPdf = async () => {
    setDownloadState('downloading');
    await downloadResumePdf();
    setDownloadState('done');
    setTimeout(() => setDownloadState('idle'), 2600);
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

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloadState === 'downloading'}
            className="inline-flex items-center gap-2 rounded border border-[#F5C400] bg-[#F5C400] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#080808] transition hover:bg-[#FFE082] disabled:opacity-70"
          >
            {downloadState === 'downloading' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : downloadState === 'done' ? (
              <Check className="h-4 w-4" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span>
              {downloadState === 'downloading'
                ? 'Downloading...'
                : downloadState === 'done'
                ? 'PDF Downloaded!'
                : 'Download PDF'}
            </span>
          </button>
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
            {previewAsset.isReal ? 'Résumé Page Preview' : 'Résumé Document Preview'}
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
          <div className="bg-[#0B0B0B] p-4 sm:p-6">
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              aria-label="Open fullscreen résumé PDF preview"
              className="group relative mx-auto block max-w-2xl overflow-hidden rounded-lg border border-[#303030] shadow-2xl"
            >
              <img
                src={previewAsset.src}
                alt="Résumé preview of Joshua Kyle C. Dimayuga"
                className="h-auto w-full object-contain transition duration-300 group-hover:scale-[1.01]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#080808]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F5C400]">
                <Maximize2 className="h-3.5 w-3.5" />
                Click for PDF Viewer
              </span>
            </button>
          </div>
        ) : (
          <div className="p-5 sm:p-6">
            <div className="rounded-lg border border-[#303030] bg-[#0B0B0B] p-6">
              <h4 className="font-display text-xl font-bold text-[#F5F5F5]">{name}</h4>
              <p className="text-sm text-[#F5C400]">{professionalTitle}</p>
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
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 rounded border border-[#F5C400] bg-[#F5C400] px-3 py-1.5 font-mono text-xs font-semibold text-[#080808]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{downloadState === 'done' ? 'PDF Downloaded!' : 'Download PDF'}</span>
              </button>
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
