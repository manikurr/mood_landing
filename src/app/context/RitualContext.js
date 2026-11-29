import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SERVICE_MENU_ITEMS } from '../data/studioCatalog';

export const RITUAL_SUITES = [
  {
    id: 'hair-styling',
    label: 'Hair Styling',
    category: 'Hair Styling',
    defaultServiceId: 'signature-silk-press',
    rate: 3000,
  },
  {
    id: 'nails',
    label: 'Nails',
    category: 'Nails',
    defaultServiceId: 'gel-builder-manicure',
    rate: 2500,
  },
  {
    id: 'facials',
    label: 'Eyelashes/Eyebrows',
    category: 'Facials',
    defaultServiceId: 'radiance-glow-facial',
    rate: 4500,
  },
  {
    id: 'barbershop',
    label: 'Barbershop',
    category: 'Barbershop',
    defaultServiceId: 'executive-skin-fade',
    rate: 1800,
  },
];

const RitualContext = createContext(null);

export const RitualProvider = ({ children }) => {
  // Specific treatment IDs from SERVICE_MENU_ITEMS (e.g. 'signature-silk-press', 'gel-builder-manicure')
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [preferredSpecialistId, setPreferredSpecialistId] = useState('any-specialist');
  const [eclipseRatio, setEclipseRatio] = useState(0);

  const toggleServiceId = useCallback((serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  }, []);

  const setServiceIds = useCallback((ids) => {
    setSelectedServiceIds(Array.from(new Set(ids)));
  }, []);

  // Maps Home suite rail toggles ('hair-styling', 'nails', etc.) cleanly onto concrete treatments
  const toggleSuite = useCallback((suiteId) => {
    const suite = RITUAL_SUITES.find((s) => s.id === suiteId);
    if (!suite) return;
    setSelectedServiceIds((prev) => {
      const hasCategoryItem = prev.some((id) => {
        const item = SERVICE_MENU_ITEMS.find((m) => m.id === id);
        return item && item.category === suite.category;
      });
      if (hasCategoryItem) {
        return prev.filter((id) => {
          const item = SERVICE_MENU_ITEMS.find((m) => m.id === id);
          return !item || item.category !== suite.category;
        });
      }
      return [...prev, suite.defaultServiceId];
    });
  }, []);

  const selectedSuites = useMemo(
    () =>
      RITUAL_SUITES.filter((suite) =>
        selectedServiceIds.some((id) => {
          const item = SERVICE_MENU_ITEMS.find((m) => m.id === id);
          return item && item.category === suite.category;
        })
      ).map((s) => s.id),
    [selectedServiceIds]
  );

  const selectedServices = useMemo(
    () => SERVICE_MENU_ITEMS.filter((item) => selectedServiceIds.includes(item.id)),
    [selectedServiceIds]
  );

  const clearSuites = useCallback(() => {
    setSelectedServiceIds([]);
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setEclipseRatio(1);
      return undefined;
    }

    let rafId = 0;
    const updateEclipse = () => {
      rafId = 0;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const raw = Math.min(Math.max(window.scrollY / docHeight, 0), 1);
      const locked = Math.min(raw / 0.68, 1);
      setEclipseRatio(locked);
      document.documentElement.style.setProperty('--mood-eclipse', locked.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateEclipse);
      }
    };

    updateEclipse();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const value = useMemo(
    () => ({
      selectedSuites,
      selectedServiceIds,
      selectedServices,
      toggleSuite,
      toggleServiceId,
      setServiceIds,
      clearSuites,
      preferredSpecialistId,
      setPreferredSpecialistId,
      eclipseRatio,
    }),
    [
      selectedSuites,
      selectedServiceIds,
      selectedServices,
      toggleSuite,
      toggleServiceId,
      setServiceIds,
      clearSuites,
      preferredSpecialistId,
      eclipseRatio,
    ]
  );

  return <RitualContext.Provider value={value}>{children}</RitualContext.Provider>;
};

export const useRitual = () => {
  const ctx = useContext(RitualContext);
  if (!ctx) {
    throw new Error('useRitual must be used inside a RitualProvider');
  }
  return ctx;
};
