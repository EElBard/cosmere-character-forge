'use client';

import React, { useState } from 'react';
import { BookOpen, Plus, Sparkles, Wand2, X } from 'lucide-react';
import { nanoid } from 'nanoid';
import type { Character, CharacterExpertise, Realm, SkillId } from '@/rules/core/types';
import {
  computeDerivedStats,
  getLevelBudgets,
  getSkillModifier,
  getStartingPathGrantedSkills,
} from '@/rules/core/rules';
import { INVESTED_SKILLS, SKILLS_BY_REALM, SURGE_SKILLS } from '@/rules/core/skills';
import { EXPERTISE_SUGGESTIONS } from '@/rules/settings/mistborn/cultures';
import { STORMLIGHT_EXPERTISE_SUGGESTIONS } from '@/rules/settings/stormlight/cultures';
import { getUnlockedSurgesForCharacter } from '@/rules/settings/registry';

function makeExpertiseId(): string {
  return `exp_${nanoid(8)}`;
}

export function StepSkillsExpertises({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const [customExpName, setCustomExpName] = useState('');
  const [customExpCat, setCustomExpCat] = useState<CharacterExpertise['category']>('utility');

  const stats = computeDerivedStats(character);
  const budgets = getLevelBudgets(
    character.level,
    character.ancestryId,
    stats.effectiveAttributes.intellect
  );
  const granted = getStartingPathGrantedSkills(character.startingPathId);

  // Calculate how many CHOSEN ranks have been spent (excluding granted path ranks)
  const chosenSpent = Object.entries(character.skills).reduce((sum, [sk, rank]) => {
    const base = granted[sk] ?? 0;
    return sum + Math.max(0, rank - base);
  }, 0);
  const remainingRanks = budgets.totalChosenSkillRanks - chosenSpent;

  const hasAllomancy =
    character.allomanticMetals.length > 0 ||
    character.metalbornPathId === 'misting' ||
    character.metalbornPathId === 'mistborn' ||
    character.metalbornPathId === 'twinborn' ||
    character.talents.includes('misting_snap') ||
    character.talents.includes('mistborn_snap') ||
    character.talents.includes('twinborn_heritage');

  const hasFeruchemy =
    character.feruchemicalMetals.length > 0 ||
    character.metalbornPathId === 'ferring' ||
    character.metalbornPathId === 'feruchemist' ||
    character.metalbornPathId === 'twinborn' ||
    character.talents.includes('ferring_heritage') ||
    character.talents.includes('feruchemist_heritage') ||
    character.talents.includes('twinborn_heritage');

  const hasErudition = character.talents.includes('erudition');
  const maxEruditionSlots =
    (hasErudition ? 2 : 0) +
    (character.talents.includes('mind_and_body') ? 1 : 0) +
    (character.talents.includes('emotional_intelligence') ? 1 : 0);

  const adjustSkill = (skillId: string, delta: number) => {
    const curr = character.skills[skillId] ?? 0;
    const minRank = granted[skillId] ?? 0;
    const nextVal = curr + delta;
    if (nextVal < minRank || nextVal > budgets.maxSkillRank) return;
    if (delta > 0 && remainingRanks <= 0) return;

    onChange({
      ...character,
      skills: {
        ...character.skills,
        [skillId]: nextVal,
      },
    });
  };

  const toggleErudition = (skillId: SkillId) => {
    const curr = character.eruditionSkills ?? [];
    if (curr.includes(skillId)) {
      onChange({ ...character, eruditionSkills: curr.filter((s) => s !== skillId) });
    } else if (curr.length < maxEruditionSlots) {
      onChange({ ...character, eruditionSkills: [...curr, skillId] });
    }
  };

  const applyRecommendedSkills = () => {
    const nextSkills: Record<string, number> = { ...granted };
    const preferred: SkillId[] = [];
    if (hasAllomancy) preferred.push('allomancy');
    if (hasFeruchemy) preferred.push('feruchemy');
    if (character.startingPathId === 'warrior') preferred.push('heavy_weaponry', 'light_weaponry', 'athletics', 'intimidation');
    if (character.startingPathId === 'agent') preferred.push('stealth', 'thievery', 'deduction', 'light_weaponry', 'insight');
    if (character.startingPathId === 'envoy') preferred.push('persuasion', 'deception', 'insight', 'discipline');
    if (character.startingPathId === 'hunter') preferred.push('perception', 'light_weaponry', 'heavy_weaponry', 'survival', 'stealth');
    if (character.startingPathId === 'leader') preferred.push('leadership', 'persuasion', 'deduction', 'discipline');
    if (character.startingPathId === 'scholar') preferred.push('lore', 'deduction', 'medicine', 'crafting');
    preferred.push('light_weaponry', 'perception', 'stealth', 'athletics', 'discipline', 'insight', 'persuasion', 'deduction');

    let left = budgets.totalChosenSkillRanks;
    for (const sk of preferred) {
      if (left <= 0) break;
      const curr = nextSkills[sk] ?? 0;
      const room = budgets.maxSkillRank - curr;
      if (room > 0) {
        const add = Math.min(room, left);
        nextSkills[sk] = curr + add;
        left -= add;
      }
    }
    onChange({ ...character, skills: nextSkills });
  };

  const toggleExpertise = (name: string, category: CharacterExpertise['category'], notes?: string) => {
    const exists = character.expertises.find((e) => e.name === name);
    if (exists) {
      onChange({
        ...character,
        expertises: character.expertises.filter((e) => e.name !== name),
      });
    } else {
      onChange({
        ...character,
        expertises: [
          ...character.expertises,
          { id: makeExpertiseId(), name, category, notes },
        ],
      });
    }
  };

  const addCustomExpertise = () => {
    const trimmed = customExpName.trim();
    if (!trimmed) return;
    toggleExpertise(trimmed, customExpCat);
    setCustomExpName('');
  };

  const bonusExpAllowance =
    budgets.extraExpertisesFromIntellect +
    (character.talents.includes('combat_training') ? 2 : 0) +
    (character.talents.includes('erudition') ? 1 : 0);

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Skills = What You DO • Expertises = What You KNOW</strong>
          <p className="text-sm text-secondary">
            Your total bonus on any Skill Test is <code>Skill Rank + Linked Attribute</code>. At
            Tier {budgets.tier} (Level {character.level}), skills can go up to{' '}
            <strong>Rank {budgets.maxSkillRank}</strong>. Put ranks in skills linked to your highest
            Attributes for strong +4 to +10 modifiers!
          </p>
        </div>
      </div>

      {/* Budget Bar */}
      <div className="panel flex-between">
        <div className="flex-row">
          <div>
            <div className="text-xs text-muted" style={{ textTransform: 'uppercase', fontWeight: 700 }}>
              Skill Ranks Remaining
            </div>
            <div
              className="font-mono"
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color:
                  remainingRanks === 0
                    ? 'var(--status-success)'
                    : remainingRanks < 0
                    ? 'var(--status-danger)'
                    : 'var(--accent-brass-bright)',
              }}
            >
              {remainingRanks}{' '}
              <span className="text-sm text-muted">/ {budgets.totalChosenSkillRanks}</span>
            </div>
          </div>
          <span className="tag">Max Rank: {budgets.maxSkillRank} (Tier {budgets.tier})</span>
          {Object.keys(granted).length > 0 && (
            <span className="tag tag-brass">
              Free from Path:{' '}
              {Object.entries(granted)
                .map(([k, v]) => `${k.replace('_', ' ')} ${v}`)
                .join(', ')}
            </span>
          )}
        </div>
        <button
          type="button"
          id="btn-autofill-skills"
          className="btn btn-primary btn-sm"
          onClick={applyRecommendedSkills}
        >
          <Wand2 size={14} /> Recommend Skills
        </button>
      </div>

      {/* 3-Realm Skills Grid */}
      <div className="realms-grid">
        {(['physical', 'cognitive', 'spiritual'] as Realm[]).map((realm) => {
          const unlockedSurges = getUnlockedSurgesForCharacter(character)
            .map((sId) => SURGE_SKILLS[sId])
            .filter((s) => s && s.realm === realm);
          const realmSkills = [
            ...SKILLS_BY_REALM[realm],
            ...(realm === 'cognitive' && hasAllomancy ? [INVESTED_SKILLS.allomancy] : []),
            ...(realm === 'cognitive' && hasFeruchemy ? [INVESTED_SKILLS.feruchemy] : []),
            ...unlockedSurges,
          ];

          return (
            <div key={realm} className="realm-card">
              <div className="realm-header" data-realm={realm}>
                <strong style={{ textTransform: 'uppercase', fontSize: '0.82rem', letterSpacing: '0.08em' }}>
                  {realm} Skills
                </strong>
                <span className="text-xs" style={{ fontWeight: 600 }}>
                  Total = Rank + Attr
                </span>
              </div>

              <div>
                {realmSkills.map((sk) => {
                  const mod = getSkillModifier(character, sk.id, stats);
                  const minRank = granted[sk.id] ?? 0;
                  const canErudition =
                    hasErudition &&
                    !sk.isInvested &&
                    (sk.realm === 'cognitive' ||
                      (sk.realm === 'physical' && character.talents.includes('mind_and_body')) ||
                      (sk.realm === 'spiritual' && character.talents.includes('emotional_intelligence')));
                  const isEruditionActive = character.eruditionSkills?.includes(sk.id);

                  return (
                    <div
                      key={sk.id}
                      style={{
                        padding: '0.6rem 0.85rem',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="flex-between" style={{ gap: '0.4rem' }}>
                        <div style={{ minWidth: 0 }}>
                          <div className="flex-row" style={{ gap: '0.35rem' }}>
                            <strong
                              style={{
                                fontSize: '0.9rem',
                                color: sk.isInvested ? 'var(--accent-brass-bright)' : undefined,
                              }}
                            >
                              {sk.name}
                            </strong>
                            <span className="text-xs text-muted font-mono">({sk.attributeShort})</span>
                            {minRank > 0 && <span className="tag tag-brass">Path +{minRank}</span>}
                          </div>
                          <div className="text-xs text-muted">{sk.shortDesc}</div>
                        </div>

                        <div className="flex-row" style={{ gap: '0.45rem', flexShrink: 0 }}>
                          <span
                            className="font-mono"
                            style={{
                              minWidth: 32,
                              textAlign: 'right',
                              fontWeight: 700,
                              color:
                                mod.rank + mod.eruditionBonus > 0
                                  ? 'var(--accent-brass-bright)'
                                  : 'var(--text-secondary)',
                            }}
                          >
                            +{mod.total}
                          </span>
                          <div className="stepper-controls">
                            <button
                              type="button"
                              id={`skill-dec-${sk.id}`}
                              className="stepper-btn"
                              style={{ minWidth: 28, minHeight: 28 }}
                              disabled={mod.rank <= minRank}
                              onClick={() => adjustSkill(sk.id, -1)}
                            >
                              −
                            </button>
                            <span className="font-mono text-sm" style={{ minWidth: 16, textAlign: 'center' }}>
                              {mod.rank}
                            </span>
                            <button
                              type="button"
                              id={`skill-inc-${sk.id}`}
                              className="stepper-btn"
                              style={{ minWidth: 28, minHeight: 28 }}
                              disabled={mod.rank >= budgets.maxSkillRank || remainingRanks <= 0}
                              onClick={() => adjustSkill(sk.id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      {canErudition && (
                        <div style={{ marginTop: '0.3rem' }}>
                          <button
                            type="button"
                            className={`btn btn-sm ${isEruditionActive ? 'btn-active' : 'btn-ghost'}`}
                            style={{ minHeight: 24, fontSize: '0.72rem', padding: '0.12rem 0.5rem' }}
                            disabled={
                              !isEruditionActive &&
                              (character.eruditionSkills?.length ?? 0) >= maxEruditionSlots
                            }
                            onClick={() => toggleErudition(sk.id)}
                          >
                            <Sparkles size={11} />
                            {isEruditionActive ? 'Erudition +1 Active' : 'Assign Erudition +1'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Intellect Bonus Expertises */}
      <section className="panel stack-md">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.08rem' }}>
              Trained Expertises ({character.expertises.length} chosen • Suggested Budget:{' '}
              {bonusExpAllowance})
            </h2>
            <p className="text-xs text-secondary">
              You earn extra Expertises equal to your <strong>Intellect ({stats.effectiveAttributes.intellect})</strong>{' '}
              plus any from talents (like Combat Training or Erudition). Weapon/Armor expertises
              unlock special Expert Traits!
            </p>
          </div>
        </div>

        {character.expertises.length > 0 && (
          <div className="flex-row">
            {character.expertises.map((e) => (
              <button
                key={e.id}
                type="button"
                className="tag tag-brass"
                onClick={() => toggleExpertise(e.name, e.category)}
              >
                [{e.category}] {e.name} <X size={12} />
              </button>
            ))}
          </div>
        )}

        <div className="grid-2">
          {character.settingId === 'stormlight'
            ? STORMLIGHT_EXPERTISE_SUGGESTIONS.map((ex) => {
                const active = character.expertises.some((e) => e.name === ex.name);
                return (
                  <button
                    key={ex.name}
                    type="button"
                    className="selectable-card stack-xs"
                    data-selected={active ? 'true' : 'false'}
                    onClick={() => toggleExpertise(ex.name, ex.category, ex.notes)}
                  >
                    <div className="flex-between" style={{ width: '100%' }}>
                      <strong className="text-sm">{ex.name}</strong>
                      <span className="tag">{ex.category}</span>
                    </div>
                    <span className="text-xs text-secondary">{ex.notes}</span>
                  </button>
                );
              })
            : EXPERTISE_SUGGESTIONS.filter(
                (ex) =>
                  !ex.era ||
                  character.era === 'custom' ||
                  (ex.era as string[]).includes(character.era)
              ).map((ex) => {
                const active = character.expertises.some((e) => e.name === ex.name);
                return (
                  <button
                    key={ex.name}
                    type="button"
                    className="selectable-card stack-xs"
                    data-selected={active ? 'true' : 'false'}
                    onClick={() => toggleExpertise(ex.name, ex.category, ex.description)}
                  >
                    <div className="flex-between" style={{ width: '100%' }}>
                      <strong className="text-sm">{ex.name}</strong>
                      <span className="tag">{ex.category}</span>
                    </div>
                    <span className="text-xs text-secondary">{ex.description}</span>
                  </button>
                );
              })}
        </div>

        <div className="flex-row">
          <select
            className="select"
            style={{ width: 130 }}
            value={customExpCat}
            onChange={(e) => setCustomExpCat(e.target.value as CharacterExpertise['category'])}
          >
            <option value="utility">Utility</option>
            <option value="weapon">Weapon</option>
            <option value="armor">Armor</option>
            <option value="cultural">Cultural</option>
          </select>
          <input
            type="text"
            className="input"
            style={{ flex: '1 1 220px' }}
            placeholder="Custom Expertise (e.g., Ballroom Dancing, Canal Navigation)"
            value={customExpName}
            onChange={(e) => setCustomExpName(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-sm"
            onClick={addCustomExpertise}
            disabled={!customExpName.trim()}
          >
            <Plus size={14} /> Add
          </button>
        </div>
      </section>
    </div>
  );
}
