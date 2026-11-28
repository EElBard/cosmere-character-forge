'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpCircle, Check, Sparkles, X } from 'lucide-react';
import type { AttributeKey, Character, SkillId } from '@/rules/core/types';
import {
  computeDerivedStats,
  getEffectiveAttributes,
  getLevelUpDiff,
} from '@/rules/core/rules';
import { CORE_SKILLS, INVESTED_SKILLS, SURGE_SKILLS } from '@/rules/core/skills';
import {
  checkAnyTalentEligibility,
  getAllTalentsForSetting,
  getUnlockedSurgesForCharacter,
} from '@/rules/settings/registry';
import { RADIANT_ORDERS_MAP } from '@/rules/settings/stormlight';

const ATTR_KEYS: { key: AttributeKey; label: string }[] = [
  { key: 'strength', label: 'Strength' },
  { key: 'speed', label: 'Speed' },
  { key: 'intellect', label: 'Intellect' },
  { key: 'willpower', label: 'Willpower' },
  { key: 'awareness', label: 'Awareness' },
  { key: 'presence', label: 'Presence' },
];

export function LevelUpModal({
  character,
  onApply,
  onClose,
}: {
  character: Character;
  onApply: (updated: Character) => void;
  onClose: () => void;
}) {
  const diff = getLevelUpDiff(character);
  const { caps } = getEffectiveAttributes(character);

  const [chosenAttr, setChosenAttr] = useState<AttributeKey | null>(null);
  const [skillAdds, setSkillAdds] = useState<Record<string, number>>({});
  const [pickedTalents, setPickedTalents] = useState<string[]>([]);

  const totalSkillsAdded = Object.values(skillAdds).reduce((a, b) => a + b, 0);
  const skillsRemaining = diff.skillRanksGain - totalSkillsAdded;

  const totalTalentsNeeded = diff.regularTalentsGain + diff.ancestryBonusTalentGain;
  const talentsRemaining = totalTalentsNeeded - pickedTalents.length;

  // Build preview character with level + attr + skill increases applied so talent prereqs reflect the new level!
  const previewCharacter = useMemo<Character>(() => {
    const nextAttrs = { ...character.attributes };
    if (chosenAttr) {
      nextAttrs[chosenAttr] += 1;
    }
    const nextSkills = { ...character.skills };
    for (const [k, v] of Object.entries(skillAdds)) {
      nextSkills[k] = (nextSkills[k] ?? 0) + v;
    }
    let nextRadiantOrder = character.radiantOrderId;
    let nextIdeal = character.radiantIdeal ?? 0;
    let nextSurges = character.unlockedSurges ?? [];
    for (const tid of pickedTalents) {
      if (tid.endsWith('_first_ideal')) {
        const ord = tid.replace('_first_ideal', '') as keyof typeof RADIANT_ORDERS_MAP;
        if (RADIANT_ORDERS_MAP[ord]) {
          nextRadiantOrder = ord;
          nextIdeal = Math.max(1, nextIdeal);
          nextSurges = [...RADIANT_ORDERS_MAP[ord].surges];
        }
      } else if (tid.endsWith('_second_ideal')) {
        nextIdeal = Math.max(2, nextIdeal);
      } else if (tid.endsWith('_third_ideal')) {
        nextIdeal = Math.max(3, nextIdeal);
      } else if (tid.endsWith('_fourth_ideal')) {
        nextIdeal = Math.max(4, nextIdeal);
      }
    }
    return {
      ...character,
      level: diff.nextLevel,
      attributes: nextAttrs,
      skills: nextSkills,
      talents: [...character.talents, ...pickedTalents],
      radiantOrderId: nextRadiantOrder,
      radiantIdeal: nextIdeal,
      unlockedSurges: nextSurges,
    };
  }, [character, diff.nextLevel, chosenAttr, skillAdds, pickedTalents]);

  const availableSkills = useMemo(() => {
    const list = [...CORE_SKILLS];
    if (character.allomanticMetals.length > 0 || (character.skills.allomancy ?? 0) > 0) {
      list.push(INVESTED_SKILLS.allomancy);
    }
    if (character.feruchemicalMetals.length > 0 || (character.skills.feruchemy ?? 0) > 0) {
      list.push(INVESTED_SKILLS.feruchemy);
    }
    const surges = getUnlockedSurgesForCharacter(previewCharacter);
    for (const sId of surges) {
      if (SURGE_SKILLS[sId]) list.push(SURGE_SKILLS[sId]);
    }
    return list;
  }, [character, previewCharacter]);

  const eligibleTalents = useMemo(() => {
    const pool = getAllTalentsForSetting(character.settingId);
    return pool.filter((t) => {
      if (character.talents.includes(t.id)) return false;
      if (pickedTalents.includes(t.id)) return true;
      return checkAnyTalentEligibility(t, previewCharacter).eligible;
    });
  }, [character.settingId, character.talents, pickedTalents, previewCharacter]);

  const adjustSkillAdd = (skillId: string, delta: number) => {
    const base = character.skills[skillId] ?? 0;
    const added = skillAdds[skillId] ?? 0;
    const nextAdded = added + delta;
    if (nextAdded < 0) return;
    if (base + nextAdded > diff.newMaxSkillRank) return;
    if (delta > 0 && skillsRemaining <= 0) return;
    setSkillAdds((prev) => ({ ...prev, [skillId]: nextAdded }));
  };

  const toggleTalentPick = (id: string) => {
    if (pickedTalents.includes(id)) {
      setPickedTalents((prev) => prev.filter((x) => x !== id));
    } else if (talentsRemaining > 0) {
      setPickedTalents((prev) => [...prev, id]);
    }
  };

  const canConfirm =
    (diff.attributePointGain === 0 || chosenAttr !== null) &&
    skillsRemaining === 0 &&
    talentsRemaining === 0;

  const handleConfirm = () => {
    const nextStats = computeDerivedStats(previewCharacter);
    const skillsIncreased = Object.entries(skillAdds)
      .filter(([, amt]) => amt > 0)
      .map(([skill, amount]) => ({ skill: skill as SkillId, amount }));

    const updated: Character = {
      ...previewCharacter,
      live: {
        ...previewCharacter.live,
        currentHealth: Math.min(
          nextStats.maxHealth,
          character.live.currentHealth + diff.healthGain
        ),
        currentFocus: nextStats.maxFocus,
        currentInvestiture: nextStats.maxInvestiture,
      },
      advancementLog: [
        {
          level: diff.nextLevel,
          timestamp: new Date().toISOString(),
          healthGained: diff.healthGain,
          attributeIncreased: chosenAttr ?? undefined,
          skillsIncreased,
          talentsGained: pickedTalents,
        },
        ...character.advancementLog,
      ],
    };

    onApply(updated);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog stack-md">
        <div className="flex-between">
          <div className="flex-row">
            <ArrowUpCircle size={22} className="text-brass" />
            <div>
              <h2 id="levelup-title" style={{ fontSize: '1.28rem' }}>
                Level Up: Level {character.level} → Level {diff.nextLevel}
              </h2>
              {diff.isTierUp && (
                <span className="tag tag-brass">
                  <Sparkles size={11} /> NEW TIER UNLOCKED — Tier {diff.nextTier}!
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            onClick={onClose}
            aria-label="Close level up modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Summary of Gains */}
        <div className="panel-recessed flex-row" style={{ gap: '0.5rem' }}>
          <span className="tag tag-success">+{diff.healthGain} Max Health</span>
          <span className="tag tag-brass">+{diff.skillRanksGain} Skill Ranks</span>
          <span className="tag tag-brass">+{diff.regularTalentsGain} Talent</span>
          {diff.attributePointGain > 0 && (
            <span className="tag tag-brass">+{diff.attributePointGain} Attribute Point!</span>
          )}
          {diff.ancestryBonusTalentGain > 0 && (
            <span className="tag tag-brass">+1 Ancestry Bonus Talent!</span>
          )}
          <span className="tag">Max Skill Rank: {diff.newMaxSkillRank}</span>
        </div>

        {/* 1. Optional Attribute Increase (Levels 3, 6, 9, 12, 15, 18) */}
        {diff.attributePointGain > 0 && (
          <section className="stack-xs">
            <strong className="text-sm">
              1. Increase 1 Attribute (+1) — Max {diff.newMaxAttribute}
            </strong>
            <div className="grid-3">
              {ATTR_KEYS.map((a) => {
                const curr = character.attributes[a.key];
                const cap =
                  diff.newMaxAttribute +
                  (character.ancestryId === 'koloss_blooded' && a.key === 'strength' ? 1 : 0);
                const maxed = curr >= cap;
                const sel = chosenAttr === a.key;
                return (
                  <button
                    key={a.key}
                    type="button"
                    disabled={maxed}
                    className="selectable-card flex-between"
                    style={{ flexDirection: 'row', padding: '0.65rem 0.8rem' }}
                    data-selected={sel ? 'true' : 'false'}
                    onClick={() => setChosenAttr(a.key)}
                  >
                    <span className="text-sm">{a.label}</span>
                    <span className="font-mono text-brass" style={{ fontWeight: 700 }}>
                      {curr} → {sel ? curr + 1 : curr}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-muted">
              Current effective caps include any ancestry bonuses ({caps.strength} STR cap).
            </span>
          </section>
        )}

        {/* 2. Allocate +2 Skill Ranks */}
        <section className="stack-xs">
          <div className="flex-between">
            <strong className="text-sm">
              {diff.attributePointGain > 0 ? '2' : '1'}. Assign +{diff.skillRanksGain} Skill Ranks
            </strong>
            <span className={`tag ${skillsRemaining === 0 ? 'tag-success' : 'tag-brass'}`}>
              {skillsRemaining} remaining (Max Rank {diff.newMaxSkillRank})
            </span>
          </div>
          <div
            className="grid-2"
            style={{ maxHeight: 200, overflowY: 'auto', paddingRight: '0.25rem' }}
          >
            {availableSkills.map((sk) => {
              const base = character.skills[sk.id] ?? 0;
              const added = skillAdds[sk.id] ?? 0;
              return (
                <div
                  key={sk.id}
                  className="panel-recessed flex-between"
                  style={{ padding: '0.45rem 0.65rem' }}
                >
                  <span className="text-xs">
                    <strong>{sk.name}</strong> ({sk.attributeShort})
                  </span>
                  <div className="stepper-controls">
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ minWidth: 26, minHeight: 26 }}
                      disabled={added <= 0}
                      onClick={() => adjustSkillAdd(sk.id, -1)}
                    >
                      −
                    </button>
                    <span className="font-mono text-xs" style={{ minWidth: 34, textAlign: 'center' }}>
                      {base}
                      {added > 0 ? `+${added}` : ''}
                    </span>
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ minWidth: 26, minHeight: 26 }}
                      disabled={base + added >= diff.newMaxSkillRank || skillsRemaining <= 0}
                      onClick={() => adjustSkillAdd(sk.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Choose New Talent(s) */}
        <section className="stack-xs">
          <div className="flex-between">
            <strong className="text-sm">
              {diff.attributePointGain > 0 ? '3' : '2'}. Choose {totalTalentsNeeded} New Talent
              {totalTalentsNeeded > 1 ? 's' : ''}
            </strong>
            <span className={`tag ${talentsRemaining === 0 ? 'tag-success' : 'tag-brass'}`}>
              {talentsRemaining} remaining
            </span>
          </div>
          <div
            className="grid-2"
            style={{ maxHeight: 220, overflowY: 'auto', paddingRight: '0.25rem' }}
          >
            {eligibleTalents.map((t) => {
              const sel = pickedTalents.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  className="selectable-card stack-xs"
                  style={{ padding: '0.65rem 0.8rem' }}
                  data-selected={sel ? 'true' : 'false'}
                  disabled={!sel && talentsRemaining <= 0}
                  onClick={() => toggleTalentPick(t.id)}
                >
                  <div className="flex-between" style={{ width: '100%' }}>
                    <strong className="text-xs">
                      {sel && <Check size={12} style={{ display: 'inline', marginRight: 4 }} />}
                      {t.name}
                    </strong>
                    <span className="tag" style={{ fontSize: '0.66rem' }}>
                      {t.treeName}
                    </span>
                  </div>
                  <span className="text-xs text-secondary">{t.summary}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex-between" style={{ paddingTop: '0.35rem' }}>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            id="btn-confirm-levelup"
            className="btn btn-primary"
            disabled={!canConfirm}
            onClick={handleConfirm}
          >
            <ArrowUpCircle size={16} /> Apply Level {diff.nextLevel}
          </button>
        </div>
      </div>
    </div>
  );
}
