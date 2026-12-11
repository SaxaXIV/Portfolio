import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EXPERIENCE_CARDS } from '../data/cards';
import { useHashRoute } from '../hooks/useHashRoute';
import { playCardCollect, playCardOpen, playGoldenUnlock, playUiTick } from '../utils/sound';

const STORAGE_KEY = 'saxa_xiv_collection_v1';
const VALID_IDS = new Set(EXPERIENCE_CARDS.map((card) => card.id));

function readPersistedState() {
  const fallback = { collectedIds: [], completedAt: null, storageHealthy: true };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.collectedIds)) {
      return fallback;
    }
    const cleanIds = Array.from(
      new Set(
        parsed.collectedIds.filter(
          (id) => typeof id === 'number' && Number.isInteger(id) && VALID_IDS.has(id)
        )
      )
    );
    const completedAt =
      cleanIds.length === EXPERIENCE_CARDS.length && typeof parsed.completedAt === 'string'
        ? parsed.completedAt
        : null;
    return { collectedIds: cleanIds, completedAt, storageHealthy: true };
  } catch {
    return { collectedIds: [], completedAt: null, storageHealthy: false };
  }
}

function writePersistedState(collectedIds, completedAt) {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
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

const CollectionContext = createContext(null);

export function CollectionProvider({ children }) {
  const initial = useMemo(() => readPersistedState(), []);
  const [collectedIds, setCollectedIds] = useState(initial.collectedIds);
  const [completedAt, setCompletedAt] = useState(initial.completedAt);
  const [storageHealthy, setStorageHealthy] = useState(initial.storageHealthy);
  const [justUnlockedGolden, setJustUnlockedGolden] = useState(false);

  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'grid'
  const [activeFilter, setActiveFilter] = useState('All');
  const [onlyUncollected, setOnlyUncollected] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { route, navigateToCard, navigateToGolden, navigateHome } = useHashRoute();

  const activeCard = useMemo(() => {
    if (route.type !== 'card' || !route.slug) return null;
    return EXPERIENCE_CARDS.find((card) => card.slug === route.slug) || null;
  }, [route]);

  const isGoldenOpen = route.type === 'golden';
  const isGoldenUnlocked = collectedIds.length === EXPERIENCE_CARDS.length;

  useEffect(() => {
    const ok = writePersistedState(collectedIds, completedAt);
    setStorageHealthy(ok);
  }, [collectedIds, completedAt]);

  const collectCard = useCallback(
    (cardId) => {
      if (!VALID_IDS.has(cardId)) return;
      setCollectedIds((prev) => {
        if (prev.includes(cardId)) {
          return prev;
        }
        const next = [...prev, cardId];
        if (next.length === EXPERIENCE_CARDS.length) {
          setCompletedAt((prevDate) => prevDate || new Date().toISOString());
          setJustUnlockedGolden(true);
          playGoldenUnlock(soundEnabled);
        } else {
          playCardCollect(soundEnabled);
        }
        return next;
      });
    },
    [soundEnabled]
  );

  // Collect card whenever a detail route is opened (including direct deep-links or browser back/forward)
  useEffect(() => {
    if (activeCard) {
      collectCard(activeCard.id);
    }
  }, [activeCard, collectCard]);

  const openCard = useCallback(
    (cardOrSlug) => {
      const slug = typeof cardOrSlug === 'string' ? cardOrSlug : cardOrSlug?.slug;
      const cardObj = EXPERIENCE_CARDS.find((c) => c.slug === slug);
      if (!cardObj) return;
      playCardOpen(soundEnabled);
      setIsDrawerOpen(false);
      collectCard(cardObj.id);
      navigateToCard(cardObj.slug);
    },
    [collectCard, navigateToCard, soundEnabled]
  );

  const openGoldenCard = useCallback(() => {
    if (!isGoldenUnlocked) return;
    playGoldenUnlock(soundEnabled);
    setIsDrawerOpen(false);
    setJustUnlockedGolden(false);
    navigateToGolden();
  }, [isGoldenUnlocked, navigateToGolden, soundEnabled]);

  const closeDetail = useCallback(() => {
    playUiTick(soundEnabled);
    navigateHome();
  }, [navigateHome, soundEnabled]);

  const resetCollection = useCallback(() => {
    setCollectedIds([]);
    setCompletedAt(null);
    setJustUnlockedGolden(false);
    writePersistedState([], null);
    playUiTick(soundEnabled);
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playUiTick(true);
      }
      return next;
    });
  }, []);

  const value = {
    cards: EXPERIENCE_CARDS,
    collectedIds,
    collectedCount: collectedIds.length,
    totalCount: EXPERIENCE_CARDS.length,
    completedAt,
    storageHealthy,
    isGoldenUnlocked,
    justUnlockedGolden,
    dismissGoldenBanner: () => setJustUnlockedGolden(false),
    viewMode,
    setViewMode,
    activeFilter,
    setActiveFilter,
    onlyUncollected,
    setOnlyUncollected,
    soundEnabled,
    toggleSound,
    isDrawerOpen,
    setIsDrawerOpen,
    activeCard,
    isGoldenOpen,
    openCard,
    openGoldenCard,
    closeDetail,
    resetCollection,
  };

  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>;
}

export function useCollection() {
  const ctx = useContext(CollectionContext);
  if (!ctx) {
    throw new Error('useCollection must be used within CollectionProvider');
  }
  return ctx;
}
