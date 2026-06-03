'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_MODULE_DATE_RANGE,
  normalizeModuleDateRange,
  type ModuleDateRange,
} from '@/lib/module-date-range';

type ModuleDateRangeContextValue = {
  range: ModuleDateRange;
  setRange: (next: ModuleDateRange) => void;
  setFrom: (from: string) => void;
  setTo: (to: string) => void;
};

const ModuleDateRangeContext = createContext<ModuleDateRangeContextValue | null>(null);

export function ModuleDateRangeProvider({ children }: { children: ReactNode }) {
  const [range, setRangeState] = useState<ModuleDateRange>(DEFAULT_MODULE_DATE_RANGE);

  const value = useMemo<ModuleDateRangeContextValue>(
    () => ({
      range,
      setRange: (next) => setRangeState(normalizeModuleDateRange(next)),
      setFrom: (from) =>
        setRangeState((current) => normalizeModuleDateRange({ ...current, from })),
      setTo: (to) =>
        setRangeState((current) => normalizeModuleDateRange({ ...current, to })),
    }),
    [range],
  );

  return <ModuleDateRangeContext.Provider value={value}>{children}</ModuleDateRangeContext.Provider>;
}

export function useModuleDateRange() {
  const context = useContext(ModuleDateRangeContext);

  if (!context) {
    throw new Error('useModuleDateRange must be used within a ModuleDateRangeProvider');
  }

  return context;
}
