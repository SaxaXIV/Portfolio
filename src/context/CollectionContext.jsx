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
  const [rippingCard, setRippingCard] = useState(null); // { card, originRect }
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

  const openCard = useCallback(
    (cardOrSlug, originRect = null, direction = 'expand', options = {}) => {
      const slug = typeof cardOrSlug === 'string' ? cardOrSlug : cardOrSlug?.slug;
      const cardObj = EXPERIENCE_CARDS.find((c) => c.slug === slug);
      if (!cardObj) return;

      const { bypassPack = false } = options;
      const alreadyCollected = collectedIds.includes(cardObj.id);

      setIsDrawerOpen(false);

      const safeOrigin = originRect
        ? {
            left: originRect.left,
            top: originRect.top,
            width: originRect.width,
            height: originRect.height,
          }
        : null;

      // Recruiter quick-access shortcuts or already-collected cards open directly without forcing a pack rip.
      // Cards are NEVER marked collected unless intentionally ripped/clicked via the collectible pack flow.
      if (bypassPack || alreadyCollected) {
        playCardOpen(soundEnabled);
        setTransitionMeta({ originRect: safeOrigin, direction });
        navigateToCard(cardObj.slug);
        return;
      }

      // Uncollected card clicked in the gallery / Hero fan -> launch Pokémon-style Slide-to-Rip booster pack!
      playCardOpen(soundEnabled);
      setRippingCard({ card: cardObj, originRect: safeOrigin });
    },
    [collectedIds, navigateToCard, soundEnabled]
  );

  const completePackRip = useCallback(
    (revealedRect = null) => {
      if (!rippingCard?.card) return;
      const targetCard = rippingCard.card;
      const origin = revealedRect
        ? {
            left: revealedRect.left,
            top: revealedRect.top,
            width: revealedRect.width,
            height: revealedRect.height,
          }
        : rippingCard.originRect;

      setRippingCard(null);
      collectCard(targetCard.id);
      setTransitionMeta({ originRect: origin, direction: 'expand' });
      navigateToCard(targetCard.slug);
    },
    [collectCard, navigateToCard, rippingCard]
  );

  const cancelPackRip = useCallback(() => {
    playUiTick(soundEnabled);
    setRippingCard(null);
  }, [soundEnabled]);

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
    setRippingCard(null);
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
    rippingCard,
    completePackRip,
    cancelPackRip,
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
