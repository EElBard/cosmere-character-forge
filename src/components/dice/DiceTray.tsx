'use client';

import React, { useState } from 'react';
import { Dices, RefreshCw, Sparkles, Trash2, X, Flame } from 'lucide-react';
import { useAppUi } from '@/components/providers/ThemeContext';
import { rerollPlotDieOnResult, rollCosmereTest } from '@/lib/dice';

export function DiceTray() {
  const { diceOpen, setDiceOpen, rollHistory, pushRoll, updateRoll, clearRolls } = useAppUi();
  const [customMod, setCustomMod] = useState(3);
  const [raiseStakes, setRaiseStakes] = useState(true);
  const [advNet, setAdvNet] = useState(0);

  const handleQuickRoll = () => {
    const res = rollCosmereTest({
      label: `Quick Test (${customMod >= 0 ? `+${customMod}` : customMod})`,
      modifier: customMod,
      raiseStakes,
      advantageNet: advNet,
    });
    pushRoll(res);
  };

  if (!diceOpen) {
    return (
      <button
        type="button"
        id="btn-open-dice-tray"
        className="dice-fab no-print"
        onClick={() => setDiceOpen(true)}
        aria-label="Open Cosmere Dice & Plot Die Roller"
      >
        <Dices size={18} />
        <span>
          Dice{rollHistory.length > 0 ? ` (${rollHistory[0].total})` : ''}
        </span>
      </button>
    );
  }

  return (
    <aside
      className="dice-drawer no-print"
      role="region"
      aria-label="Cosmere Dice and Plot Die Roller"
    >
      <div
        className="flex-between"
        style={{
          padding: '0.75rem 1rem',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--bg-elevated)',
        }}
      >
        <div className="flex-row">
          <Dices size={17} className="text-brass" />
          <strong style={{ fontSize: '0.92rem' }}>Cosmere Dice & Plot Die</strong>
        </div>
        <div className="flex-row" style={{ gap: '0.25rem' }}>
          {rollHistory.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-icon btn-sm"
              onClick={clearRolls}
              title="Clear roll history"
              aria-label="Clear roll history"
            >
              <Trash2 size={14} />
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            onClick={() => setDiceOpen(false)}
            aria-label="Close dice tray"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Quick Roller Bar */}
      <div
        className="stack-xs"
        style={{
          padding: '0.75rem 1rem',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--bg-recessed)',
        }}
      >
        <div className="flex-between">
          <label className="text-xs text-secondary" htmlFor="quick-mod-input">
            Modifier
          </label>
          <div className="stepper-controls">
            <button
              type="button"
              className="stepper-btn"
              onClick={() => setCustomMod((m) => Math.max(-5, m - 1))}
            >
              −
            </button>
            <span
              id="quick-mod-input"
              className="font-mono"
              style={{ minWidth: 36, textAlign: 'center', fontWeight: 700 }}
            >
              {customMod >= 0 ? `+${customMod}` : customMod}
            </span>
            <button
              type="button"
              className="stepper-btn"
              onClick={() => setCustomMod((m) => Math.min(20, m + 1))}
            >
              +
            </button>
          </div>
        </div>

        <div className="flex-between">
          <div className="flex-row" style={{ gap: '0.3rem' }}>
            <button
              type="button"
              className={`btn btn-sm ${advNet < 0 ? 'btn-danger' : 'btn-ghost'}`}
              onClick={() => setAdvNet((a) => Math.max(-2, a - 1))}
            >
              Disadv{advNet < 0 ? ` (${Math.abs(advNet)})` : ''}
            </button>
            {advNet !== 0 && (
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setAdvNet(0)}
              >
                Flat
              </button>
            )}
            <button
              type="button"
              className={`btn btn-sm ${advNet > 0 ? 'btn-active' : 'btn-ghost'}`}
              onClick={() => setAdvNet((a) => Math.min(2, a + 1))}
            >
              Adv{advNet > 0 ? ` (${advNet})` : ''}
            </button>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${raiseStakes ? 'btn-active' : ''}`}
            onClick={() => setRaiseStakes((v) => !v)}
            title="Add the Cosmere Plot Die to raise the stakes!"
          >
            <Sparkles size={13} />
            Plot Die
          </button>
        </div>

        <button
          type="button"
          id="btn-quick-roll"
          className="btn btn-primary btn-sm"
          style={{ width: '100%', marginTop: '0.25rem' }}
          onClick={handleQuickRoll}
        >
          <Dices size={15} />
          Roll d20 {customMod >= 0 ? `+ ${customMod}` : `− ${Math.abs(customMod)}`}
          {raiseStakes ? ' + Plot Die' : ''}
        </button>
      </div>

      {/* Roll History */}
      <div
        className="stack-sm"
        style={{
          padding: '0.75rem 1rem',
          overflowY: 'auto',
          flex: 1,
        }}
      >
        {rollHistory.length === 0 ? (
          <p className="text-xs text-muted" style={{ textAlign: 'center', padding: '1rem 0' }}>
            Click any Skill, Weapon, or Recovery Die on your sheet — or roll above!
          </p>
        ) : (
          rollHistory.map((roll) => (
            <div
              key={roll.id}
              className="panel-recessed stack-xs"
              style={{
                borderColor:
                  roll.opportunities > 0
                    ? 'var(--border-accent)'
                    : roll.complications > 0
                    ? 'hsla(3 56% 54% / 0.35)'
                    : 'var(--border-subtle)',
              }}
            >
              <div className="flex-between">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{roll.label}</div>
                  {roll.subtitle && (
                    <div className="text-xs text-muted">{roll.subtitle}</div>
                  )}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: 'var(--accent-brass-bright)',
                  }}
                >
                  {roll.total}
                </div>
              </div>

              <div className="text-xs text-secondary font-mono">
                {roll.mode === 'recovery' ? (
                  <>
                    Die [{roll.d20Rolls.join(', ')}] + WIL ({roll.modifier})
                  </>
                ) : (
                  <>
                    d20 [{roll.d20Rolls.join(', ')}] → <strong>{roll.chosenD20}</strong>{' '}
                    {roll.modifier >= 0 ? `+ ${roll.modifier}` : `− ${Math.abs(roll.modifier)}`}
                    {roll.plotDie && roll.plotDie.bonus > 0 ? ` + ${roll.plotDie.bonus} (Plot)` : ''}
                  </>
                )}
              </div>

              {/* Plot Die + Nat 20/1 Badges */}
              <div className="flex-row" style={{ gap: '0.35rem' }}>
                {roll.isNat20 && <span className="tag tag-brass">Nat 20 • Opportunity!</span>}
                {roll.isNat1 && <span className="tag tag-danger">Nat 1 • Complication!</span>}
                {roll.plotDie && (
                  <span
                    className={`tag ${
                      roll.plotDie.type === 'opportunity'
                        ? 'tag-brass'
                        : roll.plotDie.type === 'complication'
                        ? 'tag-danger'
                        : ''
                    }`}
                  >
                    <Flame size={11} />
                    Plot: {roll.plotDie.label}
                    {roll.plotDieRerolled ? ' (Rerolled)' : ''}
                  </span>
                )}
                {roll.plotDie && !roll.plotDieRerolled && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ minHeight: 24, padding: '0.15rem 0.45rem', fontSize: '0.72rem' }}
                    onClick={() => updateRoll(rerollPlotDieOnResult(roll))}
                    title="Agent Opportunist: Reroll Plot Die once per round"
                  >
                    <RefreshCw size={11} />
                    Opportunist Reroll
                  </button>
                )}
              </div>

              {/* Damage / Graze / Crit Breakdown */}
              {roll.damage && (
                <div
                  className="text-xs"
                  style={{
                    paddingTop: '0.35rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span>
                    Hit:{' '}
                    <strong className="font-mono text-brass">
                      {roll.damage.hitTotal} {roll.damage.damageType}
                    </strong>{' '}
                    <span className="text-muted">({roll.damage.expression}: {roll.damage.rolls.join('+')})</span>
                  </span>
                  <span>
                    Graze (1 Focus): <strong className="font-mono">{roll.damage.grazeTotal}</strong>
                  </span>
                  <span>
                    Crit (O): <strong className="font-mono text-brass">{roll.damage.critTotal}</strong>
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
