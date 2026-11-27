'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import { nanoid } from 'nanoid';
import type { Character } from '@/rules/core/types';
import { saveCharacterHybrid } from '@/lib/storage';
import { LiveCharacterSheet } from '@/components/sheet/LiveCharacterSheet';

export default function CloudShareSlugPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: '2.5rem' }}>
          <div className="panel text-sm text-secondary">Loading shared character sheet…</div>
        </div>
      }
    >
      <CloudShareSlugPageInner />
    </Suspense>
  );
}

function CloudShareSlugPageInner() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!slug) {
        if (active) setLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/share/${encodeURIComponent(slug)}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const data = (await res.json()) as { character?: Character };
          if (data?.character && active) {
            setCharacter(data.character);
          }
        }
      } catch {
        // Ignore fetch errors
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [slug]);

  const handleClone = async () => {
    if (!character) return;
    const cloned: Character = {
      ...character,
      id: nanoid(12),
      shareSlug: undefined,
      ownerId: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveCharacterHybrid(cloned, true);
    router.push(`/character/${cloned.id}`);
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '2.5rem' }}>
        <div className="panel text-sm text-secondary">Loading shared character sheet…</div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="container-narrow" style={{ paddingBlock: '3rem' }}>
        <div className="panel stack-md" style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
          <h1 style={{ fontSize: '1.5rem' }}>Shared Character Not Found</h1>
          <p className="text-sm text-secondary">
            This short share link may have expired or Neon Postgres cloud storage is not connected on
            this deployment. Ask the character&apos;s creator to share an instant link!
          </p>
          <div className="flex-row" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn">
              <ArrowLeft size={15} /> Go to Roster
            </Link>
            <Link href="/builder" className="btn btn-primary">
              <Plus size={15} /> Forge Your Own Character
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <LiveCharacterSheet
      character={character}
      readOnly
      onCloneToRoster={() => void handleClone()}
    />
  );
}
