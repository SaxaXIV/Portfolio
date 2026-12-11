export const COLLECTION_STORAGE_KEY = 'saxa_xiv_collection_v2';
const LEGACY_STORAGE_KEY = 'saxa_xiv_collection_v1';

export function readPersistedCollection(storage, validIds, totalCards) {
  const fallback = { collectedIds: [], completedAt: null, storageHealthy: true };
  if (!storage) return { ...fallback, storageHealthy: false };

  try {
    // Clean up legacy v1 key so fresh collector packs start uncollected unless earned under v2
    if (typeof storage.removeItem === 'function') {
      storage.removeItem(LEGACY_STORAGE_KEY);
    }
    const raw = storage.getItem(COLLECTION_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.collectedIds)) {
      return fallback;
    }
    const cleanIds = Array.from(
      new Set(
        parsed.collectedIds.filter(
          (id) => typeof id === 'number' && Number.isInteger(id) && validIds.has(id)
        )
      )
    );
    const completedAt =
      cleanIds.length === totalCards && typeof parsed.completedAt === 'string'
        ? parsed.completedAt
        : null;
    return { collectedIds: cleanIds, completedAt, storageHealthy: true };
  } catch {
    return { collectedIds: [], completedAt: null, storageHealthy: false };
  }
}

export function writePersistedCollection(storage, collectedIds, completedAt) {
  if (!storage) return false;
  try {
    storage.setItem(
      COLLECTION_STORAGE_KEY,
      JSON.stringify({
        collectedIds,
        completedAt,
      })
    );
    return true;
  } catch {
    return false;
  }
}
