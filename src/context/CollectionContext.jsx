import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EXPERIENCE_CARDS } from '../data/cards';
import { useHashRoute } from '../hooks/useHashRoute';
import { playCardCollect, playCardOpen, playGoldenUnlock, playUiTick } from '../utils/sound';
import { readPersistedCollection, writePersistedCollection } from '../utils/collectionStorage';

const VALID_IDS = new Set(EXPERIENCE_CARDS.map((card) => card.id));

function getSafeStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

const CollectionContext = createContext(null);

export function CollectionProvider({ children }) {
  const initial = useMemo(
    () => readPersistedCollection(getSafeStorage(), VALID_IDS, EXPERIENCE_CARDS.length),
    []
  );
  const [collectedIds, setCollectedIds] = useState(initial.collectedIds);
  const [completedAt, setCompletedAt] = useState(initial.completedAt);
  const [storageHealthy, setStorageHealthy] = useState(initial.storageHealthy);
  const [justUnlockedGolden, setJustUnlockedGolden] = useState(false);

  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'grid'
  const [activeFilter, setActiveFilter] = useState('All');
  const [onlyUncollected, setOnlyUncollected] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [transitionMeta, setTransitionMeta] = useState({
    originRect: null,
    direction: 'expand',
  });

  const { route, navigateToCard, navigateToGolden, navigateHome } = useHashRoute();

  const activeCard = useMemo(() => {
    if (route.type !== 'card' || !route.slug) return null;
    return EXPERIENCE_CARDS.find((card) => card.slug === route.slug) || null;
  }, [route]);

  const isGoldenOpen = route.type === 'golden';
  const isGoldenUnlocked = collectedIds.length === EXPERIENCE_CARDS.length;

  useEffect(() => {
    const ok = writePersistedCollection(getSafeStorage(), collectedIds, completedAt);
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
    (cardOrSlug, originRect = null, direction = 'expand') => {
      const slug = typeof cardOrSlug === 'string' ? cardOrSlug : cardOrSlug?.slug;
      const cardObj = EXPERIENCE_CARDS.find((c) => c.slug === slug);
      if (!cardObj) return;
      playCardOpen(soundEnabled);
      setIsDrawerOpen(false);
      setTransitionMeta({
        originRect: originRect
          ? {
              left: originRect.left,
              top: originRect.top,
              width: originRect.width,
              height: originRect.height,
            }
          : null,
        direction,
      });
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
    setTransitionMeta({ originRect: null, direction: 'expand' });
    navigateHome();
  }, [navigateHome, soundEnabled]);

  const resetCollection = useCallback(() => {
    setCollectedIds([]);
    setCompletedAt(null);
    setJustUnlockedGolden(false);
    writePersistedCollection(getSafeStorage(), [], null);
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
    transitionMeta,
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
