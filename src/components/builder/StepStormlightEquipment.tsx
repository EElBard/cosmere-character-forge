'use client';

import React, { useState } from 'react';
import { BookOpen, Coins, Plus, Shield, Sparkles, Sword, Trash2 } from 'lucide-react';
import { nanoid } from 'nanoid';
import type { Character } from '@/rules/core/types';
import {
  ROSHAR_ARMOR,
  ROSHAR_FABRIALS_SHOP,
  ROSHAR_GEAR_SHOP,
  ROSHAR_WEAPONS,
  STORMLIGHT_STARTING_KITS,
} from '@/rules/settings/stormlight/equipment';
import type { StartingKitDefinition } from '@/rules/settings/types';

function makeId(prefix: string): string {
  return `${prefix}_${nanoid(8)}`;
}

export function StepStormlightEquipment({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const [shopTab, setShopTab] = useState<'weapons' | 'armor' | 'gear' | 'shards'>('weapons');

  const applyKit = (kit: StartingKitDefinition) => {
    const isWar = character.era === 'war_of_reckoning';
    const rawWeapons = isWar ? kit.era1Weapons : kit.era2Weapons;
    const rawItems = isWar ? kit.era1Items : kit.era2Items;

    // Prisoner kit advances "Speak the First Ideal" by 2 steps!
    let nextGoals = [...character.goals];
    if (kit.advancesFirstIdealSteps) {
      const hasFirst = nextGoals.some((g) => g.type === 'radiant');
      if (hasFirst) {
        nextGoals = nextGoals.map((g) =>
          g.type === 'radiant'
            ? {
                ...g,
                stepsCompleted: Math.max(g.stepsCompleted, kit.advancesFirstIdealSteps ?? 0),
              }
            : g
        );
      } else {
        nextGoals.unshift({
          id: 'goal_first_ideal',
          title: 'Speak the First Ideal',
          description:
            'Life before Death, Strength before Weakness, Journey before Destination (Prisoner Kit: 2/3 complete!).',
          type: 'radiant',
          stepsTotal: 3,
          stepsCompleted: kit.advancesFirstIdealSteps,
          reward: 'Unlock Radiant Order, Breathe Stormlight & Surges',
          completed: false,
        });
      }
    }

    // Academic kit adds Literature expertise if not already present
    const nextExpertises = [...character.expertises];
    if (
      kit.bonusExpertise &&
      !nextExpertises.some((e) => e.name === kit.bonusExpertise)
    ) {
      nextExpertises.push({
        id: makeId('exp'),
        name: kit.bonusExpertise,
        category: 'utility',
        notes: 'Granted by Academic Starting Kit',
      });
    }

    onChange({
      ...character,
      startingKitId: kit.id,
      weapons: rawWeapons.map((w) => ({ ...w, id: makeId('w') })),
      armor: kit.armor.map((a) => ({ ...a, id: makeId('a') })),
      items: rawItems.map((it) => ({ ...it, id: makeId('it') })),
      expertises: nextExpertises,
      goals: nextGoals,
      currency: {
        primary: kit.boxings, // Marks
        secondary: kit.clips, // Chips
      },
      live: {
        ...character.live,
        infusedSpheres: Math.max(kit.boxings, 5),
      },
    });
  };

  const addWeapon = (w: (typeof ROSHAR_WEAPONS)[number]) => {
    onChange({
      ...character,
      weapons: [...character.weapons, { ...w, id: makeId('w'), traits: [...w.traits] }],
    });
  };

  const addArmor = (a: (typeof ROSHAR_ARMOR)[number]) => {
    onChange({
      ...character,
      armor: [...character.armor, { ...a, id: makeId('a'), traits: [...a.traits] }],
    });
  };

  const addGear = (it: (typeof ROSHAR_GEAR_SHOP)[number]) => {
    onChange({
      ...character,
      items: [...character.items, { ...it, id: makeId('it') }],
    });
  };

  const addFabrial = (f: (typeof ROSHAR_FABRIALS_SHOP)[number]) => {
    onChange({
      ...character,
      fabrials: [...(character.fabrials ?? []), { ...f, id: makeId('fab') }],
    });
  };

  const toggleDeadeyeBlade = () => {
    const owned = Boolean(character.shardblade?.owned);
    onChange({
      ...character,
      shardblade: owned
        ? undefined
        : {
            owned: true,
            type: 'deadeye',
            name: 'Deadeye Shardblade',
            form: 'Greatsword',
            summoned: false,
          },
    });
  };

  const toggleDeadeyePlate = () => {
    const owned = Boolean(character.shardplate?.owned);
    onChange({
      ...character,
      shardplate: owned
        ? undefined
        : {
            owned: true,
            type: 'deadeye',
            equipped: false,
            charges: 4,
            maxCharges: 4,
          },
    });
  };

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Roshar Starting Kits, Spheres, Fabrials &amp; Shards</strong>
          <p className="text-sm text-secondary">
            Pick one of the <strong>6 official Stormlight Starting Kits</strong> to outfit your hero
            instantly with weapons, armor, and glowing Spheres (<strong>Marks &amp; Chips</strong>).
            Want to fast-track becoming Radiant? The <strong>Prisoner / Bridgeman Kit</strong>{' '}
            starts 2/3 of the way through <em>Speak the First Ideal</em>!
          </p>
        </div>
      </div>

      {/* 1. Starting Kits */}
      <section className="stack-sm">
        <h2 style={{ fontSize: '1.1rem' }}>1. Choose a Stormlight Starting Kit</h2>
        <div className="grid-3">
          {STORMLIGHT_STARTING_KITS.map((kit) => {
            const sel = character.startingKitId === kit.id;
            return (
              <button
                key={kit.id}
                type="button"
                id={`kit-${kit.id}`}
                className="selectable-card stack-xs"
                data-selected={sel ? 'true' : 'false'}
                onClick={() => applyKit(kit)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '0.96rem' }}>{kit.name}</strong>
                  <span className="tag tag-brass font-mono">{kit.boxings} Mk</span>
                </div>
                <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                  {kit.tagline}
                </span>
                <p className="text-xs text-secondary">{kit.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Currency & Equipped Loadout Summary */}
      <section className="panel stack-sm">
        <div className="flex-between">
          <div className="flex-row">
            <Coins size={16} className="text-brass" />
            <h2 style={{ fontSize: '1.05rem' }}>2. Spheres &amp; Current Loadout</h2>
          </div>
          <div className="flex-row" style={{ gap: '0.5rem' }}>
            <label className="text-xs flex-row">
              Marks:
              <input
                type="number"
                min={0}
                className="input font-mono"
                style={{ width: 72, minHeight: 32 }}
                value={character.currency.primary}
                onChange={(e) =>
                  onChange({
                    ...character,
                    currency: {
                      ...character.currency,
                      primary: Math.max(0, Number(e.target.value) || 0),
                    },
                  })
                }
              />
            </label>
            <label className="text-xs flex-row">
              Chips:
              <input
                type="number"
                min={0}
                className="input font-mono"
                style={{ width: 72, minHeight: 32 }}
                value={character.currency.secondary}
                onChange={(e) =>
                  onChange({
                    ...character,
                    currency: {
                      ...character.currency,
                      secondary: Math.max(0, Number(e.target.value) || 0),
                    },
                  })
                }
              />
            </label>
          </div>
        </div>

        <div className="grid-2">
          <div className="panel-recessed stack-xs">
            <strong className="text-xs text-brass">Weapons ({character.weapons.length})</strong>
            {character.weapons.map((w) => (
              <div key={w.id} className="flex-between text-xs">
                <span>
                  <strong>{w.name}</strong> ({w.damageDie} {w.damageType})
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    onChange({
                      ...character,
                      weapons: character.weapons.filter((x) => x.id !== w.id),
                    })
                  }
                  aria-label={`Remove ${w.name}`}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            {character.weapons.length === 0 && (
              <span className="text-xs text-muted">No weapons added yet.</span>
            )}
          </div>

          <div className="panel-recessed stack-xs">
            <strong className="text-xs text-brass">
              Armor ({character.armor.length}) &amp; Fabrials ({character.fabrials?.length ?? 0})
            </strong>
            {character.armor.map((a) => (
              <div key={a.id} className="flex-between text-xs">
                <span>
                  <strong>{a.name}</strong> (Deflect +{a.deflect})
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    onChange({
                      ...character,
                      armor: character.armor.filter((x) => x.id !== a.id),
                    })
                  }
                  aria-label={`Remove ${a.name}`}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            {(character.fabrials ?? []).map((f) => (
              <div key={f.id} className="flex-between text-xs">
                <span>
                  <strong>[Fabrial] {f.name}</strong> ({f.charges}/{f.maxCharges})
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    onChange({
                      ...character,
                      fabrials: (character.fabrials ?? []).filter((x) => x.id !== f.id),
                    })
                  }
                  aria-label={`Remove ${f.name}`}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Roshar Equipment, Fabrials & Shards Armory */}
      <section className="panel stack-md">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.05rem' }}>3. Roshar Armory, Fabrials &amp; Shards</h2>
          <div className="flex-row" style={{ gap: '0.35rem' }}>
            <button
              type="button"
              className={`btn btn-sm ${shopTab === 'weapons' ? 'btn-primary' : ''}`}
              onClick={() => setShopTab('weapons')}
            >
              <Sword size={13} /> Weapons
            </button>
            <button
              type="button"
              className={`btn btn-sm ${shopTab === 'armor' ? 'btn-primary' : ''}`}
              onClick={() => setShopTab('armor')}
            >
              <Shield size={13} /> Armor
            </button>
            <button
              type="button"
              className={`btn btn-sm ${shopTab === 'gear' ? 'btn-primary' : ''}`}
              onClick={() => setShopTab('gear')}
            >
              Gear &amp; Spheres
            </button>
            <button
              type="button"
              className={`btn btn-sm ${shopTab === 'shards' ? 'btn-primary' : ''}`}
              onClick={() => setShopTab('shards')}
            >
              <Sparkles size={13} /> Fabrials &amp; Shards
            </button>
          </div>
        </div>

        {shopTab === 'weapons' && (
          <div className="grid-2">
            {ROSHAR_WEAPONS.map((w) => (
              <div key={w.name} className="panel-recessed flex-between">
                <div>
                  <strong className="text-sm">{w.name}</strong>
                  <div className="text-xs text-brass font-mono">
                    {w.damageDie} {w.damageType} • {w.range}
                  </div>
                  <div className="text-xs text-muted">{w.traits.join(', ')}</div>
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
            {ROSHAR_ARMOR.map((a) => (
              <div key={a.name} className="panel-recessed flex-between">
                <div>
                  <strong className="text-sm">{a.name}</strong>
                  <div className="text-xs text-brass font-mono">Deflect +{a.deflect}</div>
                  <div className="text-xs text-muted">
                    {a.traits.join(', ') || 'No drawbacks'}
                  </div>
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
            {ROSHAR_GEAR_SHOP.map((it) => (
              <div key={it.name} className="panel-recessed flex-between">
                <div>
                  <strong className="text-sm">
                    {it.name} (×{it.quantity})
                  </strong>
                  {it.description && <div className="text-xs text-muted">{it.description}</div>}
                </div>
                <button type="button" className="btn btn-sm" onClick={() => addGear(it)}>
                  <Plus size={13} /> Add
                </button>
              </div>
            ))}
          </div>
        )}

        {shopTab === 'shards' && (
          <div className="stack-md">
            <div className="grid-2">
              <div className="panel-recessed flex-between">
                <div>
                  <strong className="text-sm">Deadeye / Bonded Shardblade</strong>
                  <div className="text-xs text-secondary">
                    2d8 spirit • Ignores non-Shard Deflect (Radiants auto-gain at 3rd Ideal!)
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${character.shardblade?.owned ? 'btn-primary' : ''}`}
                  onClick={toggleDeadeyeBlade}
                >
                  {character.shardblade?.owned ? 'Owned ✓' : '+ Grant Blade'}
                </button>
              </div>

              <div className="panel-recessed flex-between">
                <div>
                  <strong className="text-sm">Deadeye / Living Shardplate</strong>
                  <div className="text-xs text-secondary">
                    Deflect 5 • +2 STR &amp; +2 SPD while donned (Radiants auto-gain at 4th Ideal!)
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${character.shardplate?.owned ? 'btn-primary' : ''}`}
                  onClick={toggleDeadeyePlate}
                >
                  {character.shardplate?.owned ? 'Owned ✓' : '+ Grant Plate'}
                </button>
              </div>
            </div>

            <div className="grid-2">
              {ROSHAR_FABRIALS_SHOP.map((f) => (
                <div key={f.name} className="panel-recessed flex-between">
                  <div>
                    <strong className="text-sm">{f.name}</strong>
                    <div className="text-xs text-secondary">{f.effect}</div>
                  </div>
                  <button type="button" className="btn btn-sm" onClick={() => addFabrial(f)}>
                    <Plus size={13} /> Add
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
