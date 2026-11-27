'use client';

import React from 'react';
import { Dices, Flame, FlaskConical, RefreshCw, Sparkles, UserCog } from 'lucide-react';
import type { Character, MetalId } from '@/rules/core/types';
import { computeDerivedStats, getSkillModifier, KANDRA_BLESSINGS } from '@/rules/core/rules';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import { useAppUi } from '@/components/providers/ThemeContext';
import { rollCosmereTest } from '@/lib/dice';

export function MetallicArtsConsole({
  character,
  readOnly,
  onUpdate,
}: {
  character: Character;
  readOnly?: boolean;
  onUpdate: (next: Character) => void;
}) {
  const { pushRoll } = useAppUi();
  const stats = computeDerivedStats(character);
  const alloMod = getSkillModifier(character, 'allomancy', stats).total;
  const feruMod = getSkillModifier(character, 'feruchemy', stats).total;

  const toggleBurn = (metal: MetalId, flare = false) => {
    if (readOnly) return;
    const prev = character.live.allomancyState?.[metal] ?? {
      metal,
      unlocked: character.allomanticUnlockedMetals.includes(metal) || metal === 'atium',
      vials: 4,
      burning: false,
      flaring: false,
      roundsRemaining: 0,
    };
    const cost = flare ? 2 : 1;
    const turningOn = !prev.burning || (flare && !prev.flaring);

    if (turningOn && character.live.currentInvestiture < cost) {
      return;
    }

    const nextInv = turningOn
      ? Math.max(0, character.live.currentInvestiture - cost)
      : character.live.currentInvestiture;

    onUpdate({
      ...character,
      live: {
        ...character.live,
        currentInvestiture: nextInv,
        allomancyState: {
          ...character.live.allomancyState,
          [metal]: {
            ...prev,
            burning: turningOn ? true : false,
            flaring: turningOn ? flare : false,
            roundsRemaining: turningOn ? 2 : 0,
          },
        },
      },
    });
  };

  const drinkVial = (metal: MetalId) => {
    if (readOnly) return;
    const prev = character.live.allomancyState?.[metal] ?? {
      metal,
      unlocked: true,
      vials: 4,
      burning: false,
      flaring: false,
      roundsRemaining: 0,
    };
    if (prev.vials <= 0) return;

    onUpdate({
      ...character,
      live: {
        ...character.live,
        currentInvestiture: stats.maxInvestiture,
        allomancyState: {
          ...character.live.allomancyState,
          [metal]: {
            ...prev,
            vials: Math.max(0, prev.vials - 1),
          },
        },
      },
    });
  };

  const adjustVials = (metal: MetalId, delta: number) => {
    if (readOnly) return;
    const prev = character.live.allomancyState?.[metal] ?? {
      metal,
      unlocked: true,
      vials: 4,
      burning: false,
      flaring: false,
      roundsRemaining: 0,
    };
    onUpdate({
      ...character,
      live: {
        ...character.live,
        allomancyState: {
          ...character.live.allomancyState,
          [metal]: {
            ...prev,
            vials: Math.max(0, prev.vials + delta),
          },
        },
      },
    });
  };

  const adjustMetalmind = (
    metal: MetalId,
    action: 'store' | 'tap' | 'idle' | 'compound'
  ) => {
    if (readOnly) return;
    const prev = character.live.feruchemyState?.[metal] ?? {
      metal,
      form: `${METALS_MAP[metal]?.name ?? metal} Bracer`,
      charges: 3,
      maxCharges: 5,
      state: 'idle' as const,
      intensity: 1,
    };

    if (action === 'store') {
      onUpdate({
        ...character,
        live: {
          ...character.live,
          feruchemyState: {
            ...character.live.feruchemyState,
            [metal]: {
              ...prev,
              charges: Math.min(prev.maxCharges, prev.charges + 1),
              state: 'storing',
            },
          },
        },
      });
    } else if (action === 'tap') {
      if (prev.charges <= 0) return;
      onUpdate({
        ...character,
        live: {
          ...character.live,
          feruchemyState: {
            ...character.live.feruchemyState,
            [metal]: {
              ...prev,
              charges: Math.max(0, prev.charges - 1),
              state: 'tapping',
            },
          },
        },
      });
    } else if (action === 'compound') {
      if (character.live.currentInvestiture < 2) return;
      onUpdate({
        ...character,
        live: {
          ...character.live,
          currentInvestiture: Math.max(0, character.live.currentInvestiture - 2),
          feruchemyState: {
            ...character.live.feruchemyState,
            [metal]: {
              ...prev,
              charges: prev.maxCharges,
              state: 'tapping',
            },
          },
        },
      });
    } else {
      onUpdate({
        ...character,
        live: {
          ...character.live,
          feruchemyState: {
            ...character.live.feruchemyState,
            [metal]: { ...prev, state: 'idle' },
          },
        },
      });
    }
  };

  const toggleKandraDisguise = () => {
    if (readOnly || character.ancestryId !== 'kandra') return;
    const curr = character.kandraDisguise ?? {
      active: true,
      bodyName: 'Commoner Disguise',
      bodyStrength: 0,
      bodySpeed: 1,
      bodyAwareness: 1,
    };
    onUpdate({
      ...character,
      kandraDisguise: { ...curr, active: !curr.active },
    });
  };

  return (
    <div className="stack-md">
      {/* KANDRA DISGUISE SWITCHER */}
      {character.ancestryId === 'kandra' && (
        <section className="panel stack-sm" style={{ borderColor: 'var(--border-accent)' }}>
          <div className="flex-between">
            <div className="flex-row">
              <UserCog size={18} className="text-brass" />
              <h3 style={{ fontSize: '1rem' }}>Kandra Form &amp; Blessing</h3>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={readOnly}
              onClick={toggleKandraDisguise}
            >
              <RefreshCw size={13} />
              Switch to {character.kandraDisguise?.active ? 'Natural Mistwraith Form' : 'Human Disguise'}
            </button>
          </div>
          <div className="flex-row" style={{ gap: '0.45rem' }}>
            <span className="tag tag-brass">
              Active:{' '}
              {character.kandraDisguise?.active
                ? `Disguise (${character.kandraDisguise.bodyName})`
                : 'Natural Boneless Form'}
            </span>
            {character.kandraBlessing && (
              <span className="tag">
                {KANDRA_BLESSINGS[character.kandraBlessing].name}:{' '}
                {KANDRA_BLESSINGS[character.kandraBlessing].shortBenefit}
              </span>
            )}
          </div>
          <p className="text-xs text-secondary">
            Toggling between Natural Form and Disguise automatically swaps Strength, Speed, and
            Awareness across your entire sheet and recalculates your Defenses!
          </p>
        </section>
      )}

      {/* ALLOMANCY CONSOLE */}
      {character.allomanticMetals.length > 0 && (
        <section className="panel stack-md">
          <div className="flex-between">
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>
                <Flame size={16} className="text-brass" style={{ display: 'inline', marginRight: 6 }} />
                Allomancy Console (Burn Metals)
              </h3>
              <p className="text-xs text-secondary">
                Skill: <strong className="font-mono text-brass">+{alloMod} (WIL)</strong> • Max
                Spend/Burn: <strong className="font-mono">{stats.metallicArtLimit}</strong> •
                Range: <strong className="font-mono">{stats.metallicArtRange} ft.</strong>
              </p>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() =>
                pushRoll(
                  rollCosmereTest({
                    label: 'Allomancy Test',
                    subtitle: 'Willpower + Allomancy Rank',
                    modifier: alloMod,
                    raiseStakes: true,
                  })
                )
              }
            >
              <Dices size={14} /> Roll Allomancy (+{alloMod})
            </button>
          </div>

          <div className="grid-2">
            {character.allomanticMetals.map((mId) => {
              const m = METALS_MAP[mId];
              const st = character.live.allomancyState?.[mId] ?? {
                metal: mId,
                unlocked: character.allomanticUnlockedMetals.includes(mId) || mId === 'atium',
                vials: 4,
                burning: false,
                flaring: false,
                roundsRemaining: 0,
              };
              const isUnlocked = st.unlocked || character.allomanticUnlockedMetals.includes(mId) || mId === 'atium';

              return (
                <div
                  key={mId}
                  className="panel-recessed stack-xs"
                  style={{
                    borderColor: st.burning ? 'var(--accent-brass)' : 'var(--border-subtle)',
                    boxShadow: st.burning ? 'inset 3px 0 0 var(--accent-brass)' : undefined,
                  }}
                >
                  <div className="flex-between">
                    <div>
                      <strong className="text-sm">
                        {m.name} — {m.mistingName}
                      </strong>{' '}
                      <span className={`tag ${isUnlocked ? 'tag-success' : ''}`}>
                        {isUnlocked ? 'Full' : 'Nascent'}
                      </span>
                    </div>
                    {st.burning && (
                      <span className="tag tag-brass">
                        {st.flaring ? 'FLARING' : 'BURNING'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-secondary">
                    {isUnlocked ? m.allomancyBurn : m.allomancyNascent}
                  </p>

                  <div className="flex-between" style={{ paddingTop: '0.25rem' }}>
                    <div className="flex-row" style={{ gap: '0.3rem' }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${st.burning && !st.flaring ? 'btn-primary' : ''}`}
                        disabled={readOnly || (!st.burning && character.live.currentInvestiture < 1)}
                        onClick={() => toggleBurn(mId, false)}
                      >
                        {st.burning ? 'Extinguish' : 'Burn (1 Inv)'}
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${st.flaring ? 'btn-primary' : ''}`}
                        disabled={readOnly || character.live.currentInvestiture < 2}
                        onClick={() => toggleBurn(mId, true)}
                      >
                        Flare (2)
                      </button>
                    </div>

                    <div className="flex-row" style={{ gap: '0.25rem' }}>
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost"
                        disabled={readOnly || st.vials <= 0}
                        onClick={() => drinkVial(mId)}
                        title="Drink Vial (▶): Spend 1 vial to refill Investiture to max!"
                      >
                        <FlaskConical size={13} /> Drink ({st.vials})
                      </button>
                      {!readOnly && (
                        <button
                          type="button"
                          className="stepper-btn"
                          style={{ minWidth: 24, minHeight: 24, fontSize: '0.75rem' }}
                          onClick={() => adjustVials(mId, 1)}
                          title="Add 1 vial"
                        >
                          +
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* FERUCHEMY CONSOLE */}
      {character.feruchemicalMetals.length > 0 && (
        <section className="panel stack-md">
          <div className="flex-between">
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>
                <Sparkles size={16} className="text-brass" style={{ display: 'inline', marginRight: 6 }} />
                Feruchemy Metalminds (Store &amp; Tap)
              </h3>
              <p className="text-xs text-secondary">
                Skill: <strong className="font-mono text-brass">+{feruMod} (INT)</strong> • Store
                during quiet moments to build Charges, then Tap in danger!
              </p>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() =>
                pushRoll(
                  rollCosmereTest({
                    label: 'Feruchemy Test',
                    subtitle: 'Intellect + Feruchemy Rank',
                    modifier: feruMod,
                    raiseStakes: true,
                  })
                )
              }
            >
              <Dices size={14} /> Roll Feruchemy (+{feruMod})
            </button>
          </div>

          <div className="grid-2">
            {character.feruchemicalMetals.map((mId) => {
              const m = METALS_MAP[mId];
              const mm = character.live.feruchemyState?.[mId] ?? {
                metal: mId,
                form: `${m.name} Bracer`,
                charges: 3,
                maxCharges: 5,
                state: 'idle' as const,
                intensity: 1,
              };
              const canCompound = stats.compoundMetals.includes(mId);

              return (
                <div
                  key={mId}
                  className="panel-recessed stack-xs"
                  style={{
                    borderColor:
                      mm.state !== 'idle' ? 'var(--accent-brass)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex-between">
                    <strong className="text-sm">
                      {m.name} — {m.ferringName} ({m.feruchemyTrait})
                    </strong>
                    <span className="tag tag-brass font-mono">
                      {mm.charges} / {mm.maxCharges} Charges
                    </span>
                  </div>

                  {/* Charge Pips */}
                  <div className="rank-pips" style={{ marginBlock: '0.15rem' }}>
                    {Array.from({ length: mm.maxCharges }).map((_, i) => (
                      <span
                        key={i}
                        className="rank-pip"
                        style={{ width: 11, height: 11 }}
                        data-filled={i < mm.charges ? 'true' : 'false'}
                      />
                    ))}
                    {mm.state !== 'idle' && (
                      <span className="tag" style={{ marginLeft: 6 }}>
                        {mm.state === 'storing' ? 'Storing' : 'Tapping'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-secondary">
                    <strong>Store:</strong> {m.feruchemyStore}
                  </p>
                  <p className="text-xs text-brass">
                    <strong>Tap:</strong> {m.feruchemyTap}
                  </p>

                  <div className="flex-row" style={{ gap: '0.35rem', paddingTop: '0.2rem' }}>
                    <button
                      type="button"
                      className="btn btn-sm"
                      disabled={readOnly || mm.charges >= mm.maxCharges}
                      onClick={() => adjustMetalmind(mId, 'store')}
                    >
                      Store (+1 Charge)
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={readOnly || mm.charges <= 0}
                      onClick={() => adjustMetalmind(mId, 'tap')}
                    >
                      Tap (−1 Charge)
                    </button>
                    {canCompound && (
                      <button
                        type="button"
                        className="btn btn-sm btn-active"
                        disabled={readOnly || character.live.currentInvestiture < 2}
                        onClick={() => adjustMetalmind(mId, 'compound')}
                        title="Compounding: Spend 2 Investiture to refill Metalmind Charges to MAX!"
                      >
                        <Flame size={12} /> Compound!
                      </button>
                    )}
                    {mm.state !== 'idle' && !readOnly && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => adjustMetalmind(mId, 'idle')}
                      >
                        Rest
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* HEMALURGIC SPIKES & MALWISH MEDALLIONS */}
      {(character.hemalurgicSpikes.length > 0 || character.medallions.length > 0) && (
        <section className="panel stack-sm">
          <h3 style={{ fontSize: '1rem' }}>Spikes &amp; Southern Scadrian Medallions</h3>
          <div className="grid-2">
            {character.hemalurgicSpikes.map((sp) => (
              <div key={sp.id} className="panel-recessed stack-xs">
                <strong className="text-sm">Hemalurgic Spike ({sp.metal.toUpperCase()})</strong>
                <span className="text-xs text-brass">{sp.grantedPower}</span>
                <span className="text-xs text-muted">{sp.notes}</span>
              </div>
            ))}
            {character.medallions.map((med) => (
              <div key={med.id} className="panel-recessed flex-between">
                <div className="stack-xs">
                  <strong className="text-sm">{med.name}</strong>
                  <span className="text-xs text-secondary">
                    Charges: {med.charges}/{med.maxCharges}
                  </span>
                </div>
                {!readOnly && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={med.charges <= 0}
                    onClick={() =>
                      onUpdate({
                        ...character,
                        medallions: character.medallions.map((x) =>
                          x.id === med.id ? { ...x, charges: Math.max(0, x.charges - 1) } : x
                        ),
                      })
                    }
                  >
                    Tap (−1)
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
