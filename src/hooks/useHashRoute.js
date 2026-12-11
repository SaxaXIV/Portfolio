import { useCallback, useEffect, useState } from 'react';
import { EXPERIENCE_CARDS } from '../data/cards';

function parseHash() {
  if (typeof window === 'undefined') return { type: 'home', slug: null };
  const hash = window.location.hash || '';
  if (hash.startsWith('#/experience/')) {
    const slug = hash.replace('#/experience/', '').trim();
    const exists = EXPERIENCE_CARDS.some((c) => c.slug === slug);
    if (exists) return { type: 'card', slug };
  }
  if (hash === '#/golden-xiv') {
    return { type: 'golden', slug: null };
  }
  return { type: 'home', slug: null };
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const sync = () => setRoute(parseHash());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigateToCard = useCallback((slug) => {
    const targetHash = `#/experience/${slug}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setRoute({ type: 'card', slug });
  }, []);

  const navigateToGolden = useCallback(() => {
    const targetHash = '#/golden-xiv';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setRoute({ type: 'golden', slug: null });
  }, []);

  const navigateHome = useCallback(() => {
    if (
      window.location.hash.startsWith('#/experience/') ||
      window.location.hash === '#/golden-xiv'
    ) {
      window.history.pushState(null, '', '#/');
    }
    setRoute({ type: 'home', slug: null });
  }, []);

  return {
    route,
    navigateToCard,
    navigateToGolden,
    navigateHome,
  };
}
