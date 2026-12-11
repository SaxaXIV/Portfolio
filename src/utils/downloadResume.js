import { RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../data/assets';

/**
 * Fetches /resume.pdf as a Blob and triggers a clean browser file download
 * so PDF downloads work reliably across desktop and mobile without relying solely
 * on passive <a download> behavior.
 */
export async function downloadResumePdf() {
  try {
    const response = await fetch(RESUME_PDF_PATH, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    const pdfBlob =
      blob.type === 'application/pdf'
        ? blob
        : new Blob([blob], { type: 'application/pdf' });
    const objectUrl = URL.createObjectURL(pdfBlob);

    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = RESUME_DOWNLOAD_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    return { ok: true };
  } catch {
    window.open(RESUME_PDF_PATH, '_blank', 'noopener,noreferrer');
    return { ok: false, fallback: true };
  }
}
