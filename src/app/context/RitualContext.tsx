import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SERVICE_MENU_ITEMS, ServiceMenuItem } from '../data/studioCatalog';

export interface RitualSuite {
  id: string;
  label: string;
  category: string;
  defaultServiceId: string;
  rate: number;
}

export const RITUAL_SUITES: RitualSuite[] = [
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

interface RitualContextValue {
  selectedSuites: string[];
  selectedServiceIds: string[];
  selectedServices: ServiceMenuItem[];
  toggleSuite: (suiteId: string) => void;
  toggleServiceId: (serviceId: string) => void;
  setServiceIds: (ids: string[]) => void;
  clearSuites: () => void;
  preferredSpecialistId: string;
  setPreferredSpecialistId: React.Dispatch<React.SetStateAction<string>>;
  eclipseRatio: number;
}

const STORAGE_KEY = 'mood_ritual_state_v1';

const RitualContext = createContext<RitualContextValue | null>(null);

function readPersistedState(): { serviceIds: string[]; specialistId: string } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { serviceIds: [], specialistId: 'any-specialist' };
    const parsed = JSON.parse(raw) as { serviceIds?: string[]; specialistId?: string };
    return {
      serviceIds: Array.isArray(parsed.serviceIds) ? parsed.serviceIds : [],
      specialistId: typeof parsed.specialistId === 'string' ? parsed.specialistId : 'any-specialist',
    };
  } catch {
    return { serviceIds: [], specialistId: 'any-specialist' };
  }
}

export const RitualProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const persisted = useMemo(() => readPersistedState(), []);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(persisted.serviceIds);
  const [preferredSpecialistId, setPreferredSpecialistId] = useState<string>(persisted.specialistId);
  const [eclipseRatio, setEclipseRatio] = useState<number>(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          serviceIds: selectedServiceIds,
          specialistId: preferredSpecialistId,
        })
      );
    } catch {
      // Ignore storage failures in restricted modes
    }
  }, [selectedServiceIds, preferredSpecialistId]);

  const toggleServiceId = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  }, []);

  const setServiceIds = useCallback((ids: string[]) => {
    setSelectedServiceIds(Array.from(new Set(ids)));
  }, []);

  const toggleSuite = useCallback((suiteId: string) => {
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

  const value = useMemo<RitualContextValue>(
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

export const useRitual = (): RitualContextValue => {
  const ctx = useContext(RitualContext);
  if (!ctx) {
    throw new Error('useRitual must be used inside a RitualProvider');
  }
  return ctx;
};
