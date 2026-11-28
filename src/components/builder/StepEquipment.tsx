'use client';

import React, { useState } from 'react';
import { BookOpen, Coins, Plus, Shield, Sparkles, Sword, Trash2 } from 'lucide-react';
import { nanoid } from 'nanoid';
import type { Character, MetalId } from '@/rules/core/types';
import {
  MISTBORN_STARTING_KITS,
  SCADRIAL_ARMOR,
  SCADRIAL_GEAR_SHOP,
  SCADRIAL_WEAPONS,
} from '@/rules/settings/mistborn/equipment';
import { MISTBORN_METALS } from '@/rules/settings/mistborn/metals';
import type { StartingKitDefinition } from '@/rules/settings/types';
import { StepStormlightEquipment } from './StepStormlightEquipment';

function makeItemId(prefix: string): string {
  return `${prefix}_${nanoid(8)}`;
}

export function StepEquipment({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const [shopTab, setShopTab] = useState<'weapons' | 'armor' | 'gear' | 'rewards'>('weapons');
  const [spikeMetal, setSpikeMetal] = useState<MetalId>('pewter');
  const [spikePower, setSpikePower] = useState('Allomantic Pewter (Thug)');
  const [medallionMetal, setMedallionMetal] = useState<MetalId>('iron');

  if (character.settingId === 'stormlight') {
    return <StepStormlightEquipment character={character} onChange={onChange} />;
  }

  const isEra1 = character.era === 'era1';

  const applyKit = (kit: StartingKitDefinition) => {
    const rawWeapons = isEra1 ? kit.era1Weapons : kit.era2Weapons;
    const rawItems = isEra1 ? kit.era1Items : kit.era2Items;

    // Runaway Kit unlocks Allomancy Goal; Keeper Kit unlocks Feruchemy Goal!
    const nextAlloUnlocked = kit.completesAllomancyGoal
      ? Array.from(new Set([...character.allomanticUnlockedMetals, ...character.allomanticMetals]))
      : character.allomanticUnlockedMetals;
    const nextFeruUnlocked = kit.completesFeruchemyGoal
      ? Array.from(new Set([...character.feruchemicalUnlockedMetals, ...character.feruchemicalMetals]))
      : character.feruchemicalUnlockedMetals;

    const nextGoals = character.goals.map((g) => {
      if (kit.completesAllomancyGoal && g.id === 'goal_train_power') {
        return { ...g, stepsCompleted: g.stepsTotal, completed: true };
      }
      if (kit.completesFeruchemyGoal && g.id === 'goal_construct_metalmind') {
        return { ...g, stepsCompleted: g.stepsTotal, completed: true };
      }
      return g;
    });

    const nextAlloState = { ...character.live.allomancyState };
    nextAlloUnlocked.forEach((m) => {
      if (nextAlloState[m]) nextAlloState[m] = { ...nextAlloState[m], unlocked: true, vials: Math.max(nextAlloState[m].vials, 6) };
    });
    const nextFeruState = { ...character.live.feruchemyState };
    nextFeruUnlocked.forEach((m) => {
      if (nextFeruState[m]) nextFeruState[m] = { ...nextFeruState[m], charges: Math.max(nextFeruState[m].charges, 3) };
    });

    onChange({
      ...character,
      startingKitId: kit.id,
      weapons: rawWeapons.map((w, i) => ({ ...w, id: `w_kit_${i}_${Date.now()}` })),
      armor: kit.armor.map((a, i) => ({ ...a, id: `a_kit_${i}_${Date.now()}` })),
      items: rawItems.map((it, i) => ({ ...it, id: `it_kit_${i}_${Date.now()}` })),
      currency: { primary: kit.boxings, secondary: kit.clips },
      allomanticUnlockedMetals: nextAlloUnlocked,
      feruchemicalUnlockedMetals: nextFeruUnlocked,
      goals: nextGoals,
      live: {
        ...character.live,
        allomancyState: nextAlloState,
        feruchemyState: nextFeruState,
      },
    });
  };

  const addWeapon = (w: (typeof SCADRIAL_WEAPONS)[number]) => {
    onChange({
      ...character,
      weapons: [
        ...character.weapons,
        {
          id: makeItemId('w'),
          name: w.name,
          skill: w.skill,
          damageDie: w.damageDie,
          damageType: w.damageType,
          range: w.range,
          traits: [...w.traits],
          expertTrait: w.expertTrait,
          ammo: w.ammo,
          maxAmmo: w.maxAmmo,
          equipped: true,
          notes: w.notes,
        },
      ],
    });
  };

  const addArmor = (a: (typeof SCADRIAL_ARMOR)[number]) => {
    onChange({
      ...character,
      armor: [
        ...character.armor,
        {
          id: makeItemId('a'),
          name: a.name,
          deflect: a.deflect,
          traits: [...a.traits],
          expertTrait: a.expertTrait,
          equipped: true,
          notes: a.notes,
        },
      ],
    });
  };

  const addGear = (it: (typeof SCADRIAL_GEAR_SHOP)[number]) => {
    onChange({
      ...character,
      items: [
        ...character.items,
        {
          id: makeItemId('it'),
          name: it.name,
          quantity: it.quantity,
          category: it.category,
          description: it.description,
          charges: it.charges,
          maxCharges: it.maxCharges,
        },
      ],
    });
  };

  const addSpike = () => {
    onChange({
      ...character,
      hemalurgicSpikes: [
        ...character.hemalurgicSpikes,
        {
          id: makeItemId('spike'),
          metal: spikeMetal,
          bindPoint: 'Heart / Ribcage Bindpoint',
          grantedPower: spikePower,
          notes: 'GM Story Reward — exposes spiritweb to Shards & Emotional Allomancy.',
        },
      ],
    });
  };

  const addMedallion = () => {
    const mName = MISTBORN_METALS.find((m) => m.id === medallionMetal)?.name ?? medallionMetal;
    onChange({
      ...character,
      medallions: [
        ...character.medallions,
        {
          id: `med_${Date.now()}`,
          name: `Malwish ${mName} Medallion`,
          metals: [medallionMetal],
          charges: 4,
          maxCharges: 4,
          notes: 'Unsealed Southern Scadrian medallion — anyone holding it can Tap charges!',
        },
      ],
    });
  };

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Starting Kits Get You Table-Ready in One Click!</strong>
          <p className="text-sm text-secondary">
            Pick one of Scadrial’s 7 official Starting Kits — it automatically adapts to{' '}
            <strong>{isEra1 ? 'Era 1 (Blades & Mistcloaks)' : 'Era 2 (Firearms & Dusters)'}</strong>.
            Special tip: the <strong>Runaway Kit</strong> unlocks Full Allomancy at Level 1, and the{' '}
            <strong>Keeper Kit</strong> unlocks your forged Feruchemical Metalmind right away!
          </p>
        </div>
      </div>

      {/* 7 Starting Kits */}
      <section className="stack-sm">
        <h2 style={{ fontSize: '1.1rem' }}>1. Choose a Starting Kit</h2>
        <div className="grid-2">
          {MISTBORN_STARTING_KITS.map((kit) => {
            const selected = character.startingKitId === kit.id;
            return (
              <button
                key={kit.id}
                type="button"
                id={`kit-${kit.id}`}
                className="selectable-card stack-xs"
                data-selected={selected ? 'true' : 'false'}
                onClick={() => applyKit(kit)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '0.96rem' }}>{kit.name}</strong>
                  <span className="tag tag-brass">
                    <Coins size={11} /> {kit.boxings} Boxings
                  </span>
                </div>
                <p className="text-xs text-secondary">{kit.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Current Inventory Summary + Currency */}
      <section className="panel stack-md">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.08rem' }}>2. Your Equipped Loadout &amp; Coin Purse</h2>
          <div className="flex-row">
            <label className="text-xs text-muted">Boxings</label>
            <input
              type="number"
              className="input font-mono"
              style={{ width: 82, minHeight: 34 }}
              value={character.currency.primary}
              onChange={(e) =>
                onChange({
                  ...character,
                  currency: { ...character.currency, primary: Math.max(0, Number(e.target.value) || 0) },
                })
              }
            />
            <label className="text-xs text-muted">Clips</label>
            <input
              type="number"
              className="input font-mono"
              style={{ width: 72, minHeight: 34 }}
              value={character.currency.secondary}
              onChange={(e) =>
                onChange({
                  ...character,
                  currency: { ...character.currency, secondary: Math.max(0, Number(e.target.value) || 0) },
                })
              }
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="panel-recessed stack-xs">
            <strong className="text-xs text-brass" style={{ textTransform: 'uppercase' }}>
              Weapons ({character.weapons.length})
            </strong>
            {character.weapons.length === 0 ? (
              <p className="text-xs text-muted">Pick a Starting Kit above or add weapons below.</p>
            ) : (
              character.weapons.map((w) => (
                <div key={w.id} className="flex-between text-xs">
                  <span>
                    <strong>{w.name}</strong> ({w.damageDie} {w.damageType})
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ minHeight: 24, padding: '0 6px' }}
                    onClick={() =>
                      onChange({
                        ...character,
                        weapons: character.weapons.filter((x) => x.id !== w.id),
                      })
                    }
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="panel-recessed stack-xs">
            <strong className="text-xs text-brass" style={{ textTransform: 'uppercase' }}>
              Armor ({character.armor.length}) &amp; Gear ({character.items.length})
            </strong>
            {character.armor.map((a) => (
              <div key={a.id} className="flex-between text-xs">
                <span>
                  <Shield size={11} style={{ display: 'inline', marginRight: 4 }} />
                  <strong>{a.name}</strong> (Deflect {a.deflect})
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ minHeight: 24, padding: '0 6px' }}
                  onClick={() =>
                    onChange({
                      ...character,
                      armor: character.armor.filter((x) => x.id !== a.id),
                    })
                  }
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            {character.items.map((it) => (
              <div key={it.id} className="flex-between text-xs">
                <span>
                  {it.name} {it.quantity > 1 ? `×${it.quantity}` : ''}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ minHeight: 24, padding: '0 6px' }}
                  onClick={() =>
                    onChange({
                      ...character,
                      items: character.items.filter((x) => x.id !== it.id),
                    })
                  }
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Armory & Rewards Browser */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.08rem' }}>3. Add Extra Weapons, Armor, Gear &amp; Special Rewards</h2>
          <div className="flex-row" style={{ gap: '0.3rem' }}>
            {(
              [
                { id: 'weapons', label: 'Weapons & Firearms' },
                { id: 'armor', label: 'Armor & Cloaks' },
                { id: 'gear', label: 'Vials & Gear' },
                { id: 'rewards', label: 'Spikes & Medallions' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                className={`btn btn-sm ${shopTab === t.id ? 'btn-primary' : ''}`}
                onClick={() => setShopTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {shopTab === 'weapons' && (
          <div className="grid-2">
            {SCADRIAL_WEAPONS.filter(
              (w) =>
                character.era === 'custom' ||
                (w.eras as string[]).includes(character.era)
            ).map((w) => (
              <div key={w.name} className="panel-recessed flex-between" style={{ alignItems: 'flex-start' }}>
                <div className="stack-xs" style={{ flex: 1 }}>
                  <div className="flex-row" style={{ gap: '0.35rem' }}>
                    <Sword size={13} className="text-brass" />
                    <strong className="text-sm">{w.name}</strong>
                    <span className="tag font-mono">{w.damageDie} {w.damageType}</span>
                  </div>
                  <div className="text-xs text-muted">
                    {w.range} • {w.traits.join(', ')} • {w.costBoxings} Boxings
                  </div>
                  {w.notes && <div className="text-xs text-secondary">{w.notes}</div>}
                </div>
                <button type="button" className="btn btn-sm" onClick={() => addWeapon(w)}>
                  <Plus size={13} /> Add
                </button>
              </div>
            ))}
          </div>
        )}

        {shopTab === 'armor' && (
          <div className="grid-2">
            {SCADRIAL_ARMOR.filter(
              (a) =>
                character.era === 'custom' ||
                (a.eras as string[]).includes(character.era)
            ).map((a) => (
              <div key={a.name} className="panel-recessed flex-between" style={{ alignItems: 'flex-start' }}>
                <div className="stack-xs" style={{ flex: 1 }}>
                  <div className="flex-row">
                    <Shield size={13} className="text-brass" />
                    <strong className="text-sm">{a.name}</strong>
                    <span className="tag tag-brass">Deflect {a.deflect}</span>
                  </div>
                  <div className="text-xs text-muted">
                    {a.traits.join(', ')} • {a.costBoxings} Boxings
                  </div>
                  {a.notes && <div className="text-xs text-secondary">{a.notes}</div>}
                </div>
                <button type="button" className="btn btn-sm" onClick={() => addArmor(a)}>
                  <Plus size={13} /> Add
                </button>
              </div>
            ))}
          </div>
        )}

        {shopTab === 'gear' && (
          <div className="grid-2">
            {SCADRIAL_GEAR_SHOP.filter(
              (g) =>
                character.era === 'custom' ||
                (g.eras as string[]).includes(character.era)
            ).map((g) => (
              <div key={g.name} className="panel-recessed flex-between">
                <div className="stack-xs" style={{ flex: 1 }}>
                  <strong className="text-sm">{g.name}</strong>
                  <span className="text-xs text-secondary">{g.description}</span>
                  <span className="text-xs text-muted">{g.costBoxings} Boxings</span>
                </div>
                <button type="button" className="btn btn-sm" onClick={() => addGear(g)}>
                  <Plus size={13} /> Add
                </button>
              </div>
            ))}
          </div>
        )}

        {shopTab === 'rewards' && (
          <div className="grid-2">
            <div className="panel stack-sm">
              <div className="flex-row">
                <Sparkles size={15} className="text-brass" />
                <strong>Hemalurgic Spikes (GM Story Reward)</strong>
              </div>
              <p className="text-xs text-secondary">
                Stolen Investiture driven straight into a spiritweb — grants a full Allomantic or
                Feruchemical power at dark spiritual cost.
              </p>
              <div className="stack-xs">
                <select
                  className="select"
                  value={spikeMetal}
                  onChange={(e) => setSpikeMetal(e.target.value as MetalId)}
                >
                  {MISTBORN_METALS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} Spike
                    </option>
                  ))}
                </select>
                <input
                  className="input"
                  value={spikePower}
                  onChange={(e) => setSpikePower(e.target.value)}
                  placeholder="Granted Power (e.g. Bronze Seeker)"
                />
                <button type="button" className="btn btn-sm" onClick={addSpike}>
                  <Plus size={13} /> Attach Spike
                </button>
              </div>
              {character.hemalurgicSpikes.map((sp) => (
                <div key={sp.id} className="panel-recessed flex-between text-xs">
                  <span>
                    <strong>{sp.metal.toUpperCase()}</strong>: {sp.grantedPower}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      onChange({
                        ...character,
                        hemalurgicSpikes: character.hemalurgicSpikes.filter((x) => x.id !== sp.id),
                      })
                    }
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="panel stack-sm">
              <div className="flex-row">
                <Sparkles size={15} className="text-brass" />
                <strong>Malwish Unsealed Medallions (Era 2 Reward)</strong>
              </div>
              <p className="text-xs text-secondary">
                Southern Scadrian medallions let ANY character (even non-Metalborn!) tap stored
                Feruchemical charges.
              </p>
              <div className="stack-xs">
                <select
                  className="select"
                  value={medallionMetal}
                  onChange={(e) => setMedallionMetal(e.target.value as MetalId)}
                >
                  {MISTBORN_METALS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.feruchemyTrait})
                    </option>
                  ))}
                </select>
                <button type="button" className="btn btn-sm" onClick={addMedallion}>
                  <Plus size={13} /> Add Medallion
                </button>
              </div>
              {character.medallions.map((med) => (
                <div key={med.id} className="panel-recessed flex-between text-xs">
                  <span>
                    <strong>{med.name}</strong> ({med.charges}/{med.maxCharges} charges)
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      onChange({
                        ...character,
                        medallions: character.medallions.filter((x) => x.id !== med.id),
                      })
                    }
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
