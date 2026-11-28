'use client';

import React from 'react';
import {
  Dices,
  Flame,
  Heart,
  RefreshCw,
  Shield,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import type { Character, SingerFormId, SurgeId } from '@/rules/core/types';
import {
  computeDerivedStats,
  getSkillModifier,
  SINGER_FORMS,
} from '@/rules/core/rules';
import { RADIANT_ORDERS_MAP, SURGES_MAP } from '@/rules/settings/stormlight';
import { getUnlockedSurgesForCharacter } from '@/rules/settings/registry';
import { useAppUi } from '@/components/providers/ThemeContext';
import { rollCosmereTest, rollRecoveryDie } from '@/lib/dice';

const SHARDBLADE_FORMS = [
  'Longsword',
  'Greatsword',
  'Spear (Reach 10 ft.)',
  'Shield',
  'Warhammer',
  'Sidesword',
];

export function StormlightPowersConsole({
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

  const orderDef = character.radiantOrderId
    ? RADIANT_ORDERS_MAP[character.radiantOrderId]
    : null;
  const surges = getUnlockedSurgesForCharacter(character);
  const ideal = character.radiantIdeal ?? 0;
  const spheres = character.live.infusedSpheres ?? 0;

  const isRadiant = Boolean(orderDef);
  const isSinger = character.ancestryId === 'singer';
  const hasShardblade = Boolean(character.shardblade?.owned || ideal >= 3);
  const hasShardplate = Boolean(character.shardplate?.owned || ideal >= 4);
  const fabrials = character.fabrials ?? [];

  const breatheStormlight = () => {
    if (readOnly || spheres <= 0) return;
    onUpdate({
      ...character,
      live: {
        ...character.live,
        currentInvestiture: stats.maxInvestiture,
        infusedSpheres: Math.max(0, spheres - 1),
        stormlightActive: true,
      },
    });
  };

  const adjustSpheres = (delta: number) => {
    if (readOnly) return;
    onUpdate({
      ...character,
      live: {
        ...character.live,
        infusedSpheres: Math.max(0, spheres + delta),
      },
    });
  };

  const handleRegenerate = () => {
    if (readOnly || character.live.currentInvestiture < 1) return;
    const roll = rollRecoveryDie('1d6', stats.effectiveAttributes.willpower);
    pushRoll({
      ...roll,
      label: 'Stormlight Regenerate (1d6 + WIL)',
      subtitle: 'Spent 1 Investiture — Heal Health immediately',
    });
    const nextHp = Math.min(stats.maxHealth, character.live.currentHealth + roll.total);
    onUpdate({
      ...character,
      live: {
        ...character.live,
        currentInvestiture: Math.max(0, character.live.currentInvestiture - 1),
        currentHealth: nextHp,
        stormlightActive: true,
      },
    });
  };

  const spendInvestitureForSurge = (surgeId: SurgeId, cost = 1) => {
    const def = SURGES_MAP[surgeId];
    const mod = getSkillModifier(character, surgeId, stats).total;
    if (!readOnly && character.live.currentInvestiture >= cost) {
      onUpdate({
        ...character,
        live: {
          ...character.live,
          currentInvestiture: Math.max(0, character.live.currentInvestiture - cost),
          stormlightActive: true,
        },
      });
    }
    pushRoll(
      rollCosmereTest({
        label: `Surge: ${def.name}`,
        subtitle: `${def.attributeShort} + ${def.name} Rank • Spent ${cost} Investiture`,
        modifier: mod,
        raiseStakes: true,
      })
    );
  };

  const toggleShardblade = () => {
    if (readOnly) return;
    const prev = character.shardblade ?? {
      owned: true,
      type: ideal >= 3 ? ('radiant' as const) : ('deadeye' as const),
      name: character.sprenName || 'Radiant Blade',
      form: 'Longsword',
      summoned: false,
    };
    onUpdate({
      ...character,
      shardblade: { ...prev, owned: true, summoned: !prev.summoned },
    });
  };

  const changeShardbladeForm = (form: string) => {
    if (readOnly) return;
    const prev = character.shardblade ?? {
      owned: true,
      type: 'radiant' as const,
      name: character.sprenName || 'Radiant Blade',
      form: 'Longsword',
      summoned: true,
    };
    onUpdate({
      ...character,
      shardblade: { ...prev, form },
    });
  };

  const strikeShardblade = () => {
    const blade = character.shardblade ?? {
      owned: true,
      type: ideal >= 3 ? ('radiant' as const) : ('deadeye' as const),
      name: character.sprenName || 'Radiant Shardblade',
      form: 'Longsword',
      summoned: true,
    };
    const heavyMod = getSkillModifier(character, 'heavy_weaponry', stats).total;
    const lightMod = getSkillModifier(character, 'light_weaponry', stats).total;
    const bestMod = Math.max(heavyMod, lightMod);
    pushRoll(
      rollCosmereTest({
        label: `Shardblade Strike: ${blade.name} (${blade.form})`,
        subtitle: `${blade.type === 'radiant' ? 'Living Radiant' : 'Deadeye'} • Ignores Non-Shard Deflect`,
        modifier: bestMod,
        raiseStakes: true,
        damageDie: '2d8',
        damageType: 'spirit',
        mode: 'attack',
      })
    );
  };

  const toggleShardplate = () => {
    if (readOnly) return;
    const prev = character.shardplate ?? {
      owned: true,
      type: ideal >= 4 ? ('radiant' as const) : ('deadeye' as const),
      equipped: false,
      charges: 4,
      maxCharges: 4,
    };
    onUpdate({
      ...character,
      shardplate: { ...prev, owned: true, equipped: !prev.equipped },
    });
  };

  const adjustPlateCharges = (delta: number) => {
    if (readOnly) return;
    const prev = character.shardplate ?? {
      owned: true,
      type: ideal >= 4 ? ('radiant' as const) : ('deadeye' as const),
      equipped: true,
      charges: 4,
      maxCharges: 4,
    };
    onUpdate({
      ...character,
      shardplate: {
        ...prev,
        charges: Math.max(0, Math.min(prev.maxCharges, prev.charges + delta)),
      },
    });
  };

  const switchSingerForm = (formId: SingerFormId) => {
    if (readOnly) return;
    onUpdate({
      ...character,
      singerForm: formId,
    });
  };

  const rollStormformLightning = () => {
    const discRank = character.skills.discipline ?? 0;
    const die = discRank >= 5 ? '2d12' : discRank >= 4 ? '2d10' : '2d8';
    const mod = getSkillModifier(character, 'discipline', stats).total;
    if (!readOnly && character.live.currentFocus >= 1) {
      onUpdate({
        ...character,
        live: {
          ...character.live,
          currentFocus: Math.max(0, character.live.currentFocus - 1),
        },
      });
    }
    pushRoll(
      rollCosmereTest({
        label: 'Stormform Lightning',
        subtitle: '60 ft. Ranged Discipline • Spent 1 Focus • Inflicts Disoriented on Hit',
        modifier: mod,
        raiseStakes: true,
        damageDie: die,
        damageType: 'energy',
        mode: 'attack',
      })
    );
  };

  const knownForms: SingerFormId[] =
    character.knownSingerForms && character.knownSingerForms.length > 0
      ? character.knownSingerForms
      : ['dullform', 'mateform', 'workform', 'warform', 'nimbleform', 'scholarform'];

  return (
    <div className="stack-md">
      {/* SINGER FORM SWITCHER */}
      {isSinger && (
        <section className="panel stack-sm" style={{ borderColor: 'var(--border-accent)' }}>
          <div className="flex-between">
            <div className="flex-row">
              <RefreshCw size={17} className="text-brass" />
              <div>
                <h3 style={{ fontSize: '1.05rem' }}>Singer Form &amp; Rhythms</h3>
                <p className="text-xs text-secondary">
                  Switching Forms automatically updates your Attributes, Defenses, and Carapace Deflect across the sheet!
                </p>
              </div>
            </div>
            {character.singerForm && (
              <span className="tag tag-brass">
                Active: {SINGER_FORMS[character.singerForm]?.name ?? character.singerForm}
              </span>
            )}
          </div>

          <div className="flex-row" style={{ gap: '0.4rem' }}>
            {knownForms.map((fId) => {
              const f = SINGER_FORMS[fId];
              if (!f) return null;
              const active = character.singerForm === fId;
              return (
                <button
                  key={fId}
                  type="button"
                  disabled={readOnly}
                  className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                  onClick={() => switchSingerForm(fId)}
                  title={f.shortBenefit}
                >
                  {f.name}
                </button>
              );
            })}
          </div>

          {character.singerForm && SINGER_FORMS[character.singerForm] && (
            <div className="panel-recessed stack-xs">
              <div className="flex-between">
                <strong className="text-sm text-brass">
                  {SINGER_FORMS[character.singerForm].name} ({SINGER_FORMS[character.singerForm].spren})
                </strong>
                {character.singerForm === 'stormform' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={rollStormformLightning}
                  >
                    <Zap size={13} /> Unleash Lightning (1 Focus)
                  </button>
                )}
              </div>
              <p className="text-xs">{SINGER_FORMS[character.singerForm].shortBenefit}</p>
              <p className="text-xs text-muted">{SINGER_FORMS[character.singerForm].description}</p>
            </div>
          )}
        </section>
      )}

      {/* RADIANT ORDER, STORMLIGHT & SURGES CONSOLE */}
      {isRadiant && orderDef && (
        <section className="panel stack-md">
          <div className="flex-between">
            <div>
              <h3 style={{ fontSize: '1.08rem' }}>
                <Sparkles size={16} className="text-brass" style={{ display: 'inline', marginRight: 6 }} />
                {orderDef.name.replace(' (GM-Approved)', '')} —{' '}
                {ideal > 0 ? `Ideal ${ideal} Sworn` : 'Aspiring Radiant'}
                {character.enlightenedSpren ? ' (Enlightened)' : ''}
              </h3>
              <p className="text-xs text-secondary">
                Spren: <strong>{character.sprenName || orderDef.sprenType}</strong> ({orderDef.sprenType}) •{' '}
                <em>&ldquo;{orderDef.philosophy}&rdquo;</em>
              </p>
            </div>

            <div className="flex-row" style={{ gap: '0.4rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={readOnly || spheres <= 0 || ideal < 1}
                onClick={breatheStormlight}
                title="Breathe Stormlight (▶): Drain 1 infused sphere to refill Investiture to maximum!"
              >
                <Flame size={13} /> Breathe Stormlight ({spheres} Spheres)
              </button>
              {!readOnly && (
                <button
                  type="button"
                  className="stepper-btn"
                  style={{ minWidth: 26, minHeight: 26 }}
                  onClick={() => adjustSpheres(1)}
                  title="Add +1 Infused Sphere"
                >
                  +
                </button>
              )}
              <button
                type="button"
                className="btn btn-sm"
                disabled={readOnly || character.live.currentInvestiture < 1 || ideal < 1}
                onClick={handleRegenerate}
                title="Regenerate (▶, 1 Inv): Heal 1d6 + Willpower Health using Stormlight"
              >
                <Heart size={13} /> Regenerate (1 Inv)
              </button>
            </div>
          </div>

          {ideal === 0 && (
            <div className="teach-box" style={{ padding: '0.6rem 0.85rem' }}>
              <Sparkles size={15} className="teach-box-icon" />
              <span className="text-xs">
                You are currently pursuing the <strong>First Ideal</strong>! Complete your &ldquo;Speak the
                First Ideal&rdquo; goal (or raise your Ideal in the Builder) to unlock Stormlight Breathing and full Surgebinding.
              </span>
            </div>
          )}

          {/* Two Order Surges */}
          <div className="grid-2">
            {surges.map((sId) => {
              const s = SURGES_MAP[sId];
              if (!s) return null;
              const mod = getSkillModifier(character, sId, stats).total;
              return (
                <div key={sId} className="panel-recessed stack-xs">
                  <div className="flex-between">
                    <strong className="text-sm">
                      Surge of {s.name} ({s.attributeShort})
                    </strong>
                    <span className="tag tag-brass font-mono">
                      {mod >= 0 ? `+${mod}` : mod}
                    </span>
                  </div>
                  <p className="text-xs text-secondary">{s.tagline}</p>
                  <p className="text-xs text-muted">{s.basicAction}</p>
                  <div className="flex-row" style={{ gap: '0.35rem', paddingTop: '0.2rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={ideal < 1 && !readOnly && character.live.currentInvestiture < 1}
                      onClick={() => spendInvestitureForSurge(sId, 1)}
                    >
                      <Dices size={13} /> Use Surge (1 Inv)
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() =>
                        pushRoll(
                          rollCosmereTest({
                            label: `${s.name} Surge Test`,
                            subtitle: `${s.attributeShort} + ${s.name} Rank`,
                            modifier: mod,
                            raiseStakes: true,
                          })
                        )
                      }
                    >
                      Roll Only
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SHARDBLADE & SHARDPLATE CONTROLS */}
      {(hasShardblade || hasShardplate) && (
        <section className="panel stack-sm">
          <div className="flex-row">
            <Swords size={16} className="text-brass" />
            <h3 style={{ fontSize: '1.05rem' }}>Shardblade &amp; Shardplate</h3>
          </div>
          <div className="grid-2">
            {hasShardblade && (
              <div className="panel-recessed stack-xs">
                <div className="flex-between">
                  <strong className="text-sm">
                    {character.shardblade?.name || `${character.sprenName || 'Radiant'} Shardblade`}
                  </strong>
                  <span className={`tag ${character.shardblade?.summoned ? 'tag-brass' : ''}`}>
                    {character.shardblade?.type === 'deadeye' ? 'Deadeye (10 Heartbeats)' : 'Living Radiant (▷)'}
                  </span>
                </div>
                <p className="text-xs text-secondary">
                  <strong>2d8 spirit</strong> • Ignores non-invested armor Deflect • Severs souls.
                </p>
                {character.shardblade?.type !== 'deadeye' && !readOnly && (
                  <select
                    className="select"
                    style={{ minHeight: 32, fontSize: '0.8rem' }}
                    value={character.shardblade?.form ?? 'Longsword'}
                    onChange={(e) => changeShardbladeForm(e.target.value)}
                    aria-label="Radiant Shardblade weapon form"
                  >
                    {SHARDBLADE_FORMS.map((f) => (
                      <option key={f} value={f}>
                        Form: {f}
                      </option>
                    ))}
                  </select>
                )}
                <div className="flex-row" style={{ gap: '0.35rem', paddingTop: '0.15rem' }}>
                  {!readOnly && (
                    <button
                      type="button"
                      className={`btn btn-sm ${character.shardblade?.summoned ? 'btn-active' : ''}`}
                      onClick={toggleShardblade}
                    >
                      {character.shardblade?.summoned ? 'Dismiss Blade' : 'Summon Blade'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={strikeShardblade}
                  >
                    <Dices size={13} /> Strike (2d8 spirit)
                  </button>
                </div>
              </div>
            )}

            {hasShardplate && (
              <div className="panel-recessed stack-xs">
                <div className="flex-between">
                  <strong className="text-sm">
                    <Shield size={13} style={{ display: 'inline', marginRight: 4 }} />
                    {character.shardplate?.type === 'deadeye' ? 'Deadeye Shardplate' : 'Living Radiant Plate'}
                  </strong>
                  <span className={`tag ${character.shardplate?.equipped ? 'tag-success' : ''}`}>
                    {character.shardplate?.equipped ? 'DONNED (+2 STR/SPD • Deflect 5)' : 'Dismissed / Stowed'}
                  </span>
                </div>
                <p className="text-xs text-secondary">
                  Grants <strong>Deflect 5</strong>, <strong>+2 Strength</strong>, and{' '}
                  <strong>+2 Speed</strong> across your entire sheet while donned!
                </p>
                <div className="flex-between" style={{ paddingTop: '0.15rem' }}>
                  {!readOnly && (
                    <button
                      type="button"
                      className={`btn btn-sm ${character.shardplate?.equipped ? 'btn-primary' : ''}`}
                      onClick={toggleShardplate}
                    >
                      {character.shardplate?.equipped ? 'Dismiss / Doff Plate' : 'Don / Summon Plate'}
                    </button>
                  )}
                  <div className="stepper-controls">
                    <span className="text-xs text-muted">Charges:</span>
                    {!readOnly && (
                      <button
                        type="button"
                        className="stepper-btn"
                        style={{ minWidth: 24, minHeight: 24 }}
                        onClick={() => adjustPlateCharges(-1)}
                      >
                        −
                      </button>
                    )}
                    <span className="font-mono text-xs">
                      {character.shardplate?.charges ?? 4}/{character.shardplate?.maxCharges ?? 4}
                    </span>
                    {!readOnly && (
                      <button
                        type="button"
                        className="stepper-btn"
                        style={{ minWidth: 24, minHeight: 24 }}
                        onClick={() => adjustPlateCharges(1)}
                      >
                        +
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FABRIALS TRACKER */}
      {fabrials.length > 0 && (
        <section className="panel stack-sm">
          <h3 style={{ fontSize: '1rem' }}>Fabrials &amp; Spren Devices</h3>
          <div className="grid-2">
            {fabrials.map((fab) => (
              <div key={fab.id} className="panel-recessed flex-between">
                <div className="stack-xs">
                  <strong className="text-sm">{fab.name}</strong>
                  <span className="text-xs text-secondary">{fab.effect}</span>
                </div>
                <div className="stepper-controls">
                  {!readOnly && (
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ minWidth: 24, minHeight: 24 }}
                      onClick={() =>
                        onUpdate({
                          ...character,
                          fabrials: fabrials.map((x) =>
                            x.id === fab.id ? { ...x, charges: Math.max(0, x.charges - 1) } : x
                          ),
                        })
                      }
                    >
                      −
                    </button>
                  )}
                  <span className="font-mono text-xs">
                    {fab.charges}/{fab.maxCharges}
                  </span>
                  {!readOnly && (
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ minWidth: 24, minHeight: 24 }}
                      onClick={() =>
                        onUpdate({
                          ...character,
                          fabrials: fabrials.map((x) =>
                            x.id === fab.id
                              ? { ...x, charges: Math.min(x.maxCharges, x.charges + 1) }
                              : x
                          ),
                        })
                      }
                    >
                      +
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
