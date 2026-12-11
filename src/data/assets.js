/**
 * Auto-discovers real personal assets dropped into `src/assets/media/`
 * (such as profile1.jpg, starbucks.jpg, architecture1.jpg, resume-preview.png).
 *
 * When a file has not been added yet, `getMediaAsset(filename)` safely returns
 * `{ src: null, isReal: false, expectedFilename }` so the UI renders tailored
 * black-and-gold architectural artwork without triggering 404 network errors.
 */
const discoveredMedia = import.meta.glob(
  '../assets/media/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
);

const mediaByBasename = Object.entries(discoveredMedia).reduce((acc, [fullPath, url]) => {
  const parts = fullPath.split('/');
  const filename = parts[parts.length - 1];
  acc[filename.toLowerCase()] = {
    filename,
    src: url,
  };
  return acc;
}, {});

export function getMediaAsset(expectedFilename) {
  if (!expectedFilename) {
    return { src: null, isReal: false, expectedFilename: null };
  }
  const match = mediaByBasename[expectedFilename.toLowerCase()];
  if (match) {
    return {
      src: match.src,
      isReal: true,
      expectedFilename: match.filename,
    };
  }
  return {
    src: null,
    isReal: false,
    expectedFilename,
  };
}

export function getAdditionalMediaAssets(excludedFilenames = []) {
  const excludedSet = new Set(excludedFilenames.map((name) => name.toLowerCase()));
  return Object.entries(mediaByBasename)
    .filter(([key]) => !excludedSet.has(key))
    .map(([, item]) => item);
}

export const RESUME_PDF_PATH = '/resume.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Joshua-Kyle-C-Dimayuga-Resume.pdf';
