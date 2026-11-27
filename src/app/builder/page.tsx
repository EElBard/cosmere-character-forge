import React, { Suspense } from 'react';
import { CharacterBuilder } from '@/components/builder/CharacterBuilder';

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: '2.5rem' }}>
          <div className="panel text-sm text-secondary">Loading Mistborn Character Forge…</div>
        </div>
      }
    >
      <CharacterBuilder />
    </Suspense>
  );
}
