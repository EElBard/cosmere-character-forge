'use client';

import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { useAppUi } from '@/components/providers/ThemeContext';
import { COSMERE_GLOSSARY } from '@/rules/core/glossary';
import { DIFFICULTY_LADDER } from '@/rules/core/skills';
import { PLOT_DIE_GUIDE } from '@/rules/core/conditions';

export function GlossaryModal() {
  const { glossaryOpen, setGlossaryOpen, glossaryInitialQuery } = useAppUi();
  if (!glossaryOpen) return null;
  return (
    <GlossaryModalInner
      key={glossaryInitialQuery}
      initialQuery={glossaryInitialQuery}
      onClose={() => setGlossaryOpen(false)}
    />
  );
}

function GlossaryModalInner({
  initialQuery,
  onClose,
}: {
  initialQuery: string;
  onClose: () => void;
}) {
  const setGlossaryOpen = (open: boolean) => {
    if (!open) onClose();
  };
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState<'all' | 'core' | 'combat' | 'mistborn' | 'stormlight' | 'character'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COSMERE_GLOSSARY.filter((entry) => {
      if (cat !== 'all' && entry.category !== cat) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.short.toLowerCase().includes(q) ||
        entry.detail.toLowerCase().includes(q)
      );
    });
  }, [query, cat]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setGlossaryOpen(false);
      }}
    >
      <div className="modal-dialog stack-md">
        <div className="flex-between">
          <div className="flex-row">
            <BookOpen size={20} className="text-brass" />
            <h2 id="glossary-title" style={{ fontSize: '1.25rem' }}>
              Cosmere RPG Rules &amp; World Guide
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            onClick={() => setGlossaryOpen(false)}
            aria-label="Close rules guide"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-sm text-secondary">
          New to tabletop RPGs, Mistborn, or The Stormlight Archive? Every core mechanic is translated here into plain English.
        </p>

        <div className="flex-row" style={{ gap: '0.5rem' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: '2.1rem' }}
              placeholder="Search Plot Die, Surges, Radiant, Allomancy, Singer, Focus..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex-row">
            {(['all', 'core', 'combat', 'mistborn', 'stormlight', 'character'] as const).map((c) => (
              <button
                key={c}
                type="button"
                className={`btn btn-sm ${cat === c ? 'btn-active' : 'btn-ghost'}`}
                onClick={() => setCat(c)}
              >
                {c === 'all'
                  ? 'All'
                  : c === 'core'
                  ? 'Core Rules'
                  : c === 'combat'
                  ? 'Combat'
                  : c === 'mistborn'
                  ? 'Metallic Arts'
                  : c === 'stormlight'
                  ? 'Stormlight'
                  : 'Character'}
              </button>
            ))}
          </div>
        </div>

        <div className="stack-sm">
          {filtered.map((item) => (
            <div key={item.term} className="panel-recessed stack-xs">
              <div className="flex-between">
                <strong style={{ fontSize: '0.96rem' }}>{item.term}</strong>
                <span className="tag">{item.category}</span>
              </div>
              <p className="text-sm text-brass" style={{ fontWeight: 600 }}>
                {item.short}
              </p>
              <p className="text-sm text-secondary">{item.detail}</p>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-muted">No matching entries found.</p>
          )}
        </div>

        <hr className="divider" />

        <div className="grid-2">
          <div className="panel-recessed stack-xs">
            <h3 style={{ fontSize: '0.95rem' }}>Plot Die Faces (1d6)</h3>
            {PLOT_DIE_GUIDE.faces.map((f) => (
              <div key={f.face} className="text-xs">
                <strong className="font-mono text-brass">Roll {f.face}:</strong>{' '}
                <strong>{f.symbol}</strong> — <span className="text-secondary">{f.effect}</span>
              </div>
            ))}
          </div>
          <div className="panel-recessed stack-xs">
            <h3 style={{ fontSize: '0.95rem' }}>Difficulty Class (DC) Ladder</h3>
            {DIFFICULTY_LADDER.map((d) => (
              <div key={d.dc} className="text-xs flex-between">
                <span>
                  <strong className="font-mono text-brass">DC {d.dc}</strong> — {d.label}
                </span>
                <span className="text-muted">{d.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
