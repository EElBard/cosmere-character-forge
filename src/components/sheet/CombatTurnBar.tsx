'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Zap } from 'lucide-react';
import type { Character } from '@/rules/core/types';
import { CORE_COMBAT_ACTIONS } from '@/rules/core/conditions';

export function CombatTurnBar({
  character,
  readOnly,
  onUpdate,
}: {
  character: Character;
  readOnly?: boolean;
  onUpdate: (next: Character) => void;
}) {
  const [showRef, setShowRef] = useState(false);

  const setTurn = (turnType: 'fast' | 'slow') => {
    if (readOnly) return;
    onUpdate({
      ...character,
      live: {
        ...character.live,
        turnType,
        actionsRemaining: turnType === 'fast' ? 2 : 3,
        reactionAvailable: true,
      },
    });
  };

  const spendAction = () => {
    if (readOnly || character.live.actionsRemaining <= 0) return;
    onUpdate({
      ...character,
      live: {
        ...character.live,
        actionsRemaining: Math.max(0, character.live.actionsRemaining - 1),
      },
    });
  };

  const toggleReaction = () => {
    if (readOnly) return;
    onUpdate({
      ...character,
      live: {
        ...character.live,
        reactionAvailable: !character.live.reactionAvailable,
      },
    });
  };

  const resetRound = () => {
    if (readOnly) return;
    onUpdate({
      ...character,
      live: {
        ...character.live,
        turnType: 'none',
        actionsRemaining: 0,
        reactionAvailable: true,
      },
    });
  };

  const maxActions = character.live.turnType === 'fast' ? 2 : character.live.turnType === 'slow' ? 3 : 0;

  return (
    <section className="panel panel-compact stack-sm">
      <div className="flex-between">
        <div className="flex-row" style={{ gap: '0.45rem' }}>
          <strong className="text-xs text-brass" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Combat Turn
          </strong>
          <button
            type="button"
            className={`btn btn-sm ${character.live.turnType === 'fast' ? 'btn-primary' : ''}`}
            disabled={readOnly}
            onClick={() => setTurn('fast')}
            title="Act BEFORE Fast NPCs with 2 Actions"
          >
            Fast Turn (2▶)
          </button>
          <button
            type="button"
            className={`btn btn-sm ${character.live.turnType === 'slow' ? 'btn-primary' : ''}`}
            disabled={readOnly}
            onClick={() => setTurn('slow')}
            title="Act AFTER Fast NPCs with 3 Actions"
          >
            Slow Turn (3▶)
          </button>
        </div>

        <div className="flex-row" style={{ gap: '0.5rem' }}>
          {maxActions > 0 && (
            <button
              type="button"
              className="btn btn-sm"
              disabled={readOnly || character.live.actionsRemaining === 0}
              onClick={spendAction}
              title="Click to spend 1 Action"
            >
              Actions:{' '}
              <span className="font-mono text-brass">
                {'▶'.repeat(character.live.actionsRemaining)}
                {'▷'.repeat(Math.max(0, maxActions - character.live.actionsRemaining))}
              </span>
            </button>
          )}

          <button
            type="button"
            className={`btn btn-sm ${character.live.reactionAvailable ? 'btn-active' : 'btn-ghost'}`}
            disabled={readOnly}
            onClick={toggleReaction}
          >
            <Zap size={13} />
            {character.live.reactionAvailable ? 'Reaction Ready' : 'Reaction Used'}
          </button>

          {!readOnly && (
            <button
              type="button"
              className="btn btn-ghost btn-icon btn-sm"
              onClick={resetRound}
              title="Start New Round"
              aria-label="Reset Combat Round"
            >
              <RotateCcw size={14} />
            </button>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShowRef((v) => !v)}
          >
            Actions Guide {showRef ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {showRef && (
        <div className="grid-2" style={{ paddingTop: '0.35rem', borderTop: '1px solid var(--border-subtle)' }}>
          {CORE_COMBAT_ACTIONS.map((act) => (
            <div key={act.id} className="panel-recessed stack-xs" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="flex-between">
                <strong className="text-xs">{act.name}</strong>
                <span className="tag tag-brass">
                  {act.cost === 'reaction'
                    ? '⚡ Reaction'
                    : `${'▶'.repeat(Number(act.cost) || 1)}`}
                  {act.focusCost ? ` • ${act.focusCost} Focus` : ''}
                </span>
              </div>
              <p className="text-xs text-secondary">{act.detail}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
