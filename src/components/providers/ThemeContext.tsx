'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { RollResult } from '@/lib/dice';

export type ThemeMode = 'dark' | 'light';

interface AppUiContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  splitViewport: boolean;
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
  const [splitViewport, setSplitViewport] = useState<boolean>(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryInitialQuery, setGlossaryInitialQuery] = useState('');
  const [diceOpen, setDiceOpen] = useState(false);
  const [rollHistory, setRollHistory] = useState<RollResult[]>([]);

  useEffect(() => {
    let active = true;
    const savedTheme = window.localStorage.getItem('cosmere_forge_theme') as ThemeMode | null;
    const resolvedTheme: ThemeMode = savedTheme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolvedTheme);

    const segMedia =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(horizontal-viewport-segments: 2)')
        : null;

    const applySplit = (matches: boolean) => {
      document.documentElement.setAttribute('data-split-viewport', matches ? 'true' : 'false');
      if (active) setSplitViewport(matches);
    };

    Promise.resolve().then(() => {
      if (!active) return;
      if (resolvedTheme !== 'dark') setTheme(resolvedTheme);
      if (segMedia?.matches) applySplit(true);
    });

    const handleSegChange = (e: MediaQueryListEvent) => applySplit(e.matches);
    segMedia?.addEventListener?.('change', handleSegChange);

    return () => {
      active = false;
      segMedia?.removeEventListener?.('change', handleSegChange);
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
        splitViewport,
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
