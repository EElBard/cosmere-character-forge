'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { Character } from '@/rules/core/types';
import { getLocalCharacter } from '@/lib/storage';
import { PrintableSheet } from '@/components/sheet/PrintableSheet';

export default function CharacterPrintPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: '2rem' }}>
          <div className="panel text-sm text-secondary">Preparing printable tabletop sheet…</div>
        </div>
      }
    >
      <CharacterPrintPageInner />
    </Suspense>
  );
}

function CharacterPrintPageInner() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);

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
            setCharacter(data.character);
          }
        }
      } catch {
        // Offline guest mode fallback
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '2rem' }}>
        <div className="panel text-sm text-secondary">Preparing printable tabletop sheet…</div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="container-narrow" style={{ paddingBlock: '3rem' }}>
        <div className="panel stack-md" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.35rem' }}>Character Not Found</h1>
          <div className="flex-row" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn">
              <ArrowLeft size={15} /> Return to Roster
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <PrintableSheet character={character} />;
}
