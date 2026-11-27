'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import { nanoid } from 'nanoid';
import type { Character } from '@/rules/core/types';
import { decodeCharacterFromShareHash } from '@/lib/share';
import { saveCharacterHybrid } from '@/lib/storage';
import { LiveCharacterSheet } from '@/components/sheet/LiveCharacterSheet';

export default function InstantSharePage() {
  const router = useRouter();
  const [character, setCharacter] = useState<Character | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash || '';
      const match = hash.match(/c=([^&]+)/);
      if (match?.[1]) {
        const decoded = decodeCharacterFromShareHash(match[1]);
        setCharacter(decoded);
      } else {
        setCharacter(null);
      }
      setChecked(true);
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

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

  if (!checked) {
    return (
      <div className="container" style={{ paddingBlock: '2.5rem' }}>
        <div className="panel text-sm text-secondary">Decoding shared character sheet…</div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="container-narrow" style={{ paddingBlock: '3rem' }}>
        <div className="panel stack-md" style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
          <h1 style={{ fontSize: '1.5rem' }}>Invalid or Incomplete Share Link</h1>
          <p className="text-sm text-secondary">
            Make sure the entire share URL (including everything after <code>#c=</code>) was copied.
          </p>
          <div className="flex-row" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn">
              <ArrowLeft size={15} /> Go to Roster
            </Link>
            <Link href="/builder" className="btn btn-primary">
              <Plus size={15} /> Create Your Own Character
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
