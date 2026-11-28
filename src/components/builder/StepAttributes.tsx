'use client';

import React from 'react';
import { BookOpen, Wand2 } from 'lucide-react';
import type { AttributeKey, Attributes, Character, Realm } from '@/rules/core/types';
import { computeDerivedStats, getEffectiveAttributes, getLevelBudgets } from '@/rules/core/rules';
import { SURGE_SKILLS } from '@/rules/core/skills';
import { RADIANT_ORDERS_MAP } from '@/rules/settings/stormlight';

const ATTRIBUTE_META: {
  key: AttributeKey;
  name: string;
  realm: Realm;
  short: string;
  drivesMistborn: string;
  drivesStormlight: string;
  tipMistborn: string;
  tipStormlight: string;
}[] = [
  {
    key: 'strength',
    name: 'Strength',
    realm: 'physical',
    short: 'STR',
    drivesMistborn: 'Max Health, Physical Defense, Lifting/Carrying, Unarmed Damage, Athletics & Heavy Weaponry',
    drivesStormlight: 'Max Health, Physical Defense, Lifting/Carrying, Tension Surge, Athletics & Heavy Weaponry',
    tipMistborn: 'Key for Warriors, Pewter Thugs, Brawlers, Koloss-Blooded, and anyone wanting higher Health.',
    tipStormlight: 'Key for Warriors, Stonewards, Bondsmiths (Tension), Warform Singers, and Shardblade duelists.',
  },
  {
    key: 'speed',
    name: 'Speed',
    realm: 'physical',
    short: 'SPD',
    drivesMistborn: 'Movement Rate, Physical Defense, Agility, Light Weaponry (Pistols/Daggers), Stealth & Thievery',
    drivesStormlight: 'Movement Rate, Physical Defense, Abrasion Surge, Agility, Light Weaponry, Stealth & Thievery',
    tipMistborn: 'Key for Gunslingers, Agents, Thieves, Coinshots, and agile rooftop runners.',
    tipStormlight: 'Key for Edgedancers, Dustbringers (Abrasion), Agents, Archers, and nimble skirmishers.',
  },
  {
    key: 'intellect',
    name: 'Intellect',
    realm: 'cognitive',
    short: 'INT',
    drivesMistborn: 'Bonus Expertises (+1 per INT!), Cognitive Defense, Feruchemy skill, Deduction, Lore, Crafting & Medicine',
    drivesStormlight: 'Bonus Expertises (+1 per INT!), Cognitive Defense, Division & Transportation Surges, Lore, Crafting & Medicine',
    tipMistborn: 'Crucial for Feruchemists/Ferrings, Scholars, Inventors, Surgeons, and Investigators!',
    tipStormlight: 'Crucial for Elsecallers, Skybreakers, Dustbringers, Willshapers, Artifabrians, and Surgeons!',
  },
  {
    key: 'willpower',
    name: 'Willpower',
    realm: 'cognitive',
    short: 'WIL',
    drivesMistborn: 'Max Focus (2 + WIL), Recovery Die size, Cognitive Defense, Allomancy skill, Discipline & Intimidation',
    drivesStormlight: 'Max Focus (2 + WIL), Recovery Die size, Cognitive Defense, Cohesion & Transformation Surges, Discipline & Intimidation',
    tipMistborn: 'Most important stat for Allomancers (powers Allomancy rolls!) and anyone spending lots of Focus.',
    tipStormlight: 'Powers Soulcasting (Lightweavers/Elsecallers), Stoneshaping (Stonewards/Willshapers), and Recovery Die!',
  },
  {
    key: 'awareness',
    name: 'Awareness',
    realm: 'spiritual',
    short: 'AWA',
    drivesMistborn: 'Max Investiture (if higher than PRE), Senses Range, Spiritual Defense, Perception, Insight & Survival',
    drivesStormlight: 'Max Investiture (if higher than PRE), Senses Range, Gravitation & Progression Surges, Perception, Insight & Survival',
    tipMistborn: 'Powers your Investiture pool, Tineye senses, and Hunter/Investigator alertness.',
    tipStormlight: 'Powers Windrunners & Skybreakers (Gravitation), Edgedancers & Truthwatchers (Progression), and Hunters.',
  },
  {
    key: 'presence',
    name: 'Presence',
    realm: 'spiritual',
    short: 'PRE',
    drivesMistborn: 'Max Investiture (if higher than AWA), Spiritual Defense, Persuasion, Deception & Leadership',
    drivesStormlight: 'Max Investiture (if higher than AWA), Spiritual Defense, Adhesion & Illumination Surges, Persuasion, Deception & Leadership',
    tipMistborn: 'Powers Envoys, Leaders, Soothers/Rioters, Grifters, and Investiture (if higher than AWA).',
    tipStormlight: 'Powers Windrunners & Bondsmiths (Adhesion), Lightweavers & Truthwatchers (Illumination), Leaders & Envoys.',
  },
];

