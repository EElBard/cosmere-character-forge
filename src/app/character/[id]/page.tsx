'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import type { Character } from '@/rules/core/types';
import {
  getLocalCharacter,
  saveCharacterHybrid,
  saveLocalCharacter,
} from '@/lib/storage';
import { LiveCharacterSheet } from '@/components/sheet/LiveCharacterSheet';

export default function CharacterSheetPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: '2.5rem' }}>
          <div className="panel text-sm text-secondary">Opening character sheet…</div>
        </div>
      }
    >
      <CharacterSheetPageInner />
    </Suspense>
  );
}

function CharacterSheetPageInner() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const syncTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!id) {
        if (active) setLoading(false);
        return;
      }
      const local = getLocalCharacter(id);
      if (local) {
        if (active) {
          setCharacter(local);
          setLoading(false);
        }
        return;
      }
      try {
        const res = await fetch(`/api/characters/${encodeURIComponent(id)}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const data = (await res.json()) as { character?: Character };
          if (data?.character && active) {
            saveLocalCharacter(data.character);
            setCharacter(data.character);
          }
        }
      } catch {
        // Ignore network errors in offline guest mode
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [id]);

  const handleUpdate = (next: Character) => {
    setCharacter(next);
    saveLocalCharacter(next);
    if (syncTimer.current) clearTimeout(syncTimer.current);
    syncTimer.current = setTimeout(() => {
      void saveCharacterHybrid(next, true);
    }, 900);
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '2.5rem' }}>
        <div className="panel text-sm text-secondary">Opening character sheet…</div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="container-narrow" style={{ paddingBlock: '3rem' }}>
        <div className="panel stack-md" style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
          <h1 style={{ fontSize: '1.5rem' }}>Character Not Found</h1>
          <p className="text-sm text-secondary">
            This character isn&apos;t saved in this browser&apos;s roster yet. If a friend sent you
            their sheet, ask them to use the <strong>Share</strong> button to generate a shareable
            link!
          </p>
          <div className="flex-row" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn">
              <ArrowLeft size={15} /> Back to Roster
            </Link>
            <Link href="/builder" className="btn btn-primary">
              <Plus size={15} /> Forge New Character
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <LiveCharacterSheet character={character} onUpdate={handleUpdate} />;
}
