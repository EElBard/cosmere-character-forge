'use client';

import React, { Suspense } from 'react';
import { ClerkProvider } from '@clerk/nextjs';
import { AppUiProvider } from './ThemeContext';
import { Header } from '@/components/layout/Header';
import { GlossaryModal } from '@/components/layout/GlossaryModal';
import { DiceTray } from '@/components/dice/DiceTray';

export function AppProviders({
  children,
  clerkEnabled,
}: {
  children: React.ReactNode;
  clerkEnabled: boolean;
}) {
  const inner = (
    <AppUiProvider clerkAvailable={clerkEnabled}>
      <div className="app-shell">
        <Suspense
          fallback={
            <header className="site-header no-print" style={{ minHeight: 61 }} />
          }
        >
          <Header />
        </Suspense>
        <main style={{ flex: 1 }}>{children}</main>
        <GlossaryModal />
        <DiceTray />
      </div>
    </AppUiProvider>
  );

  if (clerkEnabled) {
    return <ClerkProvider>{inner}</ClerkProvider>;
  }

  return inner;
}