export function StepAttributes({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const isStormlight = character.settingId === 'stormlight';
  const radiantOrder = character.radiantOrderId
    ? RADIANT_ORDERS_MAP[character.radiantOrderId]
    : null;
  const radiantSurgeAttrs = radiantOrder
    ? radiantOrder.surges.map((s) => ({
        surgeName: SURGE_SKILLS[s].name,
        attr: SURGE_SKILLS[s].attribute,
        attrShort: SURGE_SKILLS[s].attributeShort,
      }))
    : [];

  const budgets = getLevelBudgets(
    character.level,
    character.ancestryId,
    character.attributes.intellect
  );
  const { caps } = getEffectiveAttributes(character);
  const stats = computeDerivedStats(character);

  const spent = (Object.values(character.attributes) as number[]).reduce((a, b) => a + b, 0);
  const remaining = budgets.attributePointsTotal - spent;

  const adjustAttr = (key: AttributeKey, delta: number) => {
    const curr = character.attributes[key];
    // For base cap, Kandra blessings add on top of base assigned points, so cap base assigned points to budgets.maxAttribute (+1 STR for koloss)
    const assignedCap =
      budgets.maxAttribute + (character.ancestryId === 'koloss_blooded' && key === 'strength' ? 1 : 0);
    const nextVal = curr + delta;
    if (nextVal < 0 || nextVal > assignedCap) return;
    if (delta > 0 && remaining <= 0) return;

    const nextAttrs: Attributes = { ...character.attributes, [key]: nextVal };
    const nextChar: Character = { ...character, attributes: nextAttrs };
    const nextDerived = computeDerivedStats(nextChar);
    onChange({
      ...nextChar,
      live: {
        ...nextChar.live,
        currentHealth: nextDerived.maxHealth,
        currentFocus: nextDerived.maxFocus,
        currentInvestiture: nextDerived.maxInvestiture,
      },
    });
  };

  const applySmartPreset = (preset: 'recommended' | 'balanced') => {
    const total = budgets.attributePointsTotal;
    const isKandra = character.ancestryId === 'kandra';

    let priority: AttributeKey[] = ['willpower', 'speed', 'awareness', 'intellect', 'strength', 'presence'];
    if (isKandra) {
      priority = ['intellect', 'presence', 'willpower', 'awareness', 'speed', 'strength'];
    } else if (radiantSurgeAttrs.length > 0) {
      // Prioritize Radiant Order Surge governing attributes + Spiritual (Investiture) & Willpower (Focus)
      const baseList: AttributeKey[] = [
        ...radiantSurgeAttrs.map((x) => x.attr),
        'willpower',
        'awareness',
        'presence',
        'strength',
        'speed',
        'intellect',
      ];
      priority = Array.from(new Set(baseList));
    } else if (character.startingPathId === 'warrior' || character.allomanticMetals.includes('pewter')) {
      priority = ['strength', 'speed', 'willpower', 'awareness', 'presence', 'intellect'];
    } else if (character.startingPathId === 'scholar' || character.metalbornPathId === 'feruchemist' || character.metalbornPathId === 'ferring') {
      priority = ['intellect', 'willpower', 'awareness', 'presence', 'speed', 'strength'];
    } else if (character.startingPathId === 'envoy' || character.startingPathId === 'leader' || character.allomanticMetals.includes('brass') || character.allomanticMetals.includes('zinc')) {
      priority = ['presence', 'willpower', 'intellect', 'awareness', 'speed', 'strength'];
    } else if (character.startingPathId === 'hunter') {
      priority = ['awareness', 'speed', 'strength', 'willpower', 'intellect', 'presence'];
    } else if (character.metalbornPathId === 'twinborn') {
      priority = ['willpower', 'intellect', 'speed', 'awareness', 'strength', 'presence'];
    }

    const nextAttrs: Attributes = {
      strength: 0,
      speed: 0,
      intellect: 0,
      willpower: 0,
      awareness: 0,
      presence: 0,
    };

    if (preset === 'balanced') {
      let left = total;
      const keys: AttributeKey[] = isKandra
        ? ['intellect', 'willpower', 'presence']
        : ['strength', 'speed', 'intellect', 'willpower', 'awareness', 'presence'];
      let idx = 0;
      while (left > 0) {
        const k = keys[idx % keys.length];
        const cap = budgets.maxAttribute + (character.ancestryId === 'koloss_blooded' && k === 'strength' ? 1 : 0);
        if (nextAttrs[k] < cap) {
          nextAttrs[k] += 1;
          left -= 1;
        }
        idx += 1;
        if (idx > 60) break;
      }
    } else {
      let left = total;
      for (const k of priority) {
        const cap = budgets.maxAttribute + (character.ancestryId === 'koloss_blooded' && k === 'strength' ? 1 : 0);
        const take = Math.min(cap, left);
        nextAttrs[k] = take;
        left -= take;
        if (left <= 0) break;
      }
    }

    const nextChar: Character = { ...character, attributes: nextAttrs };
    const nextDerived = computeDerivedStats(nextChar);
    onChange({
      ...nextChar,
      live: {
        ...nextChar.live,
        currentHealth: nextDerived.maxHealth,
        currentFocus: nextDerived.maxFocus,
        currentInvestiture: nextDerived.maxInvestiture,
      },
    });
  };

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Your Attribute Score IS Your Direct Roll Bonus!</strong>
          <p className="text-sm text-secondary">
            Unlike D&amp;D, there’s no confusing 10–20 conversion table. A <strong>Speed of 3</strong>{' '}
            literally adds <strong>+3</strong> to Stealth, Light Weaponry, and Agility! An attribute
            can even be <strong>0</strong> (perfectly normal average person). Attributes pair up to
            form your three Realmatic Defenses: <code>10 + Pair</code>.
          </p>
        </div>
      </div>

      {/* Budget Bar + Smart Auto-Fill */}
      <div className="panel flex-between">
        <div className="flex-row">
          <div>
            <div className="text-xs text-muted" style={{ textTransform: 'uppercase', fontWeight: 700 }}>
              Attribute Points Remaining
            </div>
            <div
              className="font-mono"
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color:
                  remaining === 0
                    ? 'var(--status-success)'
                    : remaining < 0
                    ? 'var(--status-danger)'
                    : 'var(--accent-brass-bright)',
              }}
            >
              {remaining} <span className="text-sm text-muted">/ {budgets.attributePointsTotal}</span>
            </div>
          </div>
          {character.ancestryId === 'kandra' && (
            <span className="tag tag-brass">
              Kandra: Prioritize INT, WIL &amp; PRE (Disguise swaps STR/SPD/AWA!)
            </span>
          )}
          {radiantOrder && radiantSurgeAttrs.length > 0 && (
            <span className="tag tag-brass">
              {radiantOrder.name.replace(' (GM-Approved)', '')} Surges:{' '}
              {radiantSurgeAttrs.map((s) => `${s.surgeName} (${s.attrShort})`).join(' & ')}
            </span>
          )}
        </div>

        <div className="flex-row">
          <button
            type="button"
            id="btn-autofill-attrs"
            className="btn btn-primary btn-sm"
            onClick={() => applySmartPreset('recommended')}
          >
            <Wand2 size={14} /> Smart Fill for My Build
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => applySmartPreset('balanced')}
          >
            Balanced Spread
          </button>
        </div>
      </div>

      {/* 3 Realms Attribute Editor */}
      <div className="realms-grid">
        {(['physical', 'cognitive', 'spiritual'] as Realm[]).map((realm) => {
          const pair = ATTRIBUTE_META.filter((a) => a.realm === realm);
          const defense =
            realm === 'physical'
              ? stats.physicalDefense
              : realm === 'cognitive'
              ? stats.cognitiveDefense
              : stats.spiritualDefense;
          return (
            <div key={realm} className="realm-card">
              <div className="realm-header" data-realm={realm}>
                <strong style={{ textTransform: 'uppercase', fontSize: '0.82rem', letterSpacing: '0.08em' }}>
                  {realm} Realm
                </strong>
                <span className="font-mono" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  DEF {defense}
                </span>
              </div>

              <div className="stack-md" style={{ padding: '1rem' }}>
                {pair.map((attr) => {
                  const baseVal = character.attributes[attr.key];
                  const effVal = stats.effectiveAttributes[attr.key];
                  const assignedCap =
                    budgets.maxAttribute +
                    (character.ancestryId === 'koloss_blooded' && attr.key === 'strength' ? 1 : 0);
                  const isOrderSurgeAttr = radiantSurgeAttrs.some((s) => s.attr === attr.key);

                  return (
                    <div key={attr.key} className="panel-recessed stack-xs">
                      <div className="flex-between">
                        <div>
                          <strong style={{ fontSize: '0.98rem' }}>{attr.name}</strong>{' '}
                          <span className="text-xs text-muted font-mono">({attr.short})</span>
                          {isOrderSurgeAttr && (
                            <span className="tag tag-brass" style={{ marginLeft: '0.35rem', fontSize: '0.66rem' }}>
                              Surge Key
                            </span>
                          )}
                        </div>
                        <div className="stepper-controls">
                          <button
                            type="button"
                            id={`attr-dec-${attr.key}`}
                            className="stepper-btn"
                            disabled={baseVal <= 0}
                            onClick={() => adjustAttr(attr.key, -1)}
                          >
                            −
                          </button>
                          <span
                            className="font-mono"
                            style={{ minWidth: 32, textAlign: 'center', fontSize: '1.2rem', fontWeight: 700 }}
                          >
                            {baseVal}
                          </span>
                          <button
                            type="button"
                            id={`attr-inc-${attr.key}`}
                            className="stepper-btn"
                            disabled={baseVal >= assignedCap || remaining <= 0}
                            onClick={() => adjustAttr(attr.key, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {effVal !== baseVal && (
                        <div className="text-xs text-brass" style={{ fontWeight: 600 }}>
                          Effective in Play: {effVal} (cap {caps[attr.key]})
                        </div>
                      )}

                      <p className="text-xs text-secondary">
                        {isStormlight ? attr.drivesStormlight : attr.drivesMistborn}
                      </p>
                      <p className="text-xs text-muted">
                        {isStormlight ? attr.tipStormlight : attr.tipMistborn}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Derived Stats Preview */}
      <section className="panel stack-sm">
        <h3 style={{ fontSize: '0.96rem' }}>Live Derived Statistics Preview</h3>
        <div className="vitals-grid">
          <div className="panel-recessed">
            <div className="text-xs text-muted">MAX HEALTH</div>
            <div className="font-mono text-brass" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              {stats.maxHealth}
            </div>
            <div className="text-xs text-muted">10 + STR + Tier Gains</div>
          </div>
          <div className="panel-recessed">
            <div className="text-xs text-muted">MAX FOCUS</div>
            <div className="font-mono text-brass" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              {stats.maxFocus}
            </div>
            <div className="text-xs text-muted">2 + Willpower</div>
          </div>
          <div className="panel-recessed">
            <div className="text-xs text-muted">INVESTITURE</div>
            <div className="font-mono text-brass" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              {stats.hasInvestiture ? stats.maxInvestiture : '—'}
            </div>
            <div className="text-xs text-muted">
              {stats.hasInvestiture
                ? '2 + max(AWA, PRE)'
                : isStormlight
                ? 'Unlock via Radiant Order / Power Form'
                : 'Unlock via Metalborn'}
            </div>
          </div>
          <div className="panel-recessed">
            <div className="text-xs text-muted">MOVEMENT / RECOVERY</div>
            <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              {stats.movementRate} ft. • {stats.recoveryDie}
            </div>
            <div className="text-xs text-muted">
              Senses {stats.sensesRange} • Lift {stats.liftingCapacity}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
