'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { RollResult } from '@/lib/dice';

export type ThemeMode = 'dark' | 'light';

interface AppUiContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  duoMode: boolean;
  toggleDuoMode: () => void;
  glossaryOpen: boolean;
  setGlossaryOpen: (open: boolean) => void;
  glossaryInitialQuery: string;
  openGlossaryAt: (query?: string) => void;
  diceOpen: boolean;
  setDiceOpen: (open: boolean) => void;
  rollHistory: RollResult[];
  pushRoll: (roll: RollResult) => void;
  updateRoll: (roll: RollResult) => void;
  clearRolls: () => void;
  clerkAvailable: boolean;
}

const AppUiContext = createContext<AppUiContextValue | null>(null);

export function AppUiProvider({
  children,
  clerkAvailable,
}: {
  children: React.ReactNode;
  clerkAvailable: boolean;
}) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [duoMode, setDuoMode] = useState<boolean>(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryInitialQuery, setGlossaryInitialQuery] = useState('');
  const [diceOpen, setDiceOpen] = useState(false);
  const [rollHistory, setRollHistory] = useState<RollResult[]>([]);

  useEffect(() => {
    let active = true;
    const savedTheme = window.localStorage.getItem('cosmere_forge_theme') as ThemeMode | null;
    const resolvedTheme: ThemeMode = savedTheme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolvedTheme);

    const savedDuo = window.localStorage.getItem('cosmere_forge_duo');
    const prefersDuo =
      savedDuo === 'true' ||
      (savedDuo === null &&
        typeof window !== 'undefined' &&
        Boolean(window.matchMedia?.('(horizontal-viewport-segments: 2)').matches));

    if (prefersDuo) {
      document.documentElement.setAttribute('data-duo', 'true');
    }

    Promise.resolve().then(() => {
      if (!active) return;
      if (resolvedTheme !== 'dark') setTheme(resolvedTheme);
      if (prefersDuo) setDuoMode(true);
    });

    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      window.localStorage.setItem('cosmere_forge_theme', next);
      return next;
    });
  }, []);

  const toggleDuoMode = useCallback(() => {
    setDuoMode((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-duo', next ? 'true' : 'false');
      window.localStorage.setItem('cosmere_forge_duo', next ? 'true' : 'false');
      return next;
    });
  }, []);

  const openGlossaryAt = useCallback((query = '') => {
    setGlossaryInitialQuery(query);
    setGlossaryOpen(true);
  }, []);

  const pushRoll = useCallback((roll: RollResult) => {
    setRollHistory((prev) => [roll, ...prev].slice(0, 30));
    setDiceOpen(true);
  }, []);

  const updateRoll = useCallback((updated: RollResult) => {
    setRollHistory((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  }, []);

  const clearRolls = useCallback(() => setRollHistory([]), []);

  return (
    <AppUiContext.Provider
      value={{
        theme,
        toggleTheme,
        duoMode,
        toggleDuoMode,
        glossaryOpen,
        setGlossaryOpen,
        glossaryInitialQuery,
        openGlossaryAt,
        diceOpen,
        setDiceOpen,
        rollHistory,
        pushRoll,
        updateRoll,
        clearRolls,
        clerkAvailable,
      }}
    >
      {children}
    </AppUiContext.Provider>
  );
}

export function useAppUi() {
  const ctx = useContext(AppUiContext);
  if (!ctx) throw new Error('useAppUi must be used inside AppUiProvider');
  return ctx;
}
