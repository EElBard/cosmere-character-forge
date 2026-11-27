'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Columns2,
  Moon,
  Plus,
  Sun,
  Users,
  Sparkles,
} from 'lucide-react';
import { SignInButton, UserButton, useUser } from '@clerk/nextjs';
import { useAppUi } from '@/components/providers/ThemeContext';

function ClerkHeaderAuth() {
  const { isSignedIn, isLoaded } = useUser();
  if (!isLoaded) return null;
  if (isSignedIn) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', marginLeft: '0.2rem' }}>
        <UserButton />
      </div>
    );
  }
  return (
    <SignInButton mode="modal">
      <button type="button" className="btn btn-sm" id="btn-clerk-signin">
        Sign In (Optional)
      </button>
    </SignInButton>
  );
}

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme, duoMode, toggleDuoMode, openGlossaryAt, clerkAvailable } =
    useAppUi();

  return (
    <header className="site-header no-print">
      <div className="container site-header-inner">
        <Link href="/" className="brand-link" id="nav-brand">
          <img
            src="/images/metallic-seal.jpg"
            alt="Cosmere Character Forge Metallic Seal"
            className="brand-seal"
          />
          <div style={{ minWidth: 0 }}>
            <span className="brand-title">COSMERE FORGE</span>
            <span className="brand-sub">Mistborn • Scadrial</span>
          </div>
        </Link>

        <nav className="header-nav" aria-label="Primary navigation">
          <Link
            href="/"
            id="nav-roster"
            className={`btn btn-ghost btn-sm ${pathname === '/' ? 'btn-active' : ''}`}
          >
            <Users size={15} />
            <span className="hide-on-mobile">Roster</span>
          </Link>

          <Link
            href="/builder"
            id="nav-new-character"
            className={`btn btn-sm ${pathname?.startsWith('/builder') ? 'btn-primary' : ''}`}
          >
            <Plus size={15} />
            <span className="hide-on-mobile">New Character</span>
          </Link>

          <button
            type="button"
            id="btn-open-glossary"
            className="btn btn-ghost btn-sm"
            onClick={() => openGlossaryAt('')}
            title="Beginner Rules & Mistborn Guide"
          >
            <BookOpen size={15} />
            <span className="hide-on-mobile">Rules Guide</span>
          </button>

          <button
            type="button"
            id="btn-toggle-duo"
            className={`btn btn-ghost btn-sm ${duoMode ? 'btn-active' : ''}`}
            onClick={toggleDuoMode}
            title="Toggle Duo Split-Pane Mode (optimized for iPhone Duo & Foldables)"
          >
            <Columns2 size={15} />
            <span className="hide-on-mobile">Duo</span>
          </button>

          <button
            type="button"
            id="btn-toggle-theme"
            className="btn btn-ghost btn-icon btn-sm"
            onClick={toggleTheme}
            title={
              theme === 'dark'
                ? "Switch to Archivist's Copper (Light Mode)"
                : 'Switch to Luthadel Mists (Dark Mode)'
            }
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {clerkAvailable ? (
            <ClerkHeaderAuth />
          ) : (
            <span
              className="tag hide-on-mobile"
              title="No account needed — characters save automatically in your browser and share via instant links."
            >
              <Sparkles size={12} />
              Guest Mode
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
